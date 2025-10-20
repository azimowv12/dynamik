"use client";

import { useEffect, useState } from "react";
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag } from "react-icons/fi";

export default function BagPage() {
  const [bag, setBag] = useState([]);

  // 🔹 localStorage'dan ma'lumotni olish
  useEffect(() => {
    const storedBag = JSON.parse(localStorage.getItem("bag")) || [];
    setBag(storedBag);
  }, []);

  // 🔹 localStorage yangilash funksiyasi
  const updateBag = (updatedBag) => {
    setBag(updatedBag);
    localStorage.setItem("bag", JSON.stringify(updatedBag));
  };

  // 🔹 Miqdorni oshirish
  const increaseQuantity = (id) => {
    const updated = bag.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateBag(updated);
  };

  // 🔹 Miqdorni kamaytirish
  const decreaseQuantity = (id) => {
    const updated = bag
      .map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
      .filter((item) => item.quantity > 0);
    updateBag(updated);
  };

  // 🔹 Mahsulotni o‘chirish
  const removeFromBag = (id) => {
    const updated = bag.filter((item) => item.id !== id);
    updateBag(updated);
  };

  // 🔹 Umumiy narx
  const total = bag.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (bag.length === 0)
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-600 text-lg">
        <FiShoppingBag size={40} className="mb-3 text-gray-500" />
        Bag bo‘sh 😔
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800 flex items-center justify-center gap-2">
        <FiShoppingBag className="text-indigo-600" /> Sizning Bag’ingiz
      </h2>

      <div className="flex flex-col gap-5">
        {bag.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-md"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-16 object-contain rounded-lg border"
              />
              <div>
                <h3 className="font-semibold text-gray-800">{item.title}</h3>
                <p className="text-indigo-600 font-bold">${item.price}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => decreaseQuantity(item.id)}
                className="p-2 border rounded-xl hover:bg-gray-100"
              >
                <FiMinus />
              </button>
              <span className="w-6 text-center font-semibold">
                {item.quantity}
              </span>
              <button
                onClick={() => increaseQuantity(item.id)}
                className="p-2 border rounded-xl hover:bg-gray-100"
              >
                <FiPlus />
              </button>
            </div>

            <div className="flex items-center gap-6">
              <p className="font-semibold text-gray-800">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => removeFromBag(item.id)}
                className="text-red-500 hover:text-red-700 transition"
              >
                <FiTrash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 🔹 Umumiy narx */}
      <div className="mt-10 bg-white p-6 rounded-2xl shadow-md flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-800">Umumiy narx:</h3>
        <p className="text-2xl font-bold text-indigo-600">${total.toFixed(2)}</p>
      </div>
    </div>
  );
}
