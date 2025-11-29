import mysql from 'mysql2/promise';
import express from 'express';
import cors from 'cors';
import { loginUser, addUser } from './Authentication.js';
import { getProducts, getCategories } from './Products.js';
import { addPurchase } from './Purchases.js';

const app = express();
// cors used to grant api permissions
// express.json for json stuff
app.use(cors());
app.use(express.json())

const port = 3001;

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

app.post("/api/add_purchase", async function(req, res) {
    data = JSON.stringify(req.body);
    console.log("Handling POST request: " + data);

    var data = JSON.parse(data);

    var result = await addPurchase(data);

    res.send(result == null ? "falied" : "success");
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
