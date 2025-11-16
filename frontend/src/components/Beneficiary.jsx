import React, { useState } from "react";
import axios from "axios";

export default function Beneficiary() {
  const [index, setIndex] = useState("");
  const [result, setResult] = useState(null);
  const [count, setCount] = useState(null);

  // Load total count
  async function loadCount() {
    try {
      const res = await axios.get("http://localhost:4000/public/distributions/count");
      setCount(res.data.count);
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  }

  // Fetch distribution record
  async function fetchDist() {
    try {
      const res = await axios.get(`http://localhost:4000/public/distribution/${index}`);
      setResult(res.data);
    } catch (err) {
      alert("Not found");
    }
  }

  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Beneficiary Portal</h2>

      <button className="btn mb-4" onClick={loadCount}>
        Load Distribution Count
      </button>

      {count !== null && <p>Total Distributions: {count}</p>}

      <label className="text-sm mt-4">Distribution Index</label>
      <input
        className="input mb-3"
        value={index}
        onChange={(e) => setIndex(e.target.value)}
      />

      <button className="btn mb-4" onClick={fetchDist}>
        Fetch
      </button>

      {result && (
        <div className="mt-4">
          <p><b>ID:</b> {result.id}</p>
          <p><b>Shop:</b> {result.shop}</p>
          <p><b>Beneficiary:</b> {result.beneficiary}</p>
          <p><b>Item:</b> {result.item}</p>
          <p><b>Qty:</b> {result.quantity}</p>
          <p><b>Time:</b> {result.timestamp}</p>
        </div>
      )}
    </>
  );
}

