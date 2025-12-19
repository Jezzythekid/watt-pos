import { useEffect } from "react";
import { purchases_collumns, users_collumns } from "./TableColumns.js"

const Navbar = ({setData, setColumns}) => {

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
            setColumns(users_collumns);
            
        } catch (err) {
            console.error("error fetching user data " + err);
            setData([]);
            setColumns(users_collumns);
        }
    }
    
    async function get_purchases() {
        try {
            // fetch data from backend
            let result = await fetch("http://localhost:3000/api/get_purchases");
            let obj = await result.json();

            // parse data, to fit table
            const new_data = obj.map(pur => ({
                purchase_id: pur.purchase_id,
                timestamp: pur.timestamp,
                product_name: pur.product_name,
                amount: pur.amount,
                price: pur.price,
                subtotal_price: pur.subtotal_price,
                total_price: pur.total_price
            }));

            setData(new_data);
            setColumns(purchases_collumns);
            
        } catch (err) {
            console.error("error fetching user data " + err);
            setData([]);
            setColumns(purchases_collumns);
        }
    }

    useEffect(() => {
        get_users();
    }, [])
    
    return (
        <div>
            <button onClick={get_users}>Users</button>
            <button onClick={get_purchases}>Purchases</button>
            <button>Product</button>
            <button>etc</button>
        </div>
    )
}

export default Navbar;