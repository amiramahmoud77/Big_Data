# node-demo (Section 6)

A small library project to explain the first steps of Node.js.
No packages are needed. Only Node.js must be installed.

## Run a file
    node 01-hello.js

## Files in order
| File | What it shows |
|---|---|
| js-basics/01 to 04 | JavaScript basics: variables, arrays and objects, functions, conditions and loops (run with `node js-basics/01-variables.js`) |
| 01-hello.js | running the first file |
| 02-global.js | the global object, __dirname, __filename |
| 03-timers.js | setTimeout and setInterval |
| books.js + 04-modules.js | modules: module.exports and require |
| 05-fs-read.js | reading a file (asynchronous) |
| 06-fs-write.js | creating a folder and writing a file |
| 07-fs-delete.js | deleting a file |
| 08-streams.js | streams: reading a file in chunks |
| 09-first-server.js | the first server |
| 10-request-info.js | the request and the response |
| server.js | final server: routing, status codes, redirect, JSON |

## Run the final server
    node server.js
Then open http://localhost:3000 in the browser. Stop it with Ctrl + C.

Pages: /  /about  /about-us (redirects to /about)  /books  (any other link gives 404)
