/*
 * generateOverview_db creates an overview of all users and all total spending
 * TODO: add more function for the user to select timeranges
 */
export async function generateOverview_db(db_con) {
    let query =
        "SELECT u.student_number as student_number, u.first_name as first_name, u.last_name as last_name, SUM(p.total_price) as total " +
        "FROM users u " +
        "INNER JOIN purchases p " +
        "ON p.user_id = u.user_id " +
        "GROUP BY u.user_id";
    
    try {
        let [result] = await db_con.query(query);
        return result;
    } catch (err) {
        console.log("error while generating overview: " + err);
        return null;
    }
}

export async function generatePeriodOverview_db(db_con, period_id) {
    let query =
        "SELECT u.student_number as student_number, u.first_name as first_name, u.last_name as last_name, SUM(p.total_price) as total " +
        "FROM users u " +
        "INNER JOIN purchases p " +
        "ON p.user_id = u.user_id " +
        "WHERE p.period_id = ? " +
        "GROUP BY u.user_id";

    try {
        let [result] = await db_con.query(query, [period_id]);
        return result;
    } catch (err) {
        console.log("error while generating overview: " + err);
        return null;
    }
}

/* 
 * createPeriod_db gets all periods from the database
 */
export async function getPeriods_db(db_con) {
    let query = "SELECT * FROM periods";

    try {
        let [rows] = await db_con.query(query);
        return rows;
    } catch (err) {
        console.log("Error getting periods: " + err);
        return null;
    }
}

/* 
 * createPeriod_db, creates a new period in the periods table
 * the new period get initialized with:
 *  date_start = CURRENT_TIMESTAMP
 *  is_current = false
 */
export async function createPeriod_db(db_con) {
    let query =
        "INSERT INTO periods (date_start, is_current) " +
        "VALUES (CURRENT_TIMESTAMP, false)";

    let period_id;

    try {
        let [result] = await db_con.query(query);

        // check if a new row got added
        if (result.affectedRows != 1) throw "affectedRows: " + result.affectedRows + " expected 1";

        // get id of added period
        period_id = result.insertId;
        console.log("Created new period with ID: " + period_id);
    } catch (err) {
        console.log("error while creating period: " + err);
        return null;
    }

    return period_id;
}

/* 
 * createPeriod_db, creates a new period in the periods table
 */
export async function updateCurrentPeriod_db(db_con, newPeriodId) {
    let query = "UPDATE periods SET is_current = FALSE WHERE is_current = TRUE"

    // disable the previouse period
    try {
        let [result] = await db_con.query(query);

        // check if a new row got added (unless it is the first period, because it is default false)
        if (result.affectedRows != 1 && newPeriodId != 1) throw "affectedRows: " + result.affectedRows + " expected 1";

        console.log("Disbaled current period");
    } catch (err) {
        console.log("error while disabling current period: " + err);
        return null;
    }

    query = "UPDATE periods SET is_current = TRUE WHERE period_id = ?"

    // enable the new period
    try {
        let [result] = await db_con.query(query, [newPeriodId]);

        // check if a new row got added
        if (result.affectedRows != 1) throw "affectedRows: " + result.affectedRows + " expected 1";

        console.log("Enabled period: " + newPeriodId);
    } catch (err) {
        console.log("error while enabling period " + newPeriodId + ": " + err);
        return null;
    }

    return true;
}