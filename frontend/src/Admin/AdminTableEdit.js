/*
 * AdminTableEdit Component generates a editable form that lets the user edit
 * the row selected stored in bufRow
 */

const AdminTableEdit = ({columns, bufRow, setBufRow, onEdit_row, onRemove_row, onAddNew_row, state}) => {
    
    /*
     * Function below creates the editable table, to modify the selected row.
     * this is done by mapping the users_collumns object, that is also being used by the datatable
     * inputs in columns that are marked as readonly, will be disabled
     * in the future a datatypes can be added to add checkboxes on boolean values
     */
    const EditTable = columns.map(col => {
        if (bufRow == null) return (<></>)

        return (
        <li key={col.key}>
            <p>{col.name}</p>
            <input 
                disabled={col.read_only}
                value={bufRow[col.key]}
                onChange={e => setBufRow({ ...bufRow, [col.key]: e.target.value})}
            />
        </li>
        )
    })

    const EditRowButton = () => {
        if (onEdit_row == null) return (<></>);
        if (state != "Edit") return (<></>);

        return (<button onClick={onEdit_row}>Modify row</button>)
    }

    const RemoveRowButton = () => {
        if (onRemove_row == null) return (<></>);
        if (state != "Edit") return (<></>);

        return (<button onClick={onRemove_row}>Remove row</button>);
    }

    const AddNewRowButton = () => {
        if (onAddNew_row == null) return (<></>);
        if (state != "Add") return (<></>);

        return (<button onClick={onAddNew_row}>Add new row</button>)
    }

    /*
     * This component returns the editable table to modify the selected row
     * the "bufRow &&" part makes sure that the editable table is only visible when bufRow is not null.
     */
    return (
        <>
        { bufRow && 
        <div class="edit"> 
            <ul>{EditTable}</ul>
            <RemoveRowButton />
            <EditRowButton />
            <AddNewRowButton />
        </div>
        }
        </>
    )
}

export default AdminTableEdit;