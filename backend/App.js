let mysql = require('mysql2/promise');
const express = require("express");
const app = express();
const port = 3001;

// cors used to grant api permissions
const cors = require('cors');
app.use(cors());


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

app.get("/", async function(req, res) {

    // getting data from database
    // await is used to wait for the promise to resolve
    let data = await getDataFromDB();

    console.log("data to send:", data);

    // responding with JSON data as a string
    return res.send(JSON.stringify(data));
});

app.post("/", function(req, res) {
    return res.send("POST request received");
});

app.listen(3000, function(){
    console.log('Listening on port 3000');
});
