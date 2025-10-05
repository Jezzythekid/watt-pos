# Watt point of sale (POS)

## Toolchain

- Backend: node.js + express
- Frontend: node.js + react + Vite

## Install & run

### backend:
#### using docker

- cd to `./backend`
- run: `docker build -t watt_pos .`
    - builds the docker image from the Dockerfile
    - `-t` specifies the name of the application
- run `docker run -t -p 3000:3000 watt_pos`
    - runs the docker image
    - `-t` allocates a terminal interface
    - `-p` forewards the port from the container to the localhost 3000 -> 3000

#### using node:

- cd to `./backend`
- run `npm install`
- run `node ./App.js` 
- open `http://localhost:3000` in a browser

---
### frontend:

- cd to `./frontend/watt_pos_frontend`
- run `npm install`
- run `npm run dev`