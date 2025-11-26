import mysql from 'mysql2/promise';
import express from 'express';
import cors from 'cors';
import { loginUser, addUser } from './Authentication.js';
import { getProducts, getCategories } from './Products.js';

const app = express();
// cors used to grant api permissions
// express.json for json stuff
app.use(cors());
app.use(express.json())

const port = 3001;

// temporary function to check database connection
async function getDataFromDB() {
    // connecting to database
    try {
        var db_con = await mysql.createConnection({
            host: "database",
            user: "root",
            password: "password"
        });

        await db_con.connect();
    } catch (error) {
        console.log("error connecting to database:", error);
        return;
    }

    // querying database
    try {
        var [rows, fields] = await db_con.query("SELECT * FROM POS.users");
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
    console.log("POST request received | Data: " + JSON.stringify(req.body));
    return res.send("POST request received");
});

app.post("/api/login", async function(req, res) {
    // convert data to stringified JSON
    data = JSON.stringify(req.body);
    console.log("handling POST request: " + data);

    // parsing JSON data
    var data = JSON.parse(data);

    // checking if username + password combination exsist
    var result = await loginUser(data.username, data.password);

    if (result)
        return res.send("success");
    else   
        return res.send("failed");
});

app.post("/api/add_user", async function(req, res) {
    // convert data to stringified JSON
    data = JSON.stringify(req.body);
    console.log("handling POST request: " + data);

    // parsing JSON data
    var data = JSON.parse(data);

    // Add user to database
    var result = await addUser(data.username, data.password);

    if (result)
        return res.send("success");
    else   
        return res.send("failed");
});

app.get("/api/get_products", async function(req, res) {
    // Get query parameters
    const {category} = req.query;

    // get products from database
    var result = await getProducts(category);
    
    if (result != null)
        return res.send(result);
    else
        return res.send("error");
});

app.get("/api/get_categories", async function(req, res) {
    var result = await getCategories();

    if (result != null)
        return res.send(result);
    else
        return res.send("error");
});

app.listen(3000, function(){
    console.log('Listening on port 3000');
});
