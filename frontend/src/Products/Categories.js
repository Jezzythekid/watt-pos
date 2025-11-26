// function to handle catagories
// TODO: add getting categories from backend
export function Categories({setCategory}) {
  const categories = ["Drinks", "Sweets", "Chips", "Soups"];

  const listCategories = categories.map(item =>
    <li>
      <button onClick={() => {setCategory(item)}}>{item}</button>
    </li>
  );

  return(
    <div class="category">
      <ul>{listCategories}</ul>
    </div>
  )
}