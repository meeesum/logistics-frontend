import React, { useState } from "react";
import { createCall } from "../api/calls";

export default function CallForm() {
  const [driverName, setDriverName] = useState("");
  const [driverPhone, setDriverPhone] = useState("");
  const [loadNumber, setLoadNumber] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCall({ driver_name: driverName, driver_phone: driverPhone, load_number: loadNumber });
      setMessage("Call triggered successfully!");
      setDriverName("");
      setDriverPhone("");
      setLoadNumber("");
    } catch (err) {
      console.error(err);
      setMessage("Failed to trigger call");
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow-md max-w-md mb-6">
      <h2 className="text-xl font-bold mb-4">Trigger a Call</h2>
      {message && <p className="mb-4">{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Driver Name"
          value={driverName}
          onChange={(e) => setDriverName(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <input
          type="text"
          placeholder="Driver Phone"
          value={driverPhone}
          onChange={(e) => setDriverPhone(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <input
          type="text"
          placeholder="Load Number"
          value={loadNumber}
          onChange={(e) => setLoadNumber(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 transition"
        >
          Trigger Call
        </button>
      </form>
    </div>
  );
}
