import { useEffect, useState } from "react";
import { users_collumns } from "../../Admin/AdminTableColumns"

import AdminTable from "../../Admin/AdminTable";

// Component that gets the user data from the backend and displays it in a table
const Users = () => {

    const [data, setData] = useState([]);
    const [bufRow, setBufRow] = useState(null);

    // Function that gets the data from the backend and fills the table
    async function get_users() {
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

    // get users from backend
    useEffect(() => {
        get_users();
    }, [])

    // set bufRow to the selected row (if selectedRows is not null).
    const rowSelectHandler = ({selectedRows}) => {
        setBufRow(selectedRows[0] ?? null);
    };

    /*
     * Function below creates the editable table, to modify the selected row.
     * this is done by mapping the users_collumns object, that is also being used by the datatable
     * in the future a datatypes can be added to add checkboxes on boolean values
     */
    const EditTable = users_collumns.map(col => {
        if (bufRow != null) {
            return (
                <li key={col.key}>
                    <p>{col.name}</p>
                    <input 
                        value={bufRow[col.key]}
                        onChange={e => setBufRow({ ...bufRow, [col.key]: e.target.value})}
                    />
                </li>
            )
        }
    })

    /*
     * This component returns the AdminTable and an editable table to modify the selected row
     * the "bufRow &&" part makes sure that the editable table is only visible when bufRow is not null.
     */
    return (
        <div class="table">
            <AdminTable data={data} columns={users_collumns} onRowSelect={rowSelectHandler}/>
            { bufRow && 
                <div class="edit"> 
                    <h2>Edit row:</h2>
                    <ul>{EditTable}</ul>
                </div>
            }
        </div>
    )
}

export default Users;