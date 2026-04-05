import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <div className="flex justify-between items-center mb-6">

      <input
        placeholder="Search..."
        className="p-2 rounded bg-gray-200 text-black"
      />

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="px-4 py-1 rounded-full bg-gray-700 text-white transition duration-300"
      >
        {darkMode ? "Light" : "Dark"}
      </button>

    </div>
  );
}