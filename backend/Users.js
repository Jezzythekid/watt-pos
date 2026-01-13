import { getAllUsers_db, lookupUser_db, modifyUser_db, removeUser_db } from "./Database/Users.js";
import { connect_db, disconnect_db } from "./Database/Connection.js";

export async function getUsers() {
    let db_con = await connect_db();

    // insert total purchase
    let data = await getAllUsers_db(db_con);

    // disconnect database
    disconnect_db(db_con);
    return data;
}

export async function modifyUser(student_number, new_data) {
    let db_con = await connect_db();

    // modify user
    let result = await modifyUser_db(db_con, student_number, new_data);

    // disconnect database
    disconnect_db(db_con);
    return result;
}

export async function removeUser(student_number) {
    let db_con = await connect_db();

    // modify user
    let result = await removeUser_db(db_con, student_number);

    // disconnect database
    disconnect_db(db_con);
    return result;
}