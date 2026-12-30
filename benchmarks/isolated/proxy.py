"""CONNECT relay. The agent is attached only to the internal network."""
import select
import socket
import socketserver

ALLOWED = {b'chatgpt.com:443', b'auth.openai.com:443', b'api.openai.com:443'}

class Relay(socketserver.StreamRequestHandler):
    def handle(self):
        self.connection.settimeout(10)
        request = self.rfile.readline(4096).split()
        if len(request)!=3 or request[0]!=b'CONNECT' or request[1] not in ALLOWED:
            self.wfile.write(b'HTTP/1.1 403 Forbidden\r\n\r\n')
            return
        for _ in range(64):
            if self.rfile.readline(4096)==b'\r\n':
                break
        else:
            return
        host = request[1].split(b':')[0].decode()
        with socket.create_connection((host,443),timeout=10) as upstream:
            self.wfile.write(b'HTTP/1.1 200 Connection Established\r\n\r\n')
            while True:
                ready = select.select([upstream,self.connection],[],[],180)[0]
                if not ready:
                    return
                for source in ready:
                    data = source.recv(65536)
                    if not data:
                        return
                    (upstream if source is self.connection else self.connection).sendall(data)

if __name__=='__main__':
    with socketserver.ThreadingTCPServer(('0.0.0.0',8080),Relay) as server:
        server.serve_forever()

