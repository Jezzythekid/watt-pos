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