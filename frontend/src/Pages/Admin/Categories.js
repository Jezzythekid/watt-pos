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


    return (
        <div class="table">
            <div class="table-row">
            <AdminTable 
                data={data} 
                columns={category_columns}/>
            </div>
        </div>
    )
}

export default Products;