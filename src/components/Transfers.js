import axios from "axios";
import { useState } from "react";

function Transfers() {
  const [assetId, setAssetId] = useState("");
  const [fromBase, setFromBase] = useState("");
  const [toBase, setToBase] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/transfers",
        {
          asset_id: assetId,
          from_base: fromBase,
          to_base: toBase,
          quantity: quantity,
        },
        {
          headers: {
            role: "logistics", 
          },
        }
      );

      alert("Transfer done");
    } catch (err) {
      console.error(err);
      alert("Error");
    }
  };

  return (
    <div className="section">
      <h2>Transfers</h2>

      <input placeholder="Asset ID" onChange={(e) => setAssetId(e.target.value)} />
      <input placeholder="From Base" onChange={(e) => setFromBase(e.target.value)} />
      <input placeholder="To Base" onChange={(e) => setToBase(e.target.value)} />
      <input placeholder="Quantity" onChange={(e) => setQuantity(e.target.value)} />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default Transfers;