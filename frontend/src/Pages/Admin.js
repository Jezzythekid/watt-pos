import DataTable from 'react-data-table-component';

import "../Admin.css";

const Admin = () => {

    const columns = [
        {
            name: 'Studentnumber',
            selector: row => row.studentnumber,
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
    
    const data = [
        {
            id: 1,
            studentnumber: 123456,
            name: "Test tester",
            enabled: 1,
            legal_age: 0,
            admin: 0
        },
        {
            id: 2,
            studentnumber: 542268,
            name: "Jesse de Graven",
            enabled: 1,
            legal_age: 1,
            admin: 1
        }
    ];


    return (
        <div class="table">
            <DataTable columns={columns} data={data}/>
        </div>
    )
}

export default Admin;