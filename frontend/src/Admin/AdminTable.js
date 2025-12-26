import DataTable from 'react-data-table-component';

const AdminTable = ({columns, data, onRowSelect}) => {
    // default DataTable component for rendering admin data
    return (
        <DataTable 
            columns={columns} 
            data={data}
            selectableRows
            onRowSelect={onRowSelect}
        />
    );
};

export default AdminTable;
