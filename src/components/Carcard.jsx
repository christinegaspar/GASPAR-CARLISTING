// src/components/CarCard.jsx
export default function CarCard({ car, onOrder }) {
  return (
    <article className="bg-white rounded-lg card-shadow overflow-hidden">
      <div className="h-48 w-full bg-gray-100">
        <img
          src={car.image}
          alt={car.model}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg">{car.model}</h3>
        <p className="text-sm text-gray-600 mt-2">{car.description}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-blue-700 font-extrabold">{car.price}</span>
          <button
            onClick={() => onOrder(car)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md shadow hover:bg-blue-700"
          >
            Order
          </button>
        </div>
      </div>
    </article>
  );
}
