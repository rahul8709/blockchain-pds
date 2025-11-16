import React from "react";
import Admin from "./components/Admin";
import Shop from "./components/Shop";
import Beneficiary from "./components/Beneficiary";

export default function App() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <header className="max-w-6xl mx-auto mb-8 text-center">
        <h1 className="text-3xl font-semibold">PDS — Blockchain Demo</h1>
        <p className="text-slate-600 mt-2">
          Transparent Public Distribution System
        </p>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <Admin />
        </div>
        <div className="card">
          <Shop />
        </div>
        <div className="card">
          <Beneficiary />
        </div>
      </main>
    </div>
  );
}
