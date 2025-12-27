/*
 * AdminTableEdit Component generates a editable form that lets the user edit
 * the row selected stored in bufRow
 */

const AdminTableEdit = ({columns, bufRow, setBufRow, submit}) => {
    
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

    /*
     * This component returns the editable table to modify the selected row
     * the "bufRow &&" part makes sure that the editable table is only visible when bufRow is not null.
     */
    return (
        <>
        { bufRow && 
        <div class="edit"> 
            <h2>Edit:</h2>
            <ul>{EditTable}</ul>
            <button onClick={submit}>Confirm</button>
        </div>
        }
        </>
    )
}

export default AdminTableEdit;