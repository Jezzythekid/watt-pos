import { useState } from "react";

import DataTable from 'react-data-table-component';

import Navbar from '../Admin/Navbar.js'

import "../Admin.css";

const Admin = () => {

    const [data, setData] = useState([]);
    const [columns, setColumns] = useState([]);    


    return (
        <div class="table">
            <Navbar setData={setData} setColumns={setColumns}/>
            <DataTable columns={columns} data={data} selectableRows/>
        </div>
    )
}

export default Admin;