// src/App.jsx
import { useMemo, useState } from "react";
import { cars as rawCars } from "./data/cars";
import Navbar from "./components/Navbar";
import Hero from "./components/hero";
import Sidebar from "./components/Sidebar";
import CarCard from "./components/Carcard";
import BottomNav from "./components/BottomNav";
import OrderModal from "./components/OrderModal";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  // attach Unsplash params (ensures images load properly)
  const cars = useMemo(
    () => rawCars.map(c => ({ ...c, image: c.image + "&auto=format&fit=crop&w=1100&q=80".replace("&&","&") })),
    []
  );

  // filter + paginate
  const perPage = 3;
  const filtered = cars.filter(c => c.model.toLowerCase().includes(query.trim().toLowerCase()));
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  function openOrder(car) {
    setSelectedCar(car);
    setModalOpen(true);
  }

  // clamp page when query changes
  if (page > totalPages) setPage(totalPages);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onMenu={() => setSidebarOpen(true)} />
      <Hero query={query} setQuery={(v) => { setQuery(v); setPage(1); }} />

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* search (below hero too) */}
        <div className="mb-6">
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Search car..."
            className="w-full p-3 rounded-lg border bg-white"
          />
        </div>

        {/* grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginated.map((car, i) => (
            <CarCard key={i} car={car} onOrder={openOrder} />
          ))}
          {paginated.length === 0 && <p className="col-span-full text-center text-gray-500">No cars found.</p>}
        </section>

        {/* pagination */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded bg-gray-200 disabled:opacity-60"
          >
            Prev
          </button>
          <div className="px-4 py-2 bg-white border rounded shadow-sm">{page} / {totalPages}</div>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded bg-gray-200 disabled:opacity-60"
          >
            Next
          </button>
        </div>
      </main>

      <BottomNav />

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {modalOpen && <OrderModal car={selectedCar} onClose={() => setModalOpen(false)} />}
    </div>
  );
}
