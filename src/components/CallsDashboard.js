import CallForm from "./CallForm";
import CallsList from "./CallsList";

export default function CallsDashboard({ token }) {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Logistics Voice Agent</h1>

      {/* Call creation form */}
      <div className="mb-8">
        <CallForm token={token} />
      </div>

      <hr className="my-6" />

      {/* List of previous calls */}
      <CallsList token={token} />
    </div>
  );
}
