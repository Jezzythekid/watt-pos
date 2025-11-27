export async function create_POS_database(db_con) {
    // create database
    try {
        let query = "CREATE DATABASE IF NOT EXISTS POS";
        await db_con.query(query);
    } catch (err) {
        // on error: return NULL and print error to console
        console.log("error creating database:", err);
        return null;
    }
}

export async function create_users_table(db_con) {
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
}

export async function create_categories_table(db_con) {
    // create categories table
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
}

export async function create_products_table(db_con) {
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
}