export default function Modal({ show, onClose }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999]">
      <div className="bg-white p-6 rounded-lg w-80 shadow-xl">
        <h2 className="text-lg font-bold mb-2">Hello!</h2>
        <p className="text-sm text-gray-600 mb-4">
          This is a modal example.
        </p>
        <button
          onClick={onClose}
          className="bg-blue-600 text-white w-full py-2 rounded-md"
        >
          Close
        </button>
      </div>
    </div>
  );
}
