// function to handle catagories
// TODO: add getting categories from backend
export function Categories() {
  const categories = ["Drinks", "Sweets", "Chips", "Soups"];

  const listCategories = categories.map(item =>
    <li>
      <button>{item}</button>
    </li>
  );

  return(
    <div class="category">
      <ul>{listCategories}</ul>
    </div>
  )
}