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
            console.error("error fetching product data " + err);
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

    /* 
     * handleEditProduct updates the selected row in the Database using the backend API.
     * this is done by sending an POST request using axios.
     */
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

    /*
     * handleRemoveProduct removes the product selected in bufRow.
     * this is done by sending a POST request using axios.
     */
    async function handleRemoveProduct(product_id) {
        let data = {product_id: product_id};

        try {
            let result = await axios.post('http://localhost:3000/api/remove_product', data);
            if (result.data == "success") { 
                get_products();
                setBufRow(null);
            }
            else alert('error removing product');
        } catch (err) {
            console.error("error removing product " + err);
        }
    }

    /*
     * handleAddNewProduct adds a new product to the database
     * this is done by sending a POST request using axios.
     */
    async function handleAddNewProduct() {
        let data = {
            product_name: bufRow.name,
            price: bufRow.price,
            stock: bufRow.stock,
            legal_age: bufRow.legal_age,
            category_id: bufRow.category_id,
            enabled: bufRow.enabled
        };

        try {
            let result = await axios.post('http://localhost:3000/api/add_product', data);
            if (result.data == "success") { 
                get_products();
                setBufRow(null);
            }
            else alert('error adding product');
        } catch (err) {
            console.error("error adding product " + err);
        }
    }

    /*
     * handleChangeState changes the state to "Add"
     * it also sets the bufRow to a row of emtpy strings
     */
    async function handleChangeState() {
        let empty_row = {
            product_name: "",
            price: "",
            stock: "",
            legal_age: "",
            category_id: "",
            enabled: ""
        };

        setBufRow(empty_row);
        setEditState("Add");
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
                onEdit_row={() => handleEditProduct()}
                onRemove_row={() => handleRemoveProduct(bufRow?.id)}
                onAddNew_row={() => handleAddNewProduct()}/>
            </div>
            <button onClick={handleChangeState}>Add new Product</button>
        </div>
    )
}

export default Products;