# Watt point of sale (POS)

## Toolchain

- Backend: node.js + express
- Frontend: node.js + react

## Install & run

### docker compose:
- in the root directory run `docker compose up`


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
- open `http://localhost:3000` in a browser

#### using node:

- cd to `./backend`
- run `npm install`
- run `node ./App.js` 
- open `http://localhost:3000` in a browser

---
### frontend:

#### using docker

- cd to `./frontend/watt_pos`
- run: `docker build -t watt_pos_frontend .`
    - builds the docker image from the Dockerfile
    - `-t` specifies the name of the application
- run `docker run -t -p 3001:3000 watt_pos`
    - runs the docker image
    - `-t` allocates a terminal interface
    - `-p` forewards the port from the container to the localhost 3000 -> 3001
- open `http://localhost:3001` in a browser

#### using node

- cd to `./frontend/watt_pos`
- run `npm install`
- run `npm start`