let mysql = require('mysql2/promise');
const express = require("express");
const app = express();
const port = 3001;

// cors used to grant api permissions
const cors = require('cors');
app.use(cors());
app.use(express.json())


async function getDataFromDB() {
    // connecting to database
    try {
        var db_con = await mysql.createConnection({
            host: "database",
            user: "root",
            password: "password",
            database: "test"
        });

        con_status = await db_con.connect();
    } catch (error) {
        console.log("error connecting to database:", error);
        return;
    }

    // querying database
    try {
        var [rows, fields] = await db_con.query("SELECT * FROM test.users");
    } catch (error) {
        console.log("error querying database:", error);
        return;
    }

    // logging and returning results
    console.log("query result:", rows);
    return rows;
}

async function loginUser(username, password) {
    // connect to database
    try {
        var db_con = await mysql.createConnection({
            host: "database",
            user: "root",
            password: "password",
            database: "test"
        });

        con_status = await db_con.connect();
    } catch (error) {
        console.log("error connecting to database:", error);
        return;
    }

    // check if user exsist in db
    try {
        // query with ? as escape placeholder to avoid sql injection
        var query = "SELECT * FROM test.users WHERE name = ?";
        var [rows, fields] = await db_con.query(query, [username]);

        if (Object.keys(rows).length == 0) {
            console.log("user " + username + " does not exist")
            return false;
        }

        console.log("user found: " + JSON.stringify(rows))

        var query = "SELECT * FROM test.users WHERE name = ? AND password = ?";
        var [rows, fields] = await db_con.query(query, [username, password]);

        if (Object.keys(rows).length == 0) {
            console.log("passwords do not match")
            return false;
        }

        console.log("username and password match")
        return true;

    } catch (err) {
        console.log("error msg: " + err)
        return false;
    }
}

app.get("/", async function(req, res) {

    // getting data from database
    // await is used to wait for the promise to resolve
    let data = await getDataFromDB();

    console.log("data to send:", data);

    // responding with JSON data as a string
    return res.send(JSON.stringify(data));
});

app.post("/", function(req, res) {
    console.log("POST request received | Data: " + JSON.stringify(req.body));
    return res.send("POST request received");
});

app.post("/api/login", async function(req, res) {
    // convert data to stringified JSON
    data = JSON.stringify(req.body);
    console.log("handling POST request: " + data);

    // parsing JSON data
    var data = JSON.parse(data);

    var result = await loginUser(data.username, data.password);

    if (result)
        return res.send("success");
    else   
        return res.send("failed");
});

app.listen(3000, function(){
    console.log('Listening on port 3000');
});
