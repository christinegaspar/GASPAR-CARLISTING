import React, { useState } from "react";

export default function CarPage() {
  const cars = [
    {
      name: "Honda Civic",
      price: "$22,000",
      desc: "A reliable and fuel-efficient sedan with modern comfort features.",
      img: "https://images.unsplash.com/photo-1549921296-3ecfbbc9ec07?auto=format&w=600"
    },
    {
      name: "Toyota Corolla",
      price: "$20,500",
      desc: "A compact sedan known for durability and great mileage.",
      img: "https://images.unsplash.com/photo-1605559424843-9e4ef8b2a7c6?auto=format&w=600"
    },
    {
      name: "Ford Mustang",
      price: "$45,000",
      desc: "A classic American muscle car delivering power and performance.",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&w=600"
    }
  ];

  return (
    <div className="px-4 pb-24">
      <div className="max-w-4xl mx-auto">
        <input
          type="text"
          placeholder="Search car..."
          className="w-full mt-4 p-3 border rounded-lg"
        />

        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {cars.map((car) => (
            <div className="bg-white rounded-xl shadow p-4" key={car.name}>
              <img className="h-40 w-full rounded-lg object-cover" src={car.img} />
              <h2 className="font-bold text-lg mt-2">{car.name}</h2>
              <p className="text-sm text-gray-600">{car.desc}</p>
              <div className="flex justify-between items-center mt-3">
                <span className="text-blue-600 font-bold">{car.price}</span>
                <button className="bg-blue-600 text-white px-4 py-1 rounded-lg text-sm">
                  Order
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-4 mt-6">
          <button className="px-4 py-2 bg-gray-200 rounded">Prev</button>
          <span>1 / 2</span>
          <button className="px-4 py-2 bg-gray-200 rounded">Next</button>
        </div>
      </div>
    </div>
  );
}
