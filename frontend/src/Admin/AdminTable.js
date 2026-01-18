import DataTable from 'react-data-table-component';

const AdminTable = ({columns, data, onRowSelect, enableExpandableRows, expandableRowsComponent}) => {
    /* 
     * default DataTable component for rendering admin data
     * and showing expandable rows if enabled
     */

    return (
        <div class="datatable">
            {/* <CustomDataTable /> */}
            <DataTable 
                columns={columns} 
                data={data}
                pagination
                selectableRows
                selectableRowsSingle
                selectableRowsHighlight
                onSelectedRowsChange={onRowSelect}
                expandableRows={enableExpandableRows}
                expandOnRowClicked
                expandableRowsComponent={expandableRowsComponent}
            />
        </div>
    );
};

export default AdminTable;
