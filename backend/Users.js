import { getAllUsers_db } from "./Database/Users.js";
import { connect_db, disconnect_db } from "./Database/Connection.js";

export async function getUsers() {
    let db_con = await connect_db();

    // insert total purchase
    let data = await getAllUsers_db(db_con);

    // disconnect database
    disconnect_db(db_con);
    return data;
}