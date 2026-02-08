# Backend

In this document `~/` refers to `/backend/`.

The backend is a node.js [express](https://expressjs.com/) project.

The backend directory has the following structure:

```
Backend
├── App.js
├── Authentication.js
├── Categories.js
├── CollectionRounds.js
├── Database
│   ├── Categories.js
│   ├── CollectionRounds.js
│   ├── Connection.js
│   ├── Initialization.js
│   ├── Products.js
│   ├── Purchases.js
│   └── Users.js
├── Products.js
├── Purchases.js
└── Users.js
```

In the ~/Database directory all database related functions are defined, this is made this way to keep a level of abstraction.

## App.js

`App.js` sits at the top of the project, here is defined how the backend should handle [HTTP POST / GET requests](https://www.w3schools.com/tags/ref_httpmethods.asp).  

The app is built as following:

_App.js_
```jsx
const app = express();

app.use(cors());
app.use(express.json());
```

`app.use(cors());` is used to setup [Cross-origin resource sharing](https://en.wikipedia.org/wiki/Cross-origin_resource_sharing), this makes it possible for a website to bypass the same-origin policy, meaning that the frontend can access resources from a different domain than itself.

`app.use(express.json());` is used for easy JSON parsing.

The handling of GET and POST requests are defined as follows:

_App.js (handle GET request)_
```jsx
app.get("/api/get_periods", async function(req, res) {
    // get periods from database
    var result = await getPeriods();
    
    return res.send((result == null) ? "failed" : result )
});
```

_App.js (handle POST request)_
```jsx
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
```

At the bottom of `App.js` `app.listen()` is called to start the listening on port 3000.

_App.js (start listening)_
```jsx
app.listen(3000, function(){
    console.log('Listening on port 3000');
});
```

## API structure

Let's take for this example the `/api/login` API:

_App.js_
```js
app.post("/api/login", async function(req, res) {
    // convert data to stringified JSON
    var data = JSON.stringify(req.body);
    console.log("handling POST request: " + data);

    // parsing JSON data
    data = JSON.parse(data);

    // checking if username + password combination exsist
    var result = await loginUser(data.username, data.password);

    return res.send(result == null ? "failed" : result);
});
```

The data gets extracted from the `req` property using `JSON.stringify()` and `JSON.parse()`:

_App.js_
```js
var data = JSON.stringify(req.body);
data = JSON.parse(data);
```

Then the function `loginUser()` gets called, this is located in `~/Authentication.js`:

_Authentication.js:_
```js
export async function loginUser(username, password) {
    // Connect to database
    var db_con = await connect_db();
    if (db_con == null) {
        return false;
    }

    // Check if username exsist
    let user = await lookupUser_db(db_con, username);
    if (user == null) {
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

    return user
}
```

In `loginUser()` a database connection gets setup, then the program checks if the user exsist by using `lookupUser_db()`. this function is defined in `~/Database/Users.js`:

_~/Database/Users.js:_
```js
export async function lookupUser_db(db_con, username) {
    // Check if user exsist in database
    try {
        // query with ? as escape placeholder to avoid sql injection
        // lookup username in database
        let query = "SELECT first_name, last_name, student_number, birtdate as birthdate, enabled, admin FROM POS.users WHERE student_number = ?";
        let [rows] = await db_con.query(query, [username]);

        // check if user exsist, returning false if not
        if (Object.keys(rows).length == 0) {
            console.log("user " + username + " does not exist")
            return null;
        }

        // user exsist, return true
        return rows;
    } catch(err) {
        // on error: return false and print error to console
        console.log("error checking if user exsist:", err);
        return null;
    }
}
```

`lookupUsers_db()` uses the `db_con` variable to query the database. the queries use `?` as an [escape placeholder](https://en.wikipedia.org/wiki/Escape_character) to insert the `username` variable. This is a protective measure to avoid [sql injection](https://en.wikipedia.org/wiki/SQL_injection). Eventually this function returns the query results or it returns `null` if something went wrong.

---

This structure of function calls happens in almost all API handlers. The API get called in `App.js`, this calls a function in `~/[FILENAME].js` from there a function ending with `_db` gets called, this makes the database calls.


## list of API's:

### HTTP GET:

---

### `/api/get_periods`:
Returns all periods

### `/api/get_products`  `?category=`:
Returns all products. 
Use `category` parameter to get all products in `category` category.

### `/api/get_categories`:
Returns all categories

### `/api/get_users`:
Returns all users

### `/api/get_purchases`:
Returns all purchases

### `/api/get_productget_total_overview`  `?period_id=`:
Returns a total overview of all purchases
Use `period_id` parameter to get a overview of all purchases in `period_id` period.

### HTTP POST:

---

### `/api/login`:
Tries to log the user in based on the provided `username` and `password`.
Returns user info if successful.
Returns `false` if unsuccessful.

### `/api/add_user`:
Adds a new user to the database based on the provided `username` and `password`.
Returns `true` if successful.
Returns `false` if unsuccessful.

### `/api/modify_user`:
Modifies an exsisting user based on the provided `student_number` and `new_data`.
`new_data` is an object and must have the following varables:

- `student_number`
- `first_name`
- `last_name`
- `enabled`
- `legal_age`
- `admin`



### `/api/remove_user`:
Removes a user based on the provided `student_number`.
Returns `"true"` if successful .
Returns `"false"` if unsuccessful.

### `/api/add_category`:
Adds a category based on the provided variables: `category_name`, `category_place` and `enabled`.
Returns `"true"` if successful .
Returns `"false"` if unsuccessful.

### `/api/modify_category`:
Modifies a category based on the provided variables: `category_id` and `modified_category`.
`modified_category` is an object and should have the following variables:

- `category_name`
- `category_place`
- `enabled`

Returns `"true"` if successful .
Returns `"false"` if unsuccessful.
### `/api/remove_category`:
Removes a category based on the provided `category_id`.  
Returns `"success"` if successful.  
Returns `"failed"` if unsuccessful.



### `/api/add_product`:
Adds a product based on the provided variables:

- `product_name`
- `price`
- `stock`
- `legal_age`
- `category_id`
- `enabled`

Returns `"success"` if successful.  
Returns `"failed"` if unsuccessful.



### `/api/modify_product`:
Modifies a product based on the provided variables: `product_id` and `modified_product`.  
`modified_product` is an object and should have the following variables:

- `product_name`
- `price`
- `stock`
- `legal_age`
- `category_id`
- `enabled`

Returns `"success"` if successful.  
Returns `"failed"` if unsuccessful.



### `/api/remove_product`:
Removes a product based on the provided `product_id`.  
Returns `"success"` if successful.  
Returns `"failed"` if unsuccessful.



### `/api/start_new_period`:
Starts a new period, disables the current period and enables the new one.  
Returns `"success"` if successful.  
Returns `"failed"` if unsuccessful.



### `/api/add_purchase`:
Adds a purchase based on the provided varables: `user_name`, `total_price` and an `products` array.  

Each object in `products` must contain:
- `name`
- `amount`

Returns `"success"` if successful.  
Returns `"failed"` if unsuccessful.




