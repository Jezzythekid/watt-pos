import { useState, useEffect } from "react";

import DataTable from 'react-data-table-component';

import "../Admin.css";

const Admin = () => {

    const [data, setData] = useState([]);

    const columns = [
        {
            name: 'Studentnumber',
            selector: row => row.student_number,
        },
        {
            name: 'Name',
            selector: row => row.name,
        },
        {
            name: 'Enabled',
            selector: row => row.enabled,
        },
        {
            name: '18+',
            selector: row => row.legal_age,
        },
        {
            name: 'Admin',
            selector: row => row.admin,
        }
    ];

    // Function that gets the data from the backend and fills the table
    useEffect(() => {
        async function get_data() {
            try {
                // fetch data from backend
                let result = await fetch("http://localhost:3000/api/get_users");
                let obj = await result.json();

                // parse data, to fit table
                const new_data = obj.map(user => ({
                    student_number: user.student_number,
                    name: user.first_name + " " + user.last_name,
                    enabled: user.enabled,
                    legal_age: user.legal_age,
                    admin: user.admin,
                }));

                setData(new_data);
                
            } catch (err) {
                console.error("error fetching user data " + err);
                setData([]);
            }
        }

        get_data();
    }, [])


    return (
        <div class="table">
            <DataTable columns={columns} data={data} selectableRows/>
        </div>
    )
}

export default Admin;