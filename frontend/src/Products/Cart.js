
// Cart handles the current products within the cart
// TODO: add counter on duplicate products and price calculator
// TODO: add total price calculator
export function Cart({ cart, setCart }) {
  // function to clear cart
  function clearCart() {
    setCart([]);
  }

  // create the list of products in the cart
  const listCart = cart.map(item => 
    <li key={item.id}>
      {item.amount} x {item.productName} €{item.price}
    </li>
  )

  return (
    <div class="cart">
      <button onClick={() => {clearCart();}}>
        clear cart
      </button>
      <ul>{listCart}</ul>
    </div>
  )
}