# Watt point of sale (POS)

## Toolchain

- Backend: node.js + express
- Frontend: node.js + react
- Database: MySQL

## Install & run

### docker compose:
- run `docker compose up --build -d`
- Before testing the backend, create a database with a table fill it with some data
    - run `docker exec -it watt_pos-database-1 mysql -u root -p`
    - password = `password`
    - run `CREATE DATABASE test;` 
    - run:
    ```sql
    CREATE TABLE test.table (
        name varchar(255),
        age int
    );
    ```
    - run:

    ```sql
    INSERT INTO test.table (name, age)
    VALUES:
        ("John Doe", 1),
        ("Alice Cooper", 2);
    ```
    - run `exit;`

## Install & run individual packages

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

### Database:

Database can only be ran using the `docker compose up --build -d`.

to connect to the sql-monitor in the container run:

- `docker exec -it watt_pos-database-1 mysql -u root -p`

this will:
- `docker exec` executes the `mysql -u root -p` command inside the container
- `-it` allocated an tty and keeps the STDOUT open

