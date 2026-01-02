import { useEffect, useState } from "react";
import { products_columns } from "../../Admin/AdminTableColumns"

// Component that gets the purchase data from the backend and displays it in a table
import AdminTable from "../../Admin/AdminTable";

const Products = () => {

    const [data, setData] = useState([]);

    // Function that gets the data from the backend and fills the table
    async function get_products() {
        try {
            // fetch data from backend
            let result = await fetch("http://localhost:3000/api/get_products");
            let obj = await result.json();

            // parse data, to fit table
            const new_data = obj.map(prod => ({
                id: prod.product_id,
                name: prod.product_name,
                price: prod.price,
                stock: prod.stock,
                legal_age: prod.legal_age,
                category_id: prod.category_id,
                enabled: prod.enabled
            }));

            setData(new_data);
            
        } catch (err) {
            console.error("error fetching user data " + err);
            setData([]);
        }
    }

    // get users from backend
    useEffect(() => {
        get_products();
    }, [])

    return (
        <div class="table">
            <AdminTable data={data} columns={products_columns} />
        </div>
    )
}

export default Products;