import mysql from 'mysql2/promise';
import { create_POS_database, create_users_table, create_categories_table, create_products_table } from './Initialization.js'

export async function connect_db() {
    // Connect to database and return connection if successfull
    try {
        var db_con = await mysql.createConnection({
            host: "database",
            user: "root",
            password: "password"
        });

        await db_con.connect();
    } catch (err) {
        // on error: return NULL and print error to console
        console.log("error connecting to database:", err);
        return null;
    }

    // create database
    await create_POS_database(db_con);

    // create users table
    await create_users_table(db_con);

    // create catagories table
    await create_categories_table(db_con);

    // create products table
    await create_products_table(db_con);

    return db_con;
}

export function disconnect_db(db_con) {
    // End connection with database
    db_con.end();
}