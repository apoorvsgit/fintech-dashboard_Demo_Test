import { useTheme } from "../context/ThemeContext";
import Navbar from "../components/Navbar";
import { transactions } from "../data/data";

export default function Transactions() {
  const { darkMode } = useTheme();

  const bg = darkMode ? "bg-[#0b1220] text-white" : "bg-gray-100 text-black";
  const card = darkMode ? "bg-[#111827]" : "bg-white";
  const hover = darkMode ? "hover:bg-[#1f2937]" : "hover:bg-gray-200";

  return (
    <div className={`${bg} min-h-screen p-6`}>

      <Navbar />

      <h1 className="text-2xl font-bold mb-6">Transactions</h1>

      <div className={`${card} rounded-xl overflow-hidden`}>

        <div className="grid grid-cols-4 px-4 py-3 text-gray-400 text-sm border-b">
          <span>Date</span>
          <span>Amount</span>
          <span>Category</span>
          <span>Type</span>
        </div>

        {transactions.map((t) => (
          <div
            key={t.id}
            className={`grid grid-cols-4 px-4 py-3 border-b items-center ${hover} transition`}
          >
            <span>{t.date}</span>

            <span className={`font-semibold ${
              t.type === "income" ? "text-green-400" : "text-red-400"
            }`}>
              {t.type === "income" ? "+" : "-"}₹{t.amount}
            </span>

            <span className="bg-gray-700 px-2 py-1 rounded w-fit text-sm">
              {t.category}
            </span>

            <span>
              <span className={`px-2 py-1 rounded-full text-xs ${
                t.type === "income"
                  ? "bg-green-500/20 text-green-400"
                  : "bg-red-500/20 text-red-400"
              }`}>
                {t.type}
              </span>
            </span>
          </div>
        ))}

      </div>

      {transactions.length === 0 && (
        <div className="text-center mt-6">
          No transactions found
        </div>
      )}
    </div>
  );
}