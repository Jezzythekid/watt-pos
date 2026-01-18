import mysql from 'mysql2/promise';
import { create_POS_database, create_users_table, create_categories_table, create_products_table, create_purchases_table, create_purchase_items_table, create_period_table } from './Initialization.js'
import { addNew_db, modifyUser_db } from './Users.js';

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

    const [result] = await db_con.query("SHOW DATABASES LIKE 'POS'");

    // check if database already exsist
    if (result[0] == null) {
        console.log("POS does not exist, creating database POS");
        await create_tables(db_con);
        await addNew_db(db_con, "000000", "000000");
        await modifyUser_db(db_con, "000000", {first_name:"Admin", last_name:"", legal_age:1, enabled:1, admin:1});
    }

    db_con.query("USE POS");

    return db_con;
}

async function create_tables(db_con) {
    // create database
    await create_POS_database(db_con);

    db_con.query("USE POS");

    // create users table
    await create_users_table(db_con);

    // create catagories table
    await create_categories_table(db_con);

    // create products table
    await create_products_table(db_con);

    // create period table
    await create_period_table(db_con);

    // create purchases table
    await create_purchases_table(db_con);

    // create purchase_items table
    await create_purchase_items_table(db_con);
}

export function disconnect_db(db_con) {
    // End connection with database
    db_con.end();
}