import { connect_db,  disconnect_db } from './Database/Connection.js'
import { lookupUser_db, comparePassword_db, addNew_db } from './Database/Users.js'

/* loginUser(username, password)
 * function connects to the database and checks if the username + password
 * combination exsists
 *
 * TODO: implement hashing + salting algorithm
 */ 
export async function loginUser(username, password) {
    // Connect to database
    var db_con = await connect_db();
    if (db_con == null) {
        disconnect_db(db_con); 
        return false;
    }

    // Check if username exsist
    let exsist = await lookupUser_db(db_con, username);
    if (!exsist) {
        disconnect_db(db_con); 
        return false;
    }

    // Check if username + password combination matches in the database
    let success = await comparePassword_db(db_con, username, password);
    if (!success) {
        disconnect_db(db_con); 
        return false;
    }

    disconnect_db(db_con);

    return true
}

export async function addUser(username, password) {
    // Connect to database
    var db_con = await connect_db();
    if (db_con == null) {
        disconnect_db(db_con); 
        return false;
    }

    // Check if username already exsist
    let exsist = await lookupUser_db(db_con, username);
    if (exsist) {
        disconnect_db(db_con); 
        return false;
    }

    // Add user to database
    let success = await addNew_db(db_con, username, password);
    if (!success) {
        disconnect_db(db_con); 
        return false;
    }

    disconnect_db(db_con);

    return true
}
