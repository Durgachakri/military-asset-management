import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [purchases, setPurchases] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/purchases")
      .then(res => setPurchases(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="section">
      <h2>Dashboard</h2>
    </div>
  );
}

export default Dashboard;