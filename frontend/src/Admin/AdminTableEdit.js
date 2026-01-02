/*
 * AdminTableEdit Component generates a editable form that lets the user edit
 * the row selected stored in bufRow
 */

const AdminTableEdit = ({columns, bufRow, setBufRow, onEdit_row, onRemove_row}) => {
    
    /*
     * Function below creates the editable table, to modify the selected row.
     * this is done by mapping the users_collumns object, that is also being used by the datatable
     * in the future a datatypes can be added to add checkboxes on boolean values
     */
    const EditTable = columns.map(col => {
        if (bufRow == null) return (<></>)

        return (
        <li key={col.key}>
            <p>{col.name}</p>
            <input 
                value={bufRow[col.key]}
                onChange={e => setBufRow({ ...bufRow, [col.key]: e.target.value})}
            />
        </li>
        )
    })

    const RemoveRow = () => {
        if (onRemove_row == null) return (<></>);
        return (<button onClick={onRemove_row}>Remove row</button>);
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
            <RemoveRow />
            <button onClick={onEdit_row}>Modify row</button>
        </div>
        }
        </>
    )
}

export default AdminTableEdit;