import mysql from 'mysql2/promise';


export async function connect_db() {
    // Connect to database and return connection if successfull
    try {
        var db_con = await mysql.createConnection({
            host: "database",
            user: "root",
            password: "password"
        });

        await db_con.connect();

        // create database
        let query = "CREATE DATABASE IF NOT EXISTS test";
        await db_con.query(query);

        // create table
        query = "CREATE TABLE IF NOT EXISTS test.users (name varchar(255), password varchar(255), age int)"
        await db_con.query(query);
    } catch (err) {
        // on error: return NULL and print error to console
        console.log("error connecting to database:", err);
        return null;
    }

    return db_con;
}

export async function lookupUser_db(db_con, username) {
    // Check if user exsist in database
    try {
        // query with ? as escape placeholder to avoid sql injection
        // lookup username in database
        let query = "SELECT * FROM test.users WHERE name = ?";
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

export async function comparePassword_db(db_con, username, password) {
    // Check if username + password combination exsist
    try {
        // lookup combination username + password
        let query = "SELECT * FROM test.users WHERE name = ? AND password = ?";
        let [rows, fields] = await db_con.query(query, [username, password]);

        // check if username + password combination exsist, returns false if not
        if (Object.keys(rows).length == 0) {
            console.log(username + "'s password does not match with db");
            return false;
        }

        // returning true if username and password combination exsist
        return true;
    } catch(err) {
        // on error: return false and print error to console
        console.log("error checking if user exsist:", err);
        return false;
    }
}

export async function addNew_db(db_con, username, password) {
    // Add new user to database
    try {
        // insert user into database
        let query = "INSERT INTO test.users (name, password, age) VALUES (?, ?, null)";
        await db_con.query(query, [username, password]);
        return true;
    } catch(err) {
        // on error: return false and print error to console
        console.log("error adding user: ", err);
        return false;
    }
}

export function disconnect_db(db_con) {
    // End connection with database
    db_con.end();
}