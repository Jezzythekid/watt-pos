import { useEffect, useState } from "react";
import axios from 'axios';

import { users_collumns } from "../../Admin/AdminTableColumns"
import AdminTableEdit from "../../Admin/AdminTableEdit";
import AdminTable from "../../Admin/AdminTable";

// Component that gets the user data from the backend and displays it in a table
const Users = () => {

    const [data, setData] = useState([]);
    const [bufRow, setBufRow] = useState(null);
    const [editState, setEditState] = useState("Edit");

    // Function that gets the data from the backend and fills the table
    async function get_users() {
        try {
            // fetch data from backend
            let result = await fetch("http://localhost:3000/api/get_users");
            let obj = await result.json();

            // parse data, to fit table
            const new_data = obj.map(user => ({
                student_number: user.student_number,
                first_name: user.first_name,
                last_name: user.last_name,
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
        setEditState("Edit");
    };

    /* 
     * handleEditUser updates the selected row in the Database using the backend API.
     * this is done by sending an POST request using axios.
     */
    async function handleEditUser() {
        let data = {
            student_number: bufRow.student_number,
            new_data: {
            first_name: bufRow.first_name,
            last_name: bufRow.last_name,
            legal_age: bufRow.legal_age,
            enabled: bufRow.enabled,
            admin: bufRow.admin
            }
        }

        try {
            let result = await axios.post('http://localhost:3000/api/modify_user', data);
            if (result.data == "success") { 
                get_users();
                setBufRow(null);
            }
            else alert('error modifying user');
        } catch (err) {
            console.error("error fetching user data " + err);
        }
    }

    /*
     * handleRemoveUser removes the user selected in bufRow.
     * this is done by sending a POST request using axios.
     */
    async function handleRemoveUser(student_number) {
        let data = {student_number: student_number};

        try {
            let result = await axios.post('http://localhost:3000/api/remove_user', data);
            if (result.data == "success") { 
                get_users();
                setBufRow(null);
            }
            else alert('error removing user');
        } catch (err) {
            console.error("error removing user " + err);
        }
    }

    /*
     * handleAddNewUser adds a new user to the database
     * this is done by sending a POST request using axios.
     * the password of the user will be the same as the student number
     * TODO: add change password function
     */
    async function handleAddNewUser() {

        // password will be the same as the username (student_number)
        let auth_data = {
            username: bufRow.student_number,
            password: bufRow.student_number
        };

        let user_data = {
            student_number: bufRow.student_number,
            new_data: {
            first_name: bufRow.first_name,
            last_name: bufRow.last_name,
            legal_age: bufRow.legal_age,
            enabled: bufRow.enabled,
            admin: bufRow.admin
            }
        }

        addUserToBackend(auth_data, user_data);
    }

    /*
     * Helper function for handleAddNewUser()
     */
    async function addUserToBackend(auth_data, user_data) {

        let result;

        try {
            // add new user with only username and password.
            result = await axios.post('http://localhost:3000/api/add_user', auth_data);

            // check if successfull
            if (result.data != "success") throw "API Error adding new user:\n" + result.data;

            // edit the new user with the rest of the info
            result = await axios.post('http://localhost:3000/api/modify_user', user_data);

            // check if successfull
            if (result.data != "success") throw "API Error modifying new user:\n" + result.data;

            // clear bufRow
            setBufRow(null);
            get_users();
        } catch (err) {
            console.error("Error adding user:\n" + err);
            alert("Error adding user:\n" + err);
            get_users();
        }
    }

    /*
     * handleChangeState changes the state to "Add"
     * it also sets the bufRow to a row of emtpy strings
     */
    async function handleChangeState() {
        let empty_row = {
            student_number:"",
            first_name:"",
            last_name:"",
            enabled:"",
            legal_age:"",
            admin:""
        };

        setBufRow(empty_row);
        setEditState("Add");
    }

    return (
        <div class="table">
            <div class="table-row">
                <AdminTable 
                    data={data} 
                    columns={users_collumns} 
                    onRowSelect={rowSelectHandler}/>

                <AdminTableEdit 
                    columns={users_collumns} 
                    bufRow={bufRow} 
                    setBufRow={setBufRow} 
                    state={editState}
                    onEdit_row={() => handleEditUser()}
                    onRemove_row={() => handleRemoveUser(bufRow?.student_number)}
                    onAddNew_row={() => handleAddNewUser()}/>
            </div>
            <button onClick={handleChangeState}>Add new User</button>
            <button >Upload Users .csv File</button>
        </div>
    )
}

export default Users;