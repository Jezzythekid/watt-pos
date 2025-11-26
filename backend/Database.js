import bcrypt from "bcrypt";
import mysql from 'mysql2/promise';

// usually 10, but 8 has been deliberary chosen because the application will be localhosted on a (probably) slow PC
const SALTROUNDS = 8;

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
    try {
        let query = "CREATE DATABASE IF NOT EXISTS POS";
        await db_con.query(query);
    } catch (err) {
        // on error: return NULL and print error to console
        console.log("error creating database:", err);
        return null;
    }

    // create users table
    try {
        let query = "CREATE TABLE IF NOT EXISTS POS.users (" + 
                "first_name varchar(255)," + 
                "last_name varchar(255)," + 
                "student_number int," +
                "birtdate date," + 
                "password_hash varchar(255)," + 
                "enabled bool," + 
                "legal_age bool," + 
                "admin bool)";
        
        await db_con.query(query);
    } catch (err) {
        // on error: return NULL and print error to console
        console.log("error creating POS.users:", err);
        return null;
    }

    // create users table
    try {
        let query = "CREATE TABLE IF NOT EXISTS POS.categories (" + 
                "category_id int," +
                "category_name varchar(255)," +
                "category_place int," +
                "enabled bool," +
                "PRIMARY KEY (category_id))";
        
        await db_con.query(query);
    } catch (err) {
        // on error: return NULL and print error to console
        console.log("error creating POS.categories", err);
        return null;
    }
    
    // create users table
    try {
        let query = "CREATE TABLE IF NOT EXISTS POS.products (" + 
                "product_id int," +
                "product_name varchar(255)," + 
                "price float," + 
                "stock int," +
                "legal_age date," + 
                "category_id int," + 
                "enabled bool," +
                "PRIMARY KEY (product_id)," +
                "FOREIGN KEY (category_id) REFERENCES POS.categories(category_id))";
        
        await db_con.query(query);
    } catch (err) {
        // on error: return NULL and print error to console
        console.log("error creating POS.products", err);
        return null;
    }

    return db_con;
}

export async function lookupUser_db(db_con, username) {
    // Check if user exsist in database
    try {
        // query with ? as escape placeholder to avoid sql injection
        // lookup username in database
        let query = "SELECT * FROM POS.users WHERE student_number = ?";
        let [rows, fields] = await db_con.query(query, [username]);

        // check if user exsist, returning false if not
        if (Object.keys(rows).length == 0) {
            console.log("user " + username + " does not exist")
            return false;
        }

        // user exsist, return true
        return true;
    } catch(err) {
        // on error: return false and print error to console
        console.log("error checking if user exsist:", err);
        return false;
    }
}

export async function comparePassword_db(db_con, username, plain_password) {
    // Check if username + password combination exsist
    try {
        // lookup combination username + password
        let query = "SELECT * FROM POS.users WHERE student_number = ?";
        let [rows, fields] = await db_con.query(query, [username]);

        // check if username + password combination exsist, returns false if not
        let db_password = rows[0].password_hash;
        let success = await bcrypt.compare(plain_password, db_password);

        return success ? true : false;
    } catch(err) {
        // on error: return false and print error to console
        console.log("error checking if user exsist:", err);
        return false;
    }
}

export async function addNew_db(db_con, username, plain_password) {
    // generate hash
    let hash_password = await bcrypt.hash(plain_password, SALTROUNDS);

    // Add new user to database
    try {
        // insert user into database
        let query = "INSERT INTO POS.users (student_number, password_hash) VALUES (?, ?)";
        await db_con.query(query, [username, hash_password]);
        return true;
    } catch(err) {
        // on error: return false and print error to console
        console.log("error adding user: ", err);
        return false;
    }
}

export async function getProducts_db(db_con, category) {
    // get enabled products from database.
    if (!db_con) {
        console.log("Error: database connection is undefined");
        return null;
    }
    try {
        let sql = "SELECT POS.products.* FROM POS.products " + 
            "INNER JOIN POS.categories ON POS.products.category_id = POS.categories.category_id " + 
            'WHERE POS.products.enabled = 1 AND POS.categories.category_name = ?';

        let [rows] = await db_con.query(sql, [category]);
        return rows;
    } catch (err) {
        console.log("Error getting products " + err);
        return null;
    }
}

export async function getCategories_db(db_con) {
    if (!db_con) {
        console.log("Error: database connection is undefined");
        return null;
    }
    try {
        let sql = "SELECT POS.categories.category_name FROM POS.categories" ;
        let [rows] = await db_con.query(sql);
        return rows;
    } catch (err) {
        console.log("Error getting categories: " + err);
        return null;
    }
}

export function disconnect_db(db_con) {
    // End connection with database
    db_con.end();
}