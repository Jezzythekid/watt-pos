import DataTable from 'react-data-table-component';

const AdminTable = ({columns, data, onRowSelect}) => {
    // default DataTable component for rendering admin data
    return (
        <div class="datatable">
            <DataTable 
                columns={columns} 
                data={data}
                pagination
                selectableRows
                selectableRowsSingle
                selectableRowsHighlight
                onSelectedRowsChange={onRowSelect}
            />
        </div>
    );
};

export default AdminTable;
