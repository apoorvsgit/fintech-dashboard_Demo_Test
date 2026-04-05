import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-[#0b1220] text-white min-h-screen p-5">

      <h1 className="text-xl font-semibold mb-6">
        FinTrack
      </h1>

      <div className="space-y-3">

        <Link
          to="/"
          className="block px-3 py-2 rounded hover:bg-[#1f2937]"
        >
          Overview
        </Link>

        <Link
          to="/transactions"
          className="block px-3 py-2 rounded hover:bg-[#1f2937]"
        >
          Transactions
        </Link>

        <Link
          to="/insights"
          className="block px-3 py-2 rounded hover:bg-[#1f2937]"
        >
          Insights
        </Link>

      </div>
    </div>
  );
}