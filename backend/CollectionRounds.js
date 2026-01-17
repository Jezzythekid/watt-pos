import { connect_db, disconnect_db } from "./Database/Connection.js";
import { createPeriod_db, generateOverview_db, generatePeriodOverview_db, getPeriods_db, updateCurrentPeriod_db } from "./Database/CollectionRounds.js";

/*
 * getOverview creates an overview of all users and all total spending
 * TODO: implement overviews with collection rounds that show the overview within a certain time period 
 */
export async function getOverview(period_id) {
    var db_con = await connect_db();
    if (db_con == null) return false;

    // generate overview based on period_id
    let result = period_id == null ? generateOverview_db(db_con) : generatePeriodOverview_db(db_con, period_id); 
    
    disconnect_db(db_con);
    return result;
}

export async function getPeriods() {
    let db_con = await connect_db();
    if (db_con == null) return false;

    // create new period
    let result = getPeriods_db(db_con);
    
    disconnect_db(db_con);
    return result;
}

export async function startNewPeriod() {
    let db_con = await connect_db();
    if (db_con == null) return false;

    // create new period
    let newPeriodId = await createPeriod_db(db_con);

    // check if successfull
    if (newPeriodId == null) {
        disconnect_db(db_con);
        return null;
    }

    // update the current period
    let result = await updateCurrentPeriod_db(db_con, newPeriodId);
    
    disconnect_db(db_con);
    return result;
}