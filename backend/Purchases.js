import { connect_db, disconnect_db } from "./Database/Connection.js";
import { decreaseStock_db } from "./Database/Products.js";
import { insertPurchase_db, insertPurchaseItem_db, getAllPurchases_db, getAllPurchaseItems_db } from "./Database/Purchases.js";

// function to handle purchases
export async function addPurchase(data) {
    // connect to database
    
    let db_con = await connect_db();
    // insert total purchase
    let purchase_id = await insertPurchase_db(db_con, data.user_name, data.total_price);

    // TODO add function that removes all purchases if one insert purchase_item fails
    let success = null;
    for (const product of data.products) {
        success = await insertPurchaseItem_db(db_con, purchase_id, product.name, product.amount);
        if (success == null) return null;
    }

    for (const product of data.products) {
        success = await decreaseStock_db(db_con, product.name, product.amount);
        if (success == null) return null;
    }

    // disconnect database
    disconnect_db(db_con);
    return success == null ? null : success;
}

export async function getAllPurchases() {
    // connect to database
    let db_con = await connect_db();

    let result = await getAllPurchases_db(db_con);

    for (const pur of result) {
        pur.products = await getAllPurchaseItems_db(db_con, pur.purchase_id);
    }

    return result;
}