import { useTheme } from "../context/ThemeContext";
import { transactions } from "../data/data";
import Navbar from "../components/Navbar";

export default function Insights() {
  const { darkMode } = useTheme();

  const bg = darkMode ? "bg-[#0b1220] text-white" : "bg-gray-100 text-black";
  const card = darkMode ? "bg-[#111827]" : "bg-white";
  const inner = darkMode ? "bg-[#0b1220]" : "bg-gray-200";

  const income = transactions.filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expenses = transactions.filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expenses;

  const highestExpense = transactions
    .filter(t => t.type === "expense")
    .sort((a, b) => b.amount - a.amount)[0];

  const totalTransactions = transactions.length;

  const expenseRatio =
    income > 0 ? ((expenses / income) * 100).toFixed(1) : 0;

  return (
    <div className={`${bg} min-h-screen p-6`}>

      <Navbar />

      <h1 className="text-2xl font-bold mb-6">Insights</h1>

      {/* Main Card */}
      <div className={`${card} p-6 rounded-xl border`}>
        <div className="space-y-4">

          <div className="flex justify-between border-b pb-2">
            <span>Highest Expense</span>
            <span className="text-red-400 font-semibold">
              ₹{highestExpense?.amount}
            </span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span>Total Transactions</span>
            <span className="text-blue-400 font-semibold">
              {totalTransactions}
            </span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span>Expense Ratio</span>
            <span className="text-yellow-400 font-semibold">
              {expenseRatio}%
            </span>
          </div>

          <div className="flex justify-between">
            <span>Net Savings</span>
            <span className="text-green-400 font-semibold">
              ₹{balance}
            </span>
          </div>

        </div>
      </div>

      {/* Extra Section */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">

        {/* Summary */}
        <div className={`${card} p-6 rounded-xl`}>
          <h2 className="mb-4">Financial Summary</h2>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Income</span>
              <span className="text-green-400">₹{income}</span>
            </div>

            <div className="flex justify-between">
              <span>Expense</span>
              <span className="text-red-400">₹{expenses}</span>
            </div>
          </div>

          <div className={`mt-4 w-full ${inner} h-3 rounded`}>
            <div
              className="bg-red-500 h-3 rounded"
              style={{ width: `${expenseRatio}%` }}
            ></div>
          </div>
        </div>

        {/* Suggestions */}
        <div className={`${card} p-6 rounded-xl`}>
          <h2 className="mb-4">Suggestions</h2>

          <ul className="space-y-2 text-sm">
            <li>Reduce unnecessary expenses</li>
            <li>Maintain at least 20% savings</li>
            <li>Track expenses weekly</li>
            <li>Avoid overspending</li>
          </ul>
        </div>

      </div>
    </div>
  );
}