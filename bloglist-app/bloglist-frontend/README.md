# Bloglist Frontend

## Running the app

Run `npm install` and `npm run dev`

To deploy, run `npm run build`

It requires a connection with a MongoDB database. I used MongoDB Atlas throughout the entire course. My credentials for the login page are `root:sekret` 🤙.

## Docker

To run the app in Docker for development, run `docker compose -f docker-compose.dev.yml up --build -d`, the frontend is accessible via a reverse proxy at `http://localhost:8080`. The backend is also proxied at `http://localhost:8080/api`

To run the app in Docker for production, run `docker compose up --build -d`. Additional configs might be necessary for deploying in a specific host:port. But it should work out of the box on `http://localhost:8080/`.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
