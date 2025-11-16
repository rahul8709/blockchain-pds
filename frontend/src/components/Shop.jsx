import React, { useState } from "react";
import axios from "axios";

export default function Shop() {
  const [beneficiary, setBeneficiary] = useState("");
  const [quantity, setQuantity] = useState("");
  const [item, setItem] = useState("");
  const [shopPK, setShopPK] = useState("");

  async function distribute() {
    try {
      const res = await axios.post("http://localhost:4000/shop/distribute", {
        beneficiary,
        quantity: Number(quantity),
        item,
        shopPrivateKey: shopPK,
      });

      alert("Distributed! Tx: " + res.data.txHash);
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  }

  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Fair Price Shop</h2>

      <label className="text-sm">Beneficiary Address</label>
      <input
        className="input mb-3"
        value={beneficiary}
        onChange={(e) => setBeneficiary(e.target.value)}
      />

      <label className="text-sm">Quantity</label>
      <input
        className="input mb-3"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <label className="text-sm">Item</label>
      <input
        className="input mb-3"
        value={item}
        onChange={(e) => setItem(e.target.value)}
      />

      <label className="text-sm">Shop Private Key</label>
      <input
        className="input mb-3"
        value={shopPK}
        onChange={(e) => setShopPK(e.target.value)}
      />

      <button className="btn" onClick={distribute}>
        Distribute
      </button>
    </>
  );
}

