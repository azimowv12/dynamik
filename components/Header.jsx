"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ColorRing } from "react-loader-spinner";

export default function ProductCardsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("https://fakestoreapi.com/products");
                if (!res.ok) throw new Error("Ma'lumot yuklanmadi");
                const data = await res.json();
                setProducts(Array.isArray(data) ? data : []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) return <div className="text-center py-20 text-gray-500 flex items-center justify-center"><ColorRing/></div>;
    if (error) return <div className="text-center py-20 text-red-500">Xatolik: {error}</div>;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-10 px-4 transition-colors duration-300 mt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl w-full">
                {products.map((p) => (
                    <Link
                        key={p.id}
                        href={`/detail1/${p.id}`}
                        className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 hover:shadow-lg hover:-translate-y-1 transition block text-gray-900 dark:text-gray-100"
                    >
                        <div className="h-48 flex items-center justify-center">
                            <img src={p.image} alt={p.title} className="max-h-40 object-contain" />
                        </div>
                        <div className="mt-4">
                            <h3 className="font-medium text-base line-clamp-2">{p.title}</h3>
                            <p className="mt-2 text-lg font-semibold text-indigo-600 dark:text-amber-300">${p.price.toFixed(2)}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
