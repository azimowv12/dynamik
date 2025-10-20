"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ColorRing } from "react-loader-spinner";
import Link from "next/link";
import axios from "axios";

export default function DetailPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
                setProduct(res.data);
            } catch (err) {
                setError("Mahsulot yuklanmadi");
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    // 🔹 Add to bag bosilganda
    const handleAddToBag = (item) => {
        const existing = JSON.parse(localStorage.getItem("bag")) || [];
        const found = existing.find((x) => x.id === item.id);

        let updatedBag;
        if (found) {
            updatedBag = existing.map((x) =>
                x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x
            );
        } else {
            updatedBag = [...existing, { ...item, quantity: 1 }];
        }

        localStorage.setItem("bag", JSON.stringify(updatedBag));
        alert("Mahsulot bag ichiga qo‘shildi ✅");
    };

    if (loading)
        return (
            <div className="flex justify-center items-center min-h-screen">
                <ColorRing />
            </div>
        );

    if (error)
        return (
            <div className="text-center text-red-500 py-20 text-lg">
                Xatolik: {error}
            </div>
        );

    return (
        <div className="min-h-screen  dark:bg-gray-900 bg-gray-50 flex items-center justify-center p-6">
            <div className="bg-white rounded-2xl shadow-lg max-w-4xl w-full flex flex-col md:flex-row overflow-hidden">
                <div className="md:w-1/2   dark:bg-gray-900 flex justify-center items-center p-6 bg-gray-100">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="max-h-80 object-contain"
                    />
                </div>

                <div className="md:w-1/2 p-6 flex flex-col dark:text-white    dark:bg-gray-900 justify-between">
                    <div>
                        <h2 className="text-2xl font-semibold  dark:text-white text-gray-800 mb-2">
                            {product.title}
                        </h2>
                        <p className="text-lg font-bold  dark:text-white text-indigo-600 mb-4">
                            ${product.price}
                        </p>
                        <p className="text-gray-600  dark:text-white mb-6">{product.description}</p>
                        <p className="text-sm  dark:text-white text-gray-500 capitalize">
                            Category: {product.category}
                        </p>
                    </div>

                    <div className="mt-6 flex gap-3">
                        <button
                            onClick={() => handleAddToBag(product)}
                            className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
                        >
                            Add to bag
                        </button>

                        <Link href={`/detail/${product.id}`}>       
                            <button className="flex-1 border border-indigo-600 text-indigo-600 p-2 rounded-lg hover:bg-indigo-50 transition cursor-pointer">
                                VIEW FUL DETAILS
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
