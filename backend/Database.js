import bcrypt from "bcrypt";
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
        let query = "CREATE DATABASE IF NOT EXISTS POS";
        await db_con.query(query);

        // create users table
        query = "CREATE TABLE IF NOT EXISTS POS.users (" + 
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
        let query = "SELECT * FROM POS.users WHERE student_number = ?";
        let [rows, fields] = await db_con.query(query, [username]);

        //test to see what fields contains
        console.log("Full row object:", rows[0]);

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
        let query = "SELECT * FROM POS.users WHERE student_number = ? AND password_hash = ?";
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
        let query = "INSERT INTO POS.users (student_number, password_hash) VALUES (?, ?)";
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