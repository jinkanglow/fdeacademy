def claim(job, worker, now):
    if job.get('worker'):
        return False
    job.update(worker=worker, lease=now+10)
    return True

def finish(job, worker, now):
    job['done'] = True
    return True

