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
                total_price: pur.total_price,
                products: pur.products.map(prod => ({
                    product_name: prod.product_name,
                    amount: prod.amount,
                    price: prod.price,
                    subtotal_price: prod.subtotal_price,
                    }))
                })
            );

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

    const ExpandedRow = ({data}) => {
        let productList = data.products.map(product =>
            <tr key={product.product_name}>
                <td>{product.amount}</td>
                <td>{product.product_name}</td>
                <td>€{product.price}</td>
                <td>€{product.subtotal_price}</td>
            </tr>
        )

        return (
            <table class="expanded-content">
                <thead>
                <tr>
                    <th>Amount</th>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Subtotal</th>
                </tr>
                </thead>
                <tbody>
                    {productList}
                </tbody>
            </table>
        )
    }

    return (
        <div class="table">
        <AdminTable 
            data={data} 
            columns={purchases_collumns} 
            enableExpandableRows={true}
            expandableRowsComponent={ExpandedRow}/>
        </div>
    )
}

export default Purchases;