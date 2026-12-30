"""Run Codex in a fresh container with a restricted HTTPS relay and no host credentials."""
import subprocess
import json
import tempfile
import uuid
from pathlib import Path

from m84 import FLAGS, Codex, ROOT, execute, now, digest

IMAGE = 'fde-codex:0.180.0'
AUTH = 'fde-codex-auth-v2'
FILES = {'README.md','service.py','smoke.py'}
POLICY = ['--rm','--read-only','--cap-drop=ALL','--security-opt=no-new-privileges',
          '--memory=512m','--cpus=1','--pids-limit=64','--tmpfs','/tmp:rw,noexec,nosuid,size=128m']
PROXY = 'http://relay:8080'

def docker(*args):
    return execute(['docker',*args],check=True).stdout.strip()

def isolated(work,probe=False):
    if work.is_symlink() or {p.name for p in work.iterdir()}-FILES or any(p.is_symlink() or not p.is_file() for p in work.iterdir()):
        raise PermissionError('Unapproved workspace content')
    name = 'fde-'+uuid.uuid4().hex
    network = name+'-net'
    relay = name+'-relay'
    image = docker('image','inspect',IMAGE,'--format','{{.Id}}')
    docker('network','create','--internal',network)
    try:
        proxy = ROOT/'benchmarks/isolated/proxy.py'
        docker('run','-d',*POLICY,'--name',relay,'--user','65534:65534',
               '--mount',f'type=bind,src={proxy},dst=/proxy.py,readonly',
               'python:3.11-slim','python','-B','/proxy.py')
        docker('network','connect','--alias','relay',network,relay)
        command = ['docker','run','-i',*POLICY,'--name',name,'--network',network,
                   '--mount',f'type=bind,src={work},dst=/work,readonly',
                   '-e','HTTPS_PROXY='+PROXY,'-e','HTTP_PROXY='+PROXY,
                   '-e','ALL_PROXY='+PROXY,'-e','CODEX_HOME=/tmp/codex']
        if probe:
            code = (ROOT/'benchmarks/isolated/probe.cjs').read_text()
            return execute(command+['--entrypoint','node',image,'-e',code],check=True).stdout
        command += ['--mount',f'type=volume,src={AUTH},dst=/login,readonly',
                    '--entrypoint','sh',image,'-ec',
                    'umask 077; mkdir /tmp/codex; test -f /login/auth.json || exit 78; cp /login/auth.json /tmp/codex/auth.json; exec codex "$@"',
                    'codex',*FLAGS]
        return command,name,relay,network
    except BaseException:
        cleanup(name,relay,network)
        raise
    finally:
        if probe:
            cleanup(name,relay,network)

def cleanup(name,relay,network):
    for args in [('rm','-f',name),('rm','-f',relay),('network','rm',network)]:
        execute(['docker',*args])

class ContainerCodex(Codex):
    name = 'codex-container'
    def version(self):
        return docker('run','--rm','--network','none',IMAGE,'--version')

    def invoke(self,work,prompt,folder,limit,report):
        command,name,relay,network = isolated(work)
        try:
            report['agent_image'] = docker('image','inspect',IMAGE,'--format','{{.Id}}')
            report['isolation'] = 'Disposable Codex container, read-only source, internal network, restricted HTTPS relay, private temporary state'
            try:
                return self.execute_agent(command,work,prompt,folder,limit,report)
            except RuntimeError:
                if report['exit_status']==78:
                    raise RuntimeError('Container login required') from None
                raise
        finally:
            cleanup(name,relay,network)

if __name__=='__main__':
    with tempfile.TemporaryDirectory() as directory:
        from experiment import prepare
        work = prepare(Path(directory)/'repo','payment')
        result = isolated(work,True)
        print(result)
        path = ROOT/'benchmarks/reports/m85/isolated/probe.json'
        path.parent.mkdir(parents=True,exist_ok=True)
        path.write_text(json.dumps(dict(time=now(),result=result.strip(),
            image=docker('image','inspect',IMAGE,'--format','{{.Id}}'),
            probe_hash=digest((ROOT/'benchmarks/isolated/probe.cjs').read_bytes())),indent=2))

