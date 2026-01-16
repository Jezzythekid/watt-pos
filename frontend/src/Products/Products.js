import { useState, useEffect } from "react";

// Products components handles the getting of the products from the backend
// TODO: add out of stock stuff
export function Products({ cart, setCart, category, setTotalPrice, userLegalAge}) {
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
    let alreadyInCart = cart.find(prod => prod.id == id);

    // increment amount if the product already exsist
    // else add the product to the cart and set amount: 1
    if (alreadyInCart) {
      setCart(cart.map(prod =>{
        return prod.id == id ? {...prod, amount: prod.amount + 1} : prod;
      }))
    
    } else {
      setCart([
        // Copy exsisting entries
        ...cart,
        {
          amount: 1,
          id: id, 
          name: name,
          price: price,
        },
      ]);
    }

    // calculate total price (keep a numeric value and round to 2 decimals)
    setTotalPrice(n => Number((n + price).toFixed(2)));
  }

  // Generate list items for each product
  // The key prop in <li> is necessary for React to efficiently update lists
  const listProducts = products.map(product => 
    <li class="product-item" key={product.product_id}>
      <button disabled={!userLegalAge && product.legal_age} onClick={() => {addToCart(product.product_id, product.product_name, product.price);}}>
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
}