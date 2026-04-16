import axios from "axios";
import { useState, useEffect } from "react";

function Purchases() {
  const [assetId, setAssetId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [base, setBase] = useState("");
  const [purchases, setPurchases] = useState([]);

  
  const fetchPurchases = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/purchases");
      setPurchases(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  
  useEffect(() => {
    fetchPurchases();
  }, []);

  const handleSubmit = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/purchases",
        {
          asset_id: assetId,
          quantity: quantity,
          base: base,
        },
        {
          headers: {
            role: "admin",
          },
        }
      );

      alert("Purchase added");

      fetchPurchases();

    } catch (err) {
      console.error(err);
      alert("Error occurred");
    }
  };

  return (
    <div>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Asset</th>
            <th>Quantity</th>
            <th>Base</th>
          </tr>
        </thead>
        <tbody>
          {purchases.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.asset_id}</td>
              <td>{item.quantity}</td>
              <td>{item.base}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 className="mt-5 section">purchases</h2>
      <input placeholder="Asset ID" onChange={(e) => setAssetId(e.target.value)} />
      <input placeholder="Quantity" onChange={(e) => setQuantity(e.target.value)} />
      <input placeholder="Base" onChange={(e) => setBase(e.target.value)} />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default Purchases;