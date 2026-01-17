import express from 'express';
import cors from 'cors';
import { loginUser, addUser } from './Authentication.js';
import { getUsers, modifyUser, removeUser } from './Users.js';
import { getProducts, modifyProduct, addProduct, removeProduct } from './Products.js';
import { addPurchase, getAllPurchases } from './Purchases.js';
import { getOverview, getPeriods, startNewPeriod } from './CollectionRounds.js';
import { addCategory, getCategories, modifyCategory, removeCategory } from './Categories.js';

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

    return res.send(result == null ? "failed" : result);
});

app.post("/api/add_user", async function(req, res) {
    // convert data to stringified JSON
    data = JSON.stringify(req.body);
    console.log("handling POST request: " + data);

    // parsing JSON data
    var data = JSON.parse(data);

    // Add user to database
    var result = await addUser(data.username, data.password);

    return res.send(result ? "success" : "failed");
});

app.post("/api/modify_user", async function(req, res){
    // convert data to stringified JSON
    data = JSON.stringify(req.body);
    console.log("handling POST request: " + data);

    // parsing JSON data
    var data = JSON.parse(data);

    console.log("student_number: " + data.student_number);

    // Add user to database
    var result = await modifyUser(data.student_number, data.new_data);

    return res.send((result != null) ? "success" : "failed");
});

/*
 * POST API handler that starts a new period
 * this adds a new period to the database, disables the current period
 * and enabled the new period
 */
app.post("/api/start_new_period", async function(req, res) {
    console.log("handling POST request to start new period");

    // Add category to database
    var result = await startNewPeriod();

    return res.send(result ? "success" : "failed");
});

/*
 * POST API handler that adds a category to the database
 * data should contain an object of the new category: 
 *   (category_name, category_place, enabled) 
 */
app.post("/api/add_category", async function(req, res) {
    // convert data to stringified JSON
    data = JSON.stringify(req.body);
    console.log("handling POST request to add product: " + data);

    // parsing JSON data
    var data = JSON.parse(data);

    // Add category to database
    var result = await addCategory(data);

    return res.send(result ? "success" : "failed");
});

/*
 * POST API handler that modifies a category
 * data should contain the id of the category to be modified
 * and an object of the new product data: 
 *   (category_name, category_place, enabled) 
 */
app.post("/api/modify_category", async function(req, res){
    // convert data to stringified JSON
    data = JSON.stringify(req.body);
    console.log("handling POST request to modify product: " + data);

    // parsing JSON data
    var data = JSON.parse(data);

    // modify category in database
    var result = await modifyCategory(data.category_id, data.modified_category);

    return res.send((result != null) ? "success" : "failed");
})

/*
 * POST API handler that removes a category from the database
 * data should contain the id of the category:  
 */
app.post("/api/remove_category", async function(req, res) {
    // convert data to stringified JSON
    data = JSON.stringify(req.body);
    console.log("handling POST request to remove product: " + data);

    // parsing JSON data
    var data = JSON.parse(data);

    // Removing category from database
    var result = await removeCategory(data.category_id);

    return res.send(result ? "success" : "failed");
});

/*
 * POST API handler that adds a product to the database
 * data should contain an object of the new product: 
 *   (product_name, price, stock, legal_age, category_id, enabled) 
 */
app.post("/api/add_product", async function(req, res) {
    // convert data to stringified JSON
    data = JSON.stringify(req.body);
    console.log("handling POST request to add product: " + data);

    // parsing JSON data
    var data = JSON.parse(data);

    // Add user to database
    var result = await addProduct(data);

    return res.send(result ? "success" : "failed");
});

/*
 * POST API handler that modifies a product
 * data should contain the product_name of the product to be modified
 * and an object of the new product data: 
 *   (product_name, price, stock, legal_age, category_id, enabled) 
 */
app.post("/api/modify_product", async function(req, res){
    // convert data to stringified JSON
    data = JSON.stringify(req.body);
    console.log("handling POST request to modify product: " + data);

    // parsing JSON data
    var data = JSON.parse(data);

    // Add user to database
    var result = await modifyProduct(data.product_id, data.modified_product);

    return res.send((result != null) ? "success" : "failed");
})

/*
 * POST API handler that removes a product from the database
 * data should contain the id product:  
 */
app.post("/api/remove_product", async function(req, res) {
    // convert data to stringified JSON
    data = JSON.stringify(req.body);
    console.log("handling POST request to remove product: " + data);

    // parsing JSON data
    var data = JSON.parse(data);

    // Removing user from database
    var result = await removeProduct(data.product_id);

    return res.send(result ? "success" : "failed");
});

app.post("/api/remove_user", async function(req, res){
    // convert data to stringified JSON
    data = JSON.stringify(req.body);
    console.log("handling POST request: " + data);

    // parsing JSON data
    var data = JSON.parse(data);

    console.log("student_number: " + data.student_number);

    // Add user to database
    var result = await removeUser(data.student_number);

    return res.send((result != null) ? "success" : "failed");
});

app.post("/api/add_purchase", async function(req, res) {
    let json_data = JSON.stringify(req.body);
    console.log("Handling POST request: " + json_data);

    var data = JSON.parse(json_data);

    var result = await addPurchase(data);

    return res.send(result ? "success" : "failed");
});

/*
 * POST API handler that gets all periods from the database
 * returns "failed" on error.
 */
app.get("/api/get_periods", async function(req, res) {
    // get periods from database
    var result = await getPeriods();
    
    return res.send((result == null) ? "failed" : result )
});


app.get("/api/get_products", async function(req, res) {
    // Get query parameters
    const {category} = req.query;

    // get products from database
    var result = await getProducts(category);
    
    return res.send((result == null) ? "failed" : result )
});

app.get("/api/get_categories", async function(req, res) {
    var result = await getCategories();

    return res.send((result == null) ? "failed" : result )
});

// TODO: implement authentication so that unauthorized users
//  can't use this API
app.get("/api/get_users", async function(req, res) {
    var result = await getUsers();

    return res.send((result == null) ? "failed" : result )
});

app.get("/api/get_purchases", async function(req, res) {
    var result = await getAllPurchases();

    return res.send((result == null) ? "failed" : result );
});

app.get("/api/get_total_overview", async function(req, res) {
    // Get period from request
    const {period_id} = req.query;

    var result = await getOverview(period_id);

    return res.send(result);
})

app.listen(3000, function(){
    console.log('Listening on port 3000');
});
