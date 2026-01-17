import { useState, useEffect } from "react";
import axios from 'axios';

import { periods_columns } from "../../Admin/AdminTableColumns";

import AdminTable from "../../Admin/AdminTable";

const Periods = () => {
    const [data, setData] = useState([]);

    
    async function get_periods() {
        try {
          let result = await fetch("http://localhost:3000/api/get_periods");
          let data = await result.json();
          setData(data);
        } catch (error) {
          console.error("Error fetching periods:", error);
          setData([]);
        }
    }
    
    useEffect(() => {
      get_periods();
    }, [])

    async function startNewPeriod() {
      try {
          let result = await axios.post("http://localhost:3000/api/start_new_period", data);
          if (result.data == "success") {
              get_periods();
          }
          else throw "error starting new period";
      } catch (err) {
          console.log("error starting new period " + err);
          alert("error starting new period");
      }
    }

    // TODO add function to generate overvieuw based on the expanded period 
    const ExpandedComponent = () => {
      return (
        <div class="expanded-content">
          <button onClick={() => alert("work in progress")}>Generate Users Overview</button><br/><br/>
          <button onClick={() => alert("work in progress")}>Generate Purchases Overview</button><br/><br/>
          <button onClick={() => alert("work in progress")}>Generate Products Overview</button><br/><br/>
        </div>
      )
    }
    
    return (
        <div class="table">
            <div class="table-row"> 
              <AdminTable 
                data={data} 
                columns={periods_columns} 
                enableExpandableRows={true}
                expandableRowsComponent={ExpandedComponent}/> 
            </div>
            <button onClick={startNewPeriod}>Start new period</button>
        </div>
    )
}

export default Periods;