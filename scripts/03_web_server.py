from http.server import HTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os

os.chdir(Path(__file__).resolve().parent.parent)

host = "127.0.0.1"
port = 8080

server = HTTPServer((host, port), SimpleHTTPRequestHandler)

print("===== WEB SERVER =====")
print("Address:", host)
print("Port:", port)
print("URL: http://127.0.0.1:8080")
print("Nhan Ctrl + C de dung Server")

try:
    server.serve_forever()
except KeyboardInterrupt:
    print("\nWeb Server da dung!")
finally:
    server.server_close()