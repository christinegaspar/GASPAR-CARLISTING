// src/components/Navbar.jsx
export default function Navbar({ onMenu }) {
  return (
    <header className="w-full bg-transparent absolute top-0 left-0 z-30">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={onMenu}
          className="bg-blue-600 text-white px-4 py-2 rounded-md shadow hover:bg-blue-700"
        >
          ☰ Menu
        </button>

        <div className="text-center text-white pointer-events-none">
          <h1 className="font-extrabold text-lg md:text-xl drop-shadow">Car Company</h1>
        </div>

        <div className="w-24" /> {/* placeholder for symmetry */}
      </div>
    </header>
  );
}
