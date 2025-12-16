
import bcrypt from "bcrypt";

// usually 10, but 8 has been deliberary chosen because the application will be localhosted on a (probably) slow PC
const SALTROUNDS = 8;

export async function lookupUser_db(db_con, username) {
    // Check if user exsist in database
    try {
        // query with ? as escape placeholder to avoid sql injection
        // lookup username in database
        let query = "SELECT * FROM POS.users WHERE student_number = ?";
        let [rows, fields] = await db_con.query(query, [username]);

        // check if user exsist, returning false if not
        if (Object.keys(rows).length == 0) {
            console.log("user " + username + " does not exist")
            return false;
        }

        // user exsist, return true
        return true;
    } catch(err) {
        // on error: return false and print error to console
        console.log("error checking if user exsist:", err);
        return false;
    }
}

export async function comparePassword_db(db_con, username, plain_password) {
    // Check if username + password combination exsist
    try {
        // lookup combination username + password
        let query = "SELECT * FROM POS.users WHERE student_number = ?";
        let [rows, fields] = await db_con.query(query, [username]);

        // check if username + password combination exsist, returns false if not
        let db_password = rows[0].password_hash;
        let success = await bcrypt.compare(plain_password, db_password);

        return success ? true : false;
    } catch(err) {
        // on error: return false and print error to console
        console.log("error checking if user exsist:", err);
        return false;
    }
}

export async function addNew_db(db_con, username, plain_password) {
    // generate hash
    let hash_password = await bcrypt.hash(plain_password, SALTROUNDS);

    // Add new user to database
    try {
        // insert user into database
        let query = "INSERT INTO POS.users (student_number, password_hash) VALUES (?, ?)";
        await db_con.query(query, [username, hash_password]);
        return true;
    } catch(err) {
        // on error: return false and print error to console
        console.log("error adding user: ", err);
        return false;
    }
}

export async function getAllUsers_db(db_con) {
    // get all users.
    try {
        // query database
        let query = "SELECT student_number, first_name, last_name, enabled, legal_age, admin FROM POS.users";
        let [rows] = await db_con.query(query);
        return rows;
    } catch (err) {
        // on error: return null and print error.
        console.log("error getting users " + err );
        return null;
    }
}