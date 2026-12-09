# Library Docker project
Run:      docker compose up --build
Open:     http://localhost:3000
Compass:  mongodb://admin:library123@localhost:27017/?authSource=admin
Stop:     docker compose down   (add -v to also delete the data)
Note: .env holds the passwords. Do not push it to Git.
