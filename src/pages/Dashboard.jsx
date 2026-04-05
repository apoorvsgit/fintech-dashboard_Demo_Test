import { useTheme } from "../context/ThemeContext";
import { transactions } from "../data/data";
import Navbar from "../components/Navbar";

import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  BarChart,
  Bar
} from "recharts";

export default function Dashboard() {
  const { darkMode, setDarkMode } = useTheme();

  const [role, setRole] = useState("viewer");
  const [showModal, setShowModal] = useState(false);

  const income = transactions.filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expenses = transactions.filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expenses;

  const highestExpense = transactions
    .filter(t => t.type === "expense")
    .sort((a, b) => b.amount - a.amount)[0];

  const totalTransactions = transactions.length;

  const chartData = [
    { name: "Income", value: income },
    { name: "Expenses", value: expenses }
  ];

  const lineData = transactions.map((t, i) => ({
    name: `T${i + 1}`,
    amount: t.amount
  }));

  const barData = [
    { name: "Income", amount: income },
    { name: "Expense", amount: expenses }
  ];

  const bg = darkMode ? "bg-[#0b1220] text-white" : "bg-gray-100 text-black";
  const card = darkMode ? "bg-[#111827]" : "bg-white";
  const innerCard = darkMode ? "bg-[#0b1220]" : "bg-gray-100";

  return (
    <div className={`${bg} p-6 min-h-screen transition-all duration-300`}>

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold tracking-tight">
          FinTrack Dashboard
        </h1>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-1 rounded-full text-sm bg-gray-700 text-white hover:bg-gray-600 transition"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Role */}
      <select
        className={`mb-6 p-2 rounded ${innerCard}`}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      {/* Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className={`${card} p-4 rounded-xl`}>
          <p className="text-gray-400">Net Balance</p>
          <h2 className="text-xl font-bold text-blue-400">₹{balance}</h2>
        </div>

        <div className={`${card} p-4 rounded-xl`}>
          <p className="text-gray-400">Income</p>
          <h2 className="text-green-400 text-xl">₹{income}</h2>
        </div>

        <div className={`${card} p-4 rounded-xl`}>
          <p className="text-gray-400">Expense</p>
          <h2 className="text-red-400 text-xl">₹{expenses}</h2>
        </div>

        <div className={`${card} p-4 rounded-xl`}>
          <p className="text-gray-400">Transactions</p>
          <h2 className="text-yellow-400 text-xl">{totalTransactions}</h2>
        </div>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">

        <div className={`${card} p-4 rounded-xl h-[250px]`}>
          <h2 className="text-sm text-gray-400 uppercase mb-2">Breakdown</h2>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={chartData} dataKey="value">
                <Cell fill="#22c55e" />
                <Cell fill="#ef4444" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className={`${card} p-4 rounded-xl h-[250px]`}>
          <h2 className="text-sm text-gray-400 uppercase mb-2">Trend</h2>
          <ResponsiveContainer>
            <LineChart data={lineData}>
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Line dataKey="amount" stroke="#3b82f6" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className={`${card} p-4 rounded-xl h-[250px]`}>
          <h2 className="text-sm text-gray-400 uppercase mb-2">Comparison</h2>
          <ResponsiveContainer>
            <BarChart data={barData}>
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Bar dataKey="amount" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insights */}
      <div className={`${card} p-6 rounded-xl mt-6 border border-gray-700`}>
        <h2 className="text-lg font-semibold mb-4">Insights</h2>

        <div className="grid md:grid-cols-4 gap-4 text-sm">

          <div className={`${innerCard} p-4 rounded`}>
            <p className="text-gray-400">Highest Expense</p>
            <p className="text-red-400 font-semibold">
              ₹{highestExpense?.amount} ({highestExpense?.category})
            </p>
          </div>

          <div className={`${innerCard} p-4 rounded`}>
            <p className="text-gray-400">Transactions</p>
            <p className="text-blue-400 font-semibold">{totalTransactions}</p>
          </div>

          <div className={`${innerCard} p-4 rounded`}>
            <p className="text-gray-400">Expense Ratio</p>
            <p className="text-yellow-400 font-semibold">
              {income > 0 ? ((expenses / income) * 100).toFixed(1) : 0}%
            </p>
          </div>

          <div className={`${innerCard} p-4 rounded`}>
            <p className="text-gray-400">Net Savings</p>
            <p className="text-green-400 font-semibold">₹{balance}</p>
          </div>

        </div>
      </div>

      {/* Recent Transactions */}
      <div className={`${card} p-6 rounded-xl mt-6 border border-gray-700`}>
        <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>

        {transactions.slice(0, 5).map((t) => (
          <div
            key={t.id}
            className="flex justify-between items-center py-2 border-b border-gray-700"
          >
            <div>
              <p className="text-sm">{t.category}</p>
              <p className="text-xs text-gray-400">{t.date}</p>
            </div>

            <div className={`font-semibold ${t.type === "income" ? "text-green-400" : "text-red-400"}`}>
              {t.type === "income" ? "+" : "-"}₹{t.amount}
            </div>
          </div>
        ))}
      </div>

      {/* Admin */}
      {role === "admin" && (
        <button
          onClick={() => setShowModal(true)}
          className="mt-4 bg-blue-600 px-4 py-2 rounded"
        >
          Add Transaction
        </button>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center">
          <div className={`${card} p-6 rounded-xl w-80`}>
            <h2 className="mb-4 font-bold">Add Transaction</h2>

            <input className={`w-full mb-2 p-2 ${innerCard} rounded`} placeholder="Amount" />
            <input className={`w-full mb-2 p-2 ${innerCard} rounded`} placeholder="Category" />

            <button
              onClick={() => setShowModal(false)}
              className="bg-blue-600 px-4 py-2 rounded mt-2"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}