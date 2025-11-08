// src/components/BottomNav.jsx
export default function BottomNav() {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[92%] max-w-3xl z-50 pointer-events-none">
      <div className="frosted rounded-2xl p-3 flex justify-around items-center shadow-xl border pointer-events-auto bg-white/80 backdrop-blur-lg">
        <div className="flex flex-col items-center text-sm">
          <span className="text-xl">🏠</span>
          <span className="mt-1">Home</span>
        </div>
        <div className="flex flex-col items-center text-sm">
          <span className="text-xl">🚗</span>
          <span className="mt-1">Cars</span>
        </div>
        <div className="flex flex-col items-center text-sm">
          <span className="text-xl">🧾</span>
          <span className="mt-1">Orders</span>
        </div>
        <div className="flex flex-col items-center text-sm">
          <span className="text-xl text-purple-600">🚀</span>
          <span className="mt-1 text-purple-600">Start</span>
        </div>
      </div>
    </div>
  );
}
