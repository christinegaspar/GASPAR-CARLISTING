// src/components/Sidebar.jsx
export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={onClose}
      />

      <aside
        className={`fixed left-0 top-0 h-full w-72 bg-gray-900 text-white p-6 transform transition-transform z-50
          ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Menu</h3>
          <button onClick={onClose} className="text-gray-300 hover:text-white">✕</button>
        </div>

        <nav className="space-y-3">
          <button className="block w-full text-left py-2 rounded hover:bg-gray-800">Home</button>
          <button className="block w-full text-left py-2 rounded hover:bg-gray-800">Cars</button>
          <button className="block w-full text-left py-2 rounded hover:bg-gray-800">Orders</button>
          <button className="block w-full text-left py-2 rounded hover:bg-gray-800">Contact</button>
        </nav>
      </aside>
    </>
  );
}
