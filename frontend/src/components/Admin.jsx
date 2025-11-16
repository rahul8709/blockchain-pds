import React, { useState } from "react";
import axios from "axios";

export default function Admin() {

  // beneficiary states
  const [bAddress, setBAddress] = useState("");
  const [entitlement, setEntitlement] = useState("");

  // shop states
  const [shopAddress, setShopAddress] = useState("");
  const [shopName, setShopName] = useState("");

  // register beneficiary
  async function registerBeneficiary() {
    try {
      await axios.post("http://localhost:4000/admin/registerBeneficiary", {
        address: bAddress,
        entitlement: Number(entitlement),
      });

      alert("Beneficiary Registered!");
    } catch (e) {
      alert(e.response?.data?.error || e.message);
    }
  }

  // register shop
  async function registerShop() {
    try {
      await axios.post("http://localhost:4000/admin/registerShop", {
        address: shopAddress,
        name: shopName,
      });

      alert("Shop Registered!");
    } catch (e) {
      alert(e.response?.data?.error || e.message);
    }
  }

  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Admin — Register Beneficiary</h2>

      <label>Beneficiary Address</label>
      <input
        className="input mb-3"
        value={bAddress}
        onChange={(e) => setBAddress(e.target.value)}
      />

      <label>Entitlement (kg)</label>
      <input
        className="input mb-3"
        value={entitlement}
        onChange={(e) => setEntitlement(e.target.value)}
      />

      <button className="btn mb-6" onClick={registerBeneficiary}>
        Register Beneficiary
      </button>

      <hr className="my-6" />

      <h2 className="text-xl font-semibold mb-4">Admin — Register Shop</h2>

      <label>Shop Address</label>
      <input
        className="input mb-3"
        value={shopAddress}
        onChange={(e) => setShopAddress(e.target.value)}
      />

      <label>Shop Name</label>
      <input
        className="input mb-3"
        value={shopName}
        onChange={(e) => setShopName(e.target.value)}
      />

      <button className="btn" onClick={registerShop}>
        Register Shop
      </button>
    </>
  );
}


