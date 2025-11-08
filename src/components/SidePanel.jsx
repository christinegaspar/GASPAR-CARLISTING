export default function SidePanel({ show, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-[998] transition ${
        show ? "bg-black/40 visible" : "invisible"
      }`}
    >
      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white p-4 shadow-xl transition-transform ${
          show ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <h2 className="font-bold text-lg mb-4">Menu</h2>
        <ul className="space-y-3">
          <li>Profile</li>
          <li>Orders</li>
          <li>Settings</li>
        </ul>

        <button
          onClick={onClose}
          className="mt-6 bg-red-500 text-white w-full py-2 rounded-md"
        >
          Close
        </button>
      </div>
    </div>
  );
}
