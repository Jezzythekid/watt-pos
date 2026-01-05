import { useEffect, useState } from "react";
import { purchases_collumns } from "../../Admin/AdminTableColumns"

// Component that gets the purchase data from the backend and displays it in a table
import AdminTable from "../../Admin/AdminTable";

const Purchases = () => {

    const [data, setData] = useState([]);

    // Function that gets the data from the backend and fills the table
    async function get_purchases() {
        try {
            // fetch data from backend
            let result = await fetch("http://localhost:3000/api/get_purchases");
            let obj = await result.json();

            // parse data, to fit table
            const new_data = obj.map(pur => ({
                purchase_id: pur.purchase_id,
                student_id: pur.user_id,
                timestamp: pur.timestamp,
                product_name: pur.product_name,
                amount: pur.amount,
                price: pur.price,
                subtotal_price: pur.subtotal_price,
                total_price: pur.total_price
            }));

            setData(new_data);
            
        } catch (err) {
            console.error("error fetching user data " + err);
            setData([]);
        }
    }

    // get users from backend
    useEffect(() => {
        get_purchases();
    }, [])

    return (
        <div class="table">
        <AdminTable data={data} columns={purchases_collumns} />
        </div>
    )
}

export default Purchases;