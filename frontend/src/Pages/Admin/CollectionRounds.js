import { useState } from "react";
import { CSVLink } from "react-csv"

import { overview_columns } from "../../Admin/AdminTableColumns";

import AdminTable from "../../Admin/AdminTable";

/*
 * CollectionRounds Component lets the admin generate overviews
 * the overview shows per user their total spending
 * it does this by fetching the get_total_overview API
 * 
 * in the future the admin will be able to generate collection rounds, so that the
 * overviews can be split up into different periods
 * 
 * TODO: create collection rounds / periods
 * TODO: add more detail to the overview (name of student)
 * TODO: add function to export overview (e.g. to .csv)
 */
const CollectionRounds = () => {
    const [data, setData] = useState([]);

    async function get_overview() {
        try {
          let result = await fetch("http://localhost:3000/api/get_total_overview");
          let data = await result.json();
          setData(data);
        } catch (error) {
          console.error("Error fetching products:", error);
          setData([]);
        }
    }
    
    return (
        <div class="table">
            <AdminTable data={data} columns={overview_columns} />
            <button class="table-btn" onClick={() => {get_overview()}}>Generate Overview</button>
            <CSVLink data={data}>
              <button class="table-btn">Download overview</button>
            </CSVLink>
        </div>
    )
}

export default CollectionRounds;