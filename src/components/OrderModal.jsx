// src/components/OrderModal.jsx
import { useState } from "react";

export default function OrderModal({ car, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [addr, setAddr] = useState("");

  if (!car) return null;

  const submit = (e) => {
    e.preventDefault();
    alert(`Order placed for ${car.model}\nName: ${name}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white w-full max-w-md rounded-xl p-6 animate-pop">
        <h3 className="text-xl font-bold mb-2">Order Form</h3>
        <p className="text-sm text-gray-600 mb-4">Car: {car.model}</p>

        <form onSubmit={submit} className="space-y-3">
          <input value={name} onChange={e=>setName(e.target.value)} required placeholder="Full name" className="w-full p-2 border rounded" />
          <input value={phone} onChange={e=>setPhone(e.target.value)} required placeholder="Phone" className="w-full p-2 border rounded" />
          <input value={addr} onChange={e=>setAddr(e.target.value)} required placeholder="Address" className="w-full p-2 border rounded" />
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Submit Order</button>
        </form>

        <button onClick={onClose} className="w-full mt-3 py-2 rounded bg-gray-100">Close</button>
      </div>
    </div>
  );
}
