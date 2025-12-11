import { useState, useEffect } from "react";

// function to handle catagories
export function Categories({setCategory}) {
  const [categories, setCategories] = useState([]);

  // function to get categories from backend
  // useEffect used because otherwise an infinite re-renders are caused
  useEffect(() => {
    // function that fetches data and parses it
    async function getCategories() {
      try {
        let data = await fetch("http://localhost:3000/api/get_categories") 
        let categories = await data.json();
        setCategories(categories);
      } catch (err) {
        console.error("Error fetching products:", err);
        setCategories([]);
      }
    }

    getCategories();
    }, []);

  // generate the butten for each item in categories 
  const listCategories = categories.map(item =>
    <li class="category" key={item.category_id}>
      <button onClick={() => {setCategory(item.category_name)}}>
        {item.category_name}
      </button>
    </li>
  );

  return(
    <div class="category">
      <ul class="category">{listCategories}</ul>
    </div>
  );
}