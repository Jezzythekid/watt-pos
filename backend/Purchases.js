import { connect_db, disconnect_db } from "./Database/Connection.js";
import { insertPurchase_db, insertPurchaseItem_db } from "./Database/Purchases.js";

// function to handle purchases
export async function addPurchase(data) {
    // connect to database
    
    let db_con = await connect_db();
    // insert total purchase
    let id = await insertPurchase_db(db_con, data.user_name, data.total_price);

    // todo implement insert purchase item function

    // disconnect database
    disconnect_db(db_con);
    return id == null ? null : id;
}