import axios from "axios";
import { useState } from "react";

function Assignments() {
  const [assetId, setAssetId] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [quantity, setQuantity] = useState("");
  const [base, setBase] = useState("");

  const handleSubmit = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/assignments",
        {
          asset_id: assetId,
          assigned_to: assignedTo,
          quantity: quantity,
          base: base,
        },
        {
          headers: {
            role: "commander", 
          },
        }
      );

      alert("Assignment done");
    } catch (err) {
      console.error(err);
      alert("Error");
    }
  };

  return (
    <div className="section">
      <h2>Assignments</h2>

      <input placeholder="Asset ID" onChange={(e) => setAssetId(e.target.value)} />
      <input placeholder="Assigned To" onChange={(e) => setAssignedTo(e.target.value)} />
      <input placeholder="Quantity" onChange={(e) => setQuantity(e.target.value)} />
      <input placeholder="Base" onChange={(e) => setBase(e.target.value)} />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default Assignments;