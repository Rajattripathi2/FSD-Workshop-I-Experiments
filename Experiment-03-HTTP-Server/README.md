@'
# Experiment 03: Creating a Basic HTTP Server Using Node.js

## Aim
Create a basic HTTP server using `http.createServer()` that responds with `Hello World`, status code `200 OK`, `Content-Type: text/plain; charset=utf-8`, and a custom `X-Workshop: FSD-Workshop-I` header.

## Steps to Run
1. Open terminal in `Experiment-03-HTTP-Server`
2. Run `node server.js`
3. Open `http://localhost:3000` in a browser or Postman to inspect the response body, status code, and headers
4. Stop the server with `Ctrl+C`

## Result
The server runs at `http://localhost:3000` and returns `Hello World` with HTTP status `200 OK` and the configured response headers.
'@ | Set-Content -Path "README.md" -Encoding UTF8

cd "C:\Users\Vedansh Tripathi\FSD-Workshop-I-Experiments"
