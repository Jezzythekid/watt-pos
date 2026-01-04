import { useEffect, useState } from "react";
import axios from 'axios';

import { products_columns } from "../../Admin/AdminTableColumns"

// Component that gets the purchase data from the backend and displays it in a table
import AdminTable from "../../Admin/AdminTable";
import AdminTableEdit from "../../Admin/AdminTableEdit";

const Products = () => {

    const [data, setData] = useState([]);
    const [bufRow, setBufRow] = useState(null);
    const [editState, setEditState] = useState("Edit");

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

    const handleRowSelect = ({selectedRows}) => {
        setBufRow(selectedRows[0] ?? null);
        setEditState("Edit");
    }

    async function handleEditProduct() {
        // setup data packet
        let data =  {
            product_id: bufRow.id,
            modified_product: {
            product_name: bufRow.name,
            price: bufRow.price,
            stock: bufRow.stock,
            legal_age: bufRow.legal_age,
            category_id: bufRow.category_id,
            enabled: bufRow.enabled
            }
        }   

        try {
            let result = await axios.post("http://localhost:3000/api/modify_product", data);
            if (result.data == "success") {
                get_products();
                setBufRow(null);
            }
            else alert("error modifying product");
        } catch (err) {
            console.log("error modifying product " + err);
        }
    }

    return (
        <div class="table">
            <div class="table-row">
            <AdminTable 
                data={data} 
                columns={products_columns}
                onRowSelect={handleRowSelect}/>

            <AdminTableEdit
                columns={products_columns} 
                bufRow={bufRow} 
                setBufRow={setBufRow} 
                state={editState}
                onEdit_row={() => handleEditProduct()}/>
            </div>
        </div>
    )
}

export default Products;