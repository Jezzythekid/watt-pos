# Watt point of sale (POS)

Watt Point of Sale to be userd in the wattroom of our lovely assosiation.

## Announcement

I am aware that the code is messy, I am trying not to prematurely optimize. A great code cleanup will happen if the basic functionallity is done

## Toolchain

- Backend: [node.js](https://nodejs.org) + [express](https://expressjs.com/)
- Frontend: [node.js](https://nodejs.org) + [react](https://react.dev/)
- Database: [MySQL](https://www.mysql.com/)

### Frontend packages

- [axios](https://axios-http.com): for post requests.
- [react-router-dom](https://reactrouter.com/): for routing.
- [react-data-table-component](https://react-data-table-component.netlify.app): for easy datatables.
    - [styled-components](https://styled-components.com/): dependency for styling
 
### Backend packages

- [nodemon](https://nodemon.io/) for development (restarting the server on changes)
- [mysql2](https://www.npmjs.com/package/mysql2) for database connection
- [cors](https://www.npmjs.com/package/cors) for [Cross Origin Resource Sharing](https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
- [bcrypt](https://www.npmjs.com/package/bcrypt) for password hashing

## Install & run

### Docker compose:
- run `docker compose up --build -d`

## Connect to the Database:

to connect to the sql-monitor in the container run:

- `docker exec -it watt_pos-database-1 mysql -u root -p`

    - `docker exec` executes the `mysql -u root -p` command inside the container
    - `-it` allocated an tty and keeps the STDOUT open

