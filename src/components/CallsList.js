import React, { useEffect, useState } from "react";
import { getCalls } from "../api/calls";

export default function CallsList() {
  const [calls, setCalls] = useState([]);

  useEffect(() => {
    fetchCalls();
  }, []);

  const fetchCalls = async () => {
    const data = await getCalls();
    setCalls(data);
  };

  return (
    <div className="bg-white p-6 rounded shadow-md max-w-4xl">
      <h2 className="text-xl font-bold mb-4">Recent Calls</h2>
      {calls.length === 0 ? (
        <p>No calls yet</p>
      ) : (
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="border-b p-2">Driver Name</th>
              <th className="border-b p-2">Phone</th>
              <th className="border-b p-2">Load</th>
              <th className="border-b p-2">Outcome</th>
              <th className="border-b p-2">Created At</th>
            </tr>
          </thead>
          <tbody>
            {calls.map((call) => (
              <tr key={call.id} className="hover:bg-gray-100">
                <td className="border-b p-2">{call.driver_name}</td>
                <td className="border-b p-2">{call.driver_phone}</td>
                <td className="border-b p-2">{call.load_number}</td>
                <td className="border-b p-2">{call.outcome || "-"}</td>
                <td className="border-b p-2">{new Date(call.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
