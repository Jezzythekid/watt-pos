import { useState } from "react";

// function to handle catagories
export function Categories({setCategory}) {
  const [categories, setCategories] = useState([]);

  // function to get categories from backend
  async function getCategories() {
    let data = await fetch("http://localhost:3000/api/get_categories") 
    let categories = await data.json();
    setCategories(categories);
  }

  getCategories();

  // generate the butten for each item in categories 
  const listCategories = categories.map(item =>
    <li>
      <button onClick={() => {setCategory(item.category_name)}}>
        {item.category_name}
      </button>
    </li>
  );

  return(
    <div class="category">
      <ul>{listCategories}</ul>
    </div>
  );
}