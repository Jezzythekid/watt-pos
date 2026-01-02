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

export async function getCategories_db(db_con) {
    if (!db_con) {
        console.log("Error: database connection is undefined");
        return null;
    }
    try {
        let sql = "SELECT POS.categories.category_id, POS.categories.category_name FROM POS.categories" ;
        let [rows] = await db_con.query(sql);
        return rows;
    } catch (err) {
        console.log("Error getting categories: " + err);
        return null;
    }
}