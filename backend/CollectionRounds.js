import { connect_db, disconnect_db } from "./Database/Connection.js";
import { generateOverview_db } from "./Database/CollectionRounds.js";

/*
 * getOverview creates an overview of all users and all total spending
 * TODO: implement overviews with collection rounds that show the overview within a certain time period 
 */
export async function getOverview() {
    var db_con = await connect_db();
    if (db_con == null) return false;

    // generate overview
    let result = generateOverview_db(db_con);
    
    disconnect_db(db_con);
    return result;
} 