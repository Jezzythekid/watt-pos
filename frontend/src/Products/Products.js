import { useState, useEffect } from "react";

// Products components handles the getting of the products from the backend
// TODO: add category filter
// TODO: add out of stock stuff
export function Products({ cart, setCart, category }) {
  const [products, setProducts] = useState([]);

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
  

  // function to add products to cart
  function addToCart(id, name, price) {
    setCart([
      // Copy exsisting entries
      ...cart,
      {
        id: id, 
        productName: name,
        price: price,
      },
    ]);
  }

  // Generate list items for each product
  // The key prop in <li> is necessary for React to efficiently update lists
  const listProducts = products.map(product => 
    <li key={product.product_id}>
      <button onClick={() => {addToCart(product.product_id, product.product_name, product.price);}}>
        Add to cart
      </button>
      {product.product_name} €{product.price}
    </li>
  )

  return (
    <div class="products">
      <ul>{listProducts}</ul>
    </div>
  )
}