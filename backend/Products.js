import { connect_db,  disconnect_db } from './Database/Connection.js'
import { getProducts_db, getCategories_db, modifyProduct_db, addProduct_db, removeProduct_db } from './Database/Products.js'

/* loginUser(username, password)
 * function connects to the database and returns all products  
 */ 
export async function getCategories() {
    var db_con = await connect_db();
    if (db_con == null) return false;

    // Check if username exsist
    let categories = await getCategories_db(db_con);
    // TODO: fix early return
    if (categories == null) return false;
    
    disconnect_db(db_con);
    return categories;
}

export async function getProducts(category) {
    // Connect to database
    var db_con = await connect_db();
    if (db_con == null) return false;

    // Check if username exsist
    let products = await getProducts_db(db_con, category);
    // TODO: fix early return
    if (products == null) return false;
    
    disconnect_db(db_con);
    return products;
};

export async function modifyProduct(product_id, modified_product) {
    // Connect to database
    var db_con = await connect_db();
    if (db_con == null) return false;

    // modify product
    let result = await modifyProduct_db(db_con, product_id, modified_product);
    
    disconnect_db(db_con);
    return result;
}

export async function addProduct(new_product) {
    // Connect to database
    var db_con = await connect_db();
    if (db_con == null) return false;

    // modify product
    let result = await addProduct_db(db_con, new_product);
    
    disconnect_db(db_con);
    return result;
}

export async function removeProduct(product_id) {
    // Connect to database
    var db_con = await connect_db();
    if (db_con == null) return false;

    // remove product
    let result = await removeProduct_db(db_con, product_id);
    
    disconnect_db(db_con);
    return result;
}