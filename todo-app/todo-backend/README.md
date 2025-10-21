# Express application

Install dependencies with `npm install`

Run with `npm start`

Or in development mode with `npm run dev`

# Visit counter

When running the server, visit http://localhost:3000 to see visit counter, or give environment variable `PORT` to change the port.

# MongoDB

The application has /todos crud which requires a MongoDB. Pass connection url with env `MONGO_URL`

```sh
MONGO_URL=mongodb://the_username:the_password@localhost:3456/the_database npm run dev
```

Debug with docker compose

```sh
docker compose exec -it mongo mongosh -u root -p example
```

# Redis

Pass connection url with env `REDIS_URL`

```sh
REDIS_URL=redis://localhost:6379 npm run dev
```

Debug with docker compose

```sh
docker compose exec -it redis redis-cli
```

# Docker

```sh
docker build -t todo-express-backend . && docker run --rm --name todo-express-backend -p 3000:3000 todo-express-backend:latest
```

Run backend in development mode (with both MONGO_URL and REDIS_URL env variables)

```sh
MONGO_URL=mongodb://the_username:the_password@localhost:3456/the_database REDIS_URL=redis://localhost:6379 npm run dev
```
