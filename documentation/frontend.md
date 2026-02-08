# Frontend

In this chapter, when referring to a file, `~/` refers to `frontend/src/`.


The frontend is a node.js react project.

At the top there is `~/index.js`, in there the `App` [component](https://react.dev/reference/react/Component) is wrapped in a `<BrowserRouter>` this is for the [routing](https://en.wikipedia.org/wiki/Routing) within the frontend.

_index.js:_

```jsx
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
```


The `App` component is defined in `~/Pages/App.js`. In this file the routes are defined using `<Route>`.

## Routing

[Routing](https://en.wikipedia.org/wiki/Routing) makes it possible to navigate to different pages within the application. Like [http://localhost:3001/login](http://localhost:3001/login). The routes are defined in `~/Pages/App.js`.

All routes are wrapped in `<Routes>`, the routes themselfs are made using `<Route>` and pass the component using the `element` prop.

_App.js_
```html
<Route path="/" element={<Navigate to="/login" replace />} />
<Route path="/login" element={<Login />} />
```

Furthermore, most routes have their component wrapped in a `<ProtectedRoute>` for example `/dashboard`:

_App.js_
```html
<Route 
    path="/dashboard" 
    element={
        <ProtectedRoute>
        <Dashboard />
        </ProtectedRoute>
    } />
```

`<ProtectedRoute>` is a custom component defined in `~/Authentication/ProtectedRoute.js`, this is a small component that returns the provided component if a user has logged in.

```jsx
const ProtectedRoute = ({ children }) => {
    const { user } = useAuth();

    if (!user) {
        // If user is not authenticated, redirect to login page
        return <Navigate to="/login" replace />;
    };
    // If user is authenticated, render the protected component
    return children;
}
```

## Authentication

A custom [context](https://react.dev/learn/passing-data-deeply-with-context) called `Authcontext` has been implemented to handle the authentication [state](https://react.dev/learn/managing-state) of the user. This can be found in `~/Authentication/AuthContext.js`. 

```jsx
const AuthContext = createContext();
```

The context consists of a `user` state and contains the following functions:
- `isLegalAge()`
- `login()`
- `logout()`

_AuthContext.js_
```jsx
export const AuthProvider = ({ children }) => {

    // State that holds the current user, default is null (no user)
    const [user, setUser] = useState(null);

    function isLegalAge(birthdate) { /*...*/ }

    const login = async (username, password) => { /*...*/ }

    const logout = () => { /*...*/ }

    // Wrap children components with AuthContext provider, 
    // so they can access user state and login/logout functions
    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
```

The login function uses [axios](https://axios-http.com/) to send POST requests, this is needed for the login API.  

_AuthContext.js (login API)_
```jsx
let data = {username: username, password: password};

try {
    // Send POST request with username + password
    let post_response = await axios.post('http://localhost:3000/api/login/', data);
    if (!post_response.data) throw "API error";

    response = post_response.data[0];           
} catch (err) {
    console.log("error on sending data: " + err);
    return false;
}
```

The API returns the userdata, this is stored in the user state, this can then be accessed by other component using the `AuthContext`.

```jsx
import { useAuth } from "../Authentication/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div class="Dashboard">
      <p>Welcome {user.first_name}</p>
      <!-- hello -->
    </div>
  );  
}
```

## Dashboard

In `~/Pages/Dashboard.js` the dashboard is implemented, this uses the components defined in `~/Products/Cart.js`, `~/Products/Categories.js`, `~/Products/Products.js`. These components handle the products purchasing.

_Dashboard.js_
```jsx
const Dashboard = () => {
    const navigate = useNavigate();

    const { user } = useAuth();
    const [cart, setCart] = useState([]);
    const [category, setCategory] = useState("Drinks");
    const [totalPrice, setTotalPrice] = useState(0.0);

    /* ... */

    return (
    <div class="Dashboard">
      <p>Welcome {user.first_name}</p>
      <Categories setCategory={setCategory}/>
      <div class="layout">
        <Products cart={cart} 
          setCart={setCart} 
          category={category} 
          setTotalPrice={setTotalPrice}
          userLegalAge={user.legal_age}
          />
        <div class="cart">
          <Cart cart={cart} 
          setCart={setCart}
          totalPrice={totalPrice}
          setTotalPrice={setTotalPrice}
          />
          <button class="cart" onClick={submitPurchase}>buy</button>
        </div>
      </div>
    </div>
  );
}
```

### Categories

`~/Products/Cart.js` is a simple component that fetches all categories from the backend and displays them, it also sets the category when it is pressed, this in turn triggers the [effect](https://react.dev/reference/react/useEffect) in `~/Products/Products.js` that fetches the products.

_Categories.js_
```jsx
// generate the butten for each item in categories 
const listCategories = categories.map(cat =>
<li class="category" key={cat.id}>
    <button onClick={() => {setCategory(cat.name)}}>
    {cat.name}
    </button>
</li>
);

return(
<div class="category">
    <ul class="category">{listCategories}</ul>
</div>
```

### Products

As discussed in Categories, a effect is used to fetch the products based on their catagory, the effect gets triggered when `category` gets updated.   

_Products.js_
```jsx
// Function that gets the avaiable products from the backend
// useEffect used because otherwise an infinite re-renders are caused 
useEffect(() => {
    // function that fetches product data from backend
    async function get_products() {
        try {
            let result = await fetch("http://localhost:3000/api/get_products?category=" + category);
            let data = await result.json();
            setProducts(data);
        } catch (error) {
            console.error("Error fetching products:", error);
            setProducts([]);
        }
    }

    get_products();
}, [category]);
```

The `get_products` API returns JSON, `listProducts` then contains the parsed JSON and generates the list entry per product. 

_Products.js_
```jsx
// Generate list items for each product
// The key prop in <li> is necessary for React to efficiently update lists
const listProducts = products.map(product => 
    <li class="product-item" key={product.product_id}>
        <button disabled={!userLegalAge && product.legal_age} onClick={() => {addToCart(product.product_id, product.product_name, Number(product.price));}}>
        {!userLegalAge && product.legal_age ? "Disabled" : "Add to cart"}
        </button>
        {product.product_name} <br/>
        €{product.price} <br/>
        {product.stock > 0 ? "" : "Out of stock"}
    </li>
)

return (
<div class="products">
    <ul>{listProducts}</ul>
</div>
)
```

### Cart

`Cart` generates a cart where the user can see the products they want to purchase, this is a relative simple component.

_Cart.js_
```jsx
// create the list of products in the cart
const listCart = cart.map(item => 
<li class="cart-item" key={item.id}>
    {item.amount} x {item.name} €{item.price}
</li>
)

return (
<div>
    <button class="cart" onClick={() => {clearCart();}}>
    clear cart
    </button>
    <ul>{listCart}</ul>
    <p>Total: €{totalPrice}</p>
</div>
)
```

## Admin pages

The admin page routes are defined in `App.js` as a nested route, this means that all pages can acessed under `localhost:3001/admin/`.

_App.js_
```jsx
 <Route 
    path="/admin"
    element={
        <ProtectedRoute>
        <AdminLayout />
        </ProtectedRoute>
    } >
    <Route index element={<Navigate to="users" replace />}/>
    <Route path="users" element={<Users />}/>
    <Route path="purchases" element={<Purchases />}/>
    <Route path="products" element={<Products />}/>
    <Route path="categories" element={<Categories />}/>
    <Route path="periods" element={<Periods />}/>
    <Route path="collection_rounds" element={<CollectionRounds />}/>
</Route>
```

### Navbar

The `localhost:3001/admin` route has as its element `<AdminLayout/>`, this is a wrapper component consisting of a navbar. Below the navbar `<Outlet>` is used so the children component gets passed through.

```jsx
const AdminLayout = () => {
    return (
        <>
        <div class="navbar">
            <ul>
            <li><NavLink to="/admin/users">Users</NavLink></li>
            <li><NavLink to="/admin/products">Products</NavLink></li>
            <li><NavLink to="/admin/categories">Categories</NavLink></li>
            <li><NavLink to="/admin/purchases">Purchases</NavLink></li>
            <li><NavLink to="/admin/periods">Periods</NavLink></li>
            <li><NavLink to="/admin/collection_rounds">Overview</NavLink></li>
            <li><NavLink to="/dashboard">Back to Dashboard</NavLink></li>
            </ul>
        </div>
        
        <Outlet />
        </>
    );
};
```

### AdminTable

The admin pages consist mostly of datatables, these tables are from the [react-data-table-component](https://react-data-table-component.netlify.app) package. A custom wrapper component `<AdminTable>` has been made because most of the admin datatables are almost the same.

In `~/Admin/AdminTableColumns.js` the columns of the different tables are defined.

_AdminTableColumns.js_
```jsx
export const category_columns = [
    {
        name: "Category ID",
        key: "id",
        read_only: true,
        selector: row => row.id
    },
    {
        name: "Category name",
        key: "name",
        selector: row => row.name
    },
    {
        name: "Place priority",
        key: "place",
        selector: row => row.place
    },
    {
        name: "Enabled",
        key: "enabled",
        selector: row => row.enabled
    }
]
```

Furthermore, in `<AdminTableEdit>` is the Add/Edit/Remove row component defined, this can be used on tables that can be edited.

_AdminTableEdit.js_
```jsx
return (
    <>
    { bufRow && 
    <div class="edit"> 
        <ul>{EditTable}</ul>
        <RemoveRowButton />
        <EditRowButton />
        <AddNewRowButton />
    </div>
    }
    </>
)
```

The `bufRow &&` means that the underlying components are only visible when `bufRow` is not `null`.