export async function  insertPurchase_db(db_con, user_name, total_price) {
    try {
        let query = "INSERT INTO POS.purchases (user_id, total_price) " +
            "SELECT DISTINCT POS.users.user_id, ? FROM POS.users " +
            "INNER JOIN POS.purchases ON POS.users.user_id = POS.purchases.user_id " +
            "WHERE POS.users.student_number = ?;";

        await db_con.query(query, [total_price, user_name]);

        // get the generated purchase_id
        query = "SELECT purchase_id FROM POS.purchases " +
            "ORDER BY purchase_id DESC LIMIT 1" 
        let [rows] = await db_con.query(query)

        // return purchase_id
        console.log("Created purchase with id: " + rows[0].purchase_id);
        return rows[0].purchase_id;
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