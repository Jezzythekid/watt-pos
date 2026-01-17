export async function  insertPurchase_db(db_con, user_name, total_price) {
    let query = "INSERT INTO purchases (user_id, period_id, total_price) " +
            "SELECT DISTINCT u.user_id, p.period_id, ? FROM users u " +
            "INNER JOIN periods p " +
            "ON p.is_current = TRUE " +
            "WHERE u.student_number = ?";

    // insert user_id, current period_id and total_price into the purchases table
    try {
        let [result]  = await db_con.query(query, [total_price, user_name]);

        // check if a new row is added
        if (result.affectedRows != 1) throw "Affected rows = " + result.affectedRows + ", expected 1";

        // get the generated purchase_id
        let purchase_id = result.insertId;

        // return purchase_id
        console.log("Created purchase with id: " + purchase_id);
        return purchase_id;
    } catch (err) {
        console.error("Error inserting purchase: " + err);
        return null;
    };
}

export async function insertPurchaseItem_db(db_con, purchase_id, product_name, amount) {
    let query = "INSERT INTO POS.purchase_items " +
        "(purchase_id, product_id, product_name, price, amount, subtotal_price) " +
        "SELECT ?, products.product_id, products.product_name, products.price, ?, products.price * ? " +
        "FROM POS.products WHERE POS.products.product_name = ?";
    
    try {
        let [result] = await db_con.query(query, [purchase_id, amount, amount, product_name]);
        console.log("inserted " + amount + " x " + product_name + " into purchase_items | affectedRows: ", result.affectedRows + ' ' + typeof(result.affectedRows));

        // if insert does not affect 1 row, something went wrong, so return null
        if (result.affectedRows != 1) return null;
        return true;
    } catch (err) {
        console.error("Error inserting purchase_item: " + err);
        return null;
    }
}

export async function getAllPurchases_db(db_con) {
    let query = "SELECT purchase_id, user_id, timestamp, total_price " +
                "FROM purchases ORDER BY purchase_id";

    try {
        let [result] = await db_con.query(query);
        return result;
    } catch (err) {
        console.log("Error getting purchases " + err);
        return null;
    }
}

export async function getAllPurchaseItems_db(db_con, purchase_id) {
    let query = "SELECT i.product_name, i.amount, i.price, i.subtotal_price " +
                "FROM purchases AS p INNER JOIN purchase_items AS i ON p.purchase_id = i.purchase_id " +
                "WHERE p.purchase_id = ?";

    try {
        let [result] = await db_con.query(query, [purchase_id]);
        return result;
    } catch (err) {
        console.log("Error getting purchase_items " + err);
        return null;
    }
}