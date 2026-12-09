# express-library (Sections 6 and 7)

A library API built with Express and MongoDB.

## First time (needs internet once)
    npm install

This downloads express and mongodb into the node_modules folder.
After that the project also works without internet.

## Files in order
| File | What it shows |
|---|---|
| 00-async-demo.js | async / await |
| 01-hello-express.js | the first Express app |
| 02-routes.js | routes, params, query, JSON, redirect, 404 |
| 03-html-files.js | sending HTML files |
| 04-middleware.js | middleware and POST |
| 05-api-memory.js | full API with an array in memory |
| db.js | connection to MongoDB |
| seed.js | puts the 6 books in MongoDB (library.books) |
| 06-mongo-connect.js | test the connection |
| app.js | full API with MongoDB |

## Run a file
    node 01-hello-express.js
Open http://localhost:3000 and stop the server with Ctrl + C.

## Run the MongoDB API
MongoDB Server must be running. Then:
    node seed.js
    node app.js
