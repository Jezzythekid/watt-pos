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
                "user_id int NOT NULL AUTO_INCREMENT," +
                "first_name varchar(255)," + 
                "last_name varchar(255)," + 
                "student_number int NOT NULL," +
                "birtdate date," + 
                "password_hash varchar(255) NOT NULL," + 
                "enabled bool," + 
                "legal_age bool," + 
                "admin bool," +
                "PRIMARY KEY (user_id))";
        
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
                "category_id int NOT NULL AUTO_INCREMENT," +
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
                "product_id int NOT NULL AUTO_INCREMENT," +
                "product_name varchar(255)," + 
                "price DECIMAL(5, 2)," + 
                "stock int," +
                "legal_age bool," + 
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

export async function create_purchases_table(db_con) {
    // create purchases table
    try {
        let query = "CREATE TABLE IF NOT EXISTS POS.purchases (" + 
                "purchase_id int NOT NULL AUTO_INCREMENT," +
                "user_id int NOT NULL," +
                "timestamp datetime DEFAULT CURRENT_TIMESTAMP," +
                "total_price DECIMAL(5, 2) NOT NULL," + 
                "PRIMARY KEY (purchase_id)," +
                "FOREIGN KEY (user_id) REFERENCES POS.users(user_id))";
        
        await db_con.query(query);
    } catch (err) {
        // on error: return NULL and print error to console
        console.log("error creating POS.purchases", err);
        return null;
    }
}

export async function create_purchase_items_table(db_con) {
    // create purchase_items table
    try {
        let query = "CREATE TABLE IF NOT EXISTS POS.purchase_items (" + 
                "purchase_id int NOT NULL," +
                "product_id int NOT NULL," +
                "product_name VARCHAR(255)," +
                "price DECIMAL(5, 2)," + 
                "amount int," +
                "subtotal_price DECIMAL(5, 2)," +
                "FOREIGN KEY (purchase_id) REFERENCES POS.purchases(purchase_id))";
        
        await db_con.query(query);
    } catch (err) {
        // on error: return NULL and print error to console
        console.log("error creating POS.purchase_items", err);
        return null;
    }
}

export async function create_period_table(db_con) {
    // create periods table
    let query = 
        "CREATE TABLE IF NOT EXISTS POS.periods (" + 
        "period_id int NOT NULL AUTO_INCREMENT," +
        "date_start datetime NOT NULL," +
        "is_current bool NOT NULL, " +
        "PRIMARY KEY (period_id))";
    
    try {
        await db_con.query(query);
    } catch (err) {
        // on error: return NULL and print error to console
        console.log("error creating POS.periods", err);
        return null;
    }

    try {
        await db_con.query(query);
    } catch (err) {
        // on error: return NULL and print error to console
        console.log("error initializing POS.periods", err);
        return null;
    }

}