import { connect_db,  disconnect_db } from './Database/Connection.js'
import { addCategory_db, getCategories_db, modifyCategories_db, removeCategory_db } from "./Database/Categories.js";

export async function getCategories() {
    var db_con = await connect_db();
    if (db_con == null) return false;

    // Check if username exsist
    let categories = await getCategories_db(db_con);

    if (categories == null) {
        disconnect_db(db_con);
        return false;
    }
    
    disconnect_db(db_con);
    return categories;
}

export async function modifyCategory(category_id, modified_category) {
    // Connect to database
    var db_con = await connect_db();
    if (db_con == null) return false;

    // modify product
    let result = await modifyCategories_db(db_con, category_id, modified_category);
    
    disconnect_db(db_con);
    return result;
}

export async function addCategory(new_category) {
    // Connect to database
    var db_con = await connect_db();
    if (db_con == null) return false;

    // modify product
    let result = await addCategory_db(db_con, new_category);
    
    disconnect_db(db_con);
    return result;
}

export async function removeCategory(category_id) {
    // Connect to database
    var db_con = await connect_db();
    if (db_con == null) return false;

    // remove product
    let result = await removeCategory_db(db_con, category_id);
    
    disconnect_db(db_con);
    return result;
}