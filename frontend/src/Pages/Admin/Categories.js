import { useEffect, useState } from "react";
import axios from 'axios';

import { category_columns } from "../../Admin/AdminTableColumns"

// Component that gets the purchase data from the backend and displays it in a table
import AdminTable from "../../Admin/AdminTable";
import AdminTableEdit from "../../Admin/AdminTableEdit";

const Products = () => {

    const [data, setData] = useState([]);
    const [bufRow, setBufRow] = useState(null);
    const [editState, setEditState] = useState("Edit");

    // Function that gets the data from the backend and fills the table
    async function get_categories() {
        try {
            // fetch data from backend
            let result = await fetch("http://localhost:3000/api/get_categories");
            let obj = await result.json();

            // parse data, to fit table
            const new_data = obj.map(cat => ({
                id: cat.id,
                name: cat.name,
                place: cat.place,
                enabled: cat.enabled
            }));

            setData(new_data);
            
        } catch (err) {
            console.error("error fetching category data " + err);
            setData([]);
        }
    }

    // get users from backend
    useEffect(() => {
        get_categories();
    }, [])

    const handleRowSelect = ({selectedRows}) => {
        setBufRow(selectedRows[0] ?? null);
        setEditState("Edit");
    }

    async function handleEditCategory() {
        // setup data packet
        let data =  {
            category_id: bufRow.id,
            modified_category: {
            category_name: bufRow.name,
            category_place: bufRow.place,
            enabled: bufRow.enabled
            }
        }   

        try {
            // add new category
            let result = await axios.post("http://localhost:3000/api/modify_category", data);

            // check if successfull
            if (result.data != "success") throw "API Error modifying category:\n" + result.data;

            // clear bufRow
            setBufRow(null);
            get_categories();
            
        } catch (err) {
            console.log("error modifying category:\n" + err);
            alert("Error modifying category:\n" + err);
            get_categories();
        }
    }

    /*
     * handleRemoveCategory removes the category selected in bufRow.
     * this is done by sending a POST request using axios.
     */
    async function handleRemoveCategory(id) {
        let data = {category_id: id};

        try {
            // remove category
            let result = await axios.post('http://localhost:3000/api/remove_category', data);
            
            // check if successfull
            if (result.data != "success") throw "API Error removing category:\n" + result.data;

            // clear bufRow
            setBufRow(null);
            get_categories();
        } catch (err) {
            console.log("error removing category:\n" + err);
            alert("Error removing category:\n" + err);
            get_categories();
        }
    }

    /*
     * handleAddNewUser adds a new category to the database
     * this is done by sending a POST request using axios.
     */
    async function handleAddCategory() {

        let data = {
            category_name: bufRow.name,
            category_place: bufRow.place,
            enabled: bufRow.enabled        
        }

        try {
            // add new user with only username and password.
            let result = await axios.post('http://localhost:3000/api/add_category', data);

            // check if successfull
            if (result.data != "success") throw "API Error adding category:\n" + result.data;

            // clear bufRow
            setBufRow(null);
            get_categories();
        } catch (err) {
            console.error("Error adding category:\n" + err);
            alert("Error adding category:\n" + err);
            get_categories();
        }
    }

    /*
     * handleChangeState changes the state to "Add"
     * it also sets the bufRow to a row of emtpy strings
     */
    async function handleChangeState() {
        let empty_row = {
            id: "",
            name: "",
            place: "",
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
                columns={category_columns}
                onRowSelect={handleRowSelect}/>

            <AdminTableEdit 
                columns={category_columns} 
                bufRow={bufRow} 
                setBufRow={setBufRow} 
                state={editState}
                onEdit_row={() => handleEditCategory()}
                onRemove_row={() => handleRemoveCategory(bufRow?.id)}
                onAddNew_row={() => handleAddCategory()}/>
            </div>
            <button onClick={handleChangeState}>Add new Category</button>
        </div>
    )
}

export default Products;