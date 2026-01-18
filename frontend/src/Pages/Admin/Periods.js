import { useState, useEffect } from "react";
import axios from 'axios';
import { CSVLink } from "react-csv"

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
    const ExpandedComponent = ({data}) => {
		const [csvData, setCsvData] = useState(null);

		async function get_overview(period) {
			let processed_data;
			try {
				let result = await fetch("http://localhost:3000/api/get_total_overview?period_id=" + period);
				processed_data = await result.json();
				setCsvData(processed_data);
			} catch (error) {
				console.error("Error fetching products:", error);
				setCsvData(null);
			}
    	}

		// TODO: fix hiding download button when csvData == null
		return (
			<div class="expanded-content"><ul>
				<li>{!csvData && (<button onClick={() => get_overview(data.period_id)}>Generate Total Users Purchases Overview</button>)}
				{csvData && (<CSVLink data={csvData} filename={"total_users_purchases" + new Date(data.date_start).toLocaleDateString("nl-NL") + ".csv"}><button>Download Total Users Purchases Overview</button></CSVLink>)}</li>
				<li><button onClick={() => alert("work in progress")}>Generate Purchases Overview</button></li>
				<li><button onClick={() => alert("work in progress")}>Generate Products Overview</button></li>
			</ul></div>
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