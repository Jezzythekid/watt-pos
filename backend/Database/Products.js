export async function getProducts_db(db_con, category) {
    // get enabled products from database.

    if (category == null) {
        var sql = "SELECT POS.products.* FROM POS.products ";
    } else {
        var sql = "SELECT POS.products.* FROM POS.products " + 
            "INNER JOIN POS.categories ON POS.products.category_id = POS.categories.category_id " + 
            'WHERE POS.products.enabled = 1 AND POS.categories.category_name = ?';
    }

    if (!db_con) {
        console.log("Error: database connection is undefined");
        return null;
    }
    try {
        let [rows] = await db_con.query(sql, [category]);
        return rows;
    } catch (err) {
        console.log("Error getting products " + err);
        return null;
    }
}

export async function modifyProduct_db(db_con, product_id, modified_product) {
    let query =
        "UPDATE products SET " +
        "product_name = ?, " +
        "price = ?, " +
        "stock = ?, " +
        "legal_age = ?, " +
        "category_id = ?, " +
        "enabled = ? " +
        "WHERE product_id = ?";
    
    try {
        // query database
        let [result] = await db_con.query(query, [
            modified_product.product_name, 
            modified_product.price, 
            modified_product.stock, 
            modified_product.legal_age, 
            modified_product.category_id, 
            modified_product.enabled,
            product_id
        ])

        // check if modify was sucessful
        if (result.affectedRows != 1) return null;
        return true;

    } catch (err) {
        console.log("Error modifying product " + product_id + ": " + err);
        return null;
    }
}

export async function addProduct_db(db_con, new_product) {
    let query =
        "INSERT INTO products (product_name, price, stock, legal_age, category_id, enabled) " +
        "VALUES (?, ?, ?, ?, ?, ?)";

    try {
        let [result] = await db_con.query(query, [
            new_product.product_name,
            new_product.price,
            new_product.stock,
            new_product.legal_age,
            new_product.category_id,
            new_product.enabled
        ])

        if (result.affectedRows != 1) throw "Error in query: " + query + "\naffected rows: " + result.affectedRows;
        return true;
    } catch (err) {
        console.log("Error adding product " + err);
    }
}

export async function removeProduct_db(db_con, product_id) {
    let query = "DELETE FROM products WHERE product_id = ?";

    try {
        let [result] = await db_con.query(query, [product_id]);

        if (result.affectedRows != 1) throw "Error in query: " + query + "\naffected rows: " + result.affectedRows;
        return true;
    } catch (err) {
        console.log("Error removing product " + err);
    }
}

export async function decreaseStock_db(db_con, product_name, amount) {
    let query = 
        "UPDATE products SET stock = stock - ? " +
        "WHERE product_name = ? ";

    try {
        let [result] = await db_con.query(query, [amount, product_name]);
        // check if modify was sucessful
        if (result.affectedRows != 1) return null;
        return true;
    } catch (err) {
        console.log("error decreasing stock of product: " + product_name + " " + err);
        return null;
    }
}

export async function getCategories_db(db_con) {
    if (!db_con) {
        console.log("Error: database connection is undefined");
        return null;
    }
    try {
        let sql = "SELECT category_id as id, category_name as name, category_place as place, enabled FROM POS.categories" ;
        let [rows] = await db_con.query(sql);
        return rows;
    } catch (err) {
        console.log("Error getting categories: " + err);
        return null;
    }
}