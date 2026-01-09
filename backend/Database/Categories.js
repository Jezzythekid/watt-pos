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

export async function modifyCategories_db(db_con, id, modified_category) {
    let query =
        "UPDATE categories SET " +
        "category_name = ?, " +
        "category_place = ?, " +
        "enabled = ? " +
        "WHERE category_id = ?";

    try {
        let [result] = await db_con.query(query, [
            modified_category.category_name,
            modified_category.category_place,
            modified_category.enabled,
            id,
        ])

        if (result.affectedRows != 1) throw "Error in query: " + query + "\naffected rows: " + result.affectedRows;
        return true;
    } catch (err) {
        console.log("Error modifying category " + id + ": " + err);
        return null;
    }
}

export async function addCategory_db(db_con, new_category) {
    let query = 
        "INSERT INTO categories (category_name, category_place, enabled) " +
        "VALUES (?, ?, ?)";

    try {
        let [result] = await db_con.query(query, [
            new_category.category_name,
            new_category.category_place,
            new_category.enabled,
        ])

        if (result.affectedRows != 1) throw "Error in query: " + query + "\naffected rows: " + result.affectedRows;
        return true;
    } catch (err) {
        console.log("Error adding category: " + err);
    }
}

export async function removeCategory_db(db_con, id) {
    let query = "DELETE FROM categories WHERE category_id = ?";

    try {
        let [result] = await db_con.query(query, [id]);

        if (result.affectedRows != 1) throw "Error in query: " + query + "\naffected rows: " + result.affectedRows;
        return true;
    } catch (err) {
        console.log("Error removing category " + err);
    }
}