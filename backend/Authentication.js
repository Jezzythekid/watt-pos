import mysql from 'mysql2/promise';


/* loginUser(username, password)
 * function connects to the database and checks if the username + password
 * combination exsists
 *
 * TODO: implement hashing + salting algorithm
 */ 
export async function loginUser(username, password) {
    // Connect to database
    try {
        var db_con = await mysql.createConnection({
            host: "database",
            user: "root",
            password: "password",
            database: "test"
        });

        await db_con.connect();
    } catch (error) {
        console.log("error connecting to database:", error);
        return;
    }

    // Check if username + password combination exsist
    try {
        // query with ? as escape placeholder to avoid sql injection
        // lookup username in database
        var query = "SELECT * FROM test.users WHERE name = ?";
        var [rows, fields] = await db_con.query(query, [username]);

        // check if user exsist, returning false if not
        if (Object.keys(rows).length == 0) {
            console.log("user " + username + " does not exist")
            db_con.end();
            return false;
        }

        console.log("user found: " + JSON.stringify(rows))

        // lookup combination username + password
        var query = "SELECT * FROM test.users WHERE name = ? AND password = ?";
        var [rows, fields] = await db_con.query(query, [username, password]);

        // check if username + password combination exsist, returns false if not
        if (Object.keys(rows).length == 0) {
            console.log("passwords do not match")
            db_con.end();
            return false;
        }

        // returning true if username and password combination exsist
        console.log("username and password match")
        db_con.end();
        return true;

    } catch (err) {
        console.log("error msg: " + err)
        db_con.end();
        return false;
    }
}
