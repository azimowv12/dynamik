"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ColorRing } from "react-loader-spinner";
import axios from "axios";

export default function ProductDetailPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [related, setRelated] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
                const productData = res.data;
                setProduct(productData);

                // 🔹 Shu kategoriya bo‘yicha o‘xshash mahsulotlarni olish
                const relatedRes = await axios.get(
                    `https://fakestoreapi.com/products/category/${productData.category}`
                );
                // Asosiy mahsulotni o‘xshashlar ichidan chiqarib tashlaymiz
                setRelated(relatedRes.data.filter((p) => p.id !== productData.id));
            } catch (err) {
                console.log("Xatolik:", err);
            } finally {
                setLoading(false);
            }
        };
        getData();
    }, [id]);

    if (loading)
        return (
            <div className="flex items-center justify-center min-h-screen text-gray-500">
                <ColorRing />
            </div>
        );

    if (!product)
        return (
            <div className="flex items-center justify-center min-h-screen text-gray-500">
                Mahsulot topilmadi.
            </div>
        );

    return (
        <div className="min-h-screen  dark:bg-gray-900 bg-gray-50 flex flex-col items-center py-10 px-6">
            <div className="bg-white rounded-2xl shadow-md  dark:bg-gray-900 max-w-5xl w-full flex flex-col md:flex-row overflow-hidden mb-10">
                <div className="md:w-1/2 flex justify-center  dark:bg-gray-900 items-center bg-gray-100 p-8">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="max-h-96 object-contain"
                    />
                </div>

                {/* Ma'lumotlar */}
                <div className="md:w-1/2 p-8 flex flex-col justify-between  dark:text-white   dark:bg-gray-900">
                    <div>
                        <h1 className="text-2xl font-semibold  dark:text-white  text-gray-800 mb-2">
                            {product.title}
                        </h1>
                        <p className="text-xl font-bold  dark:text-white  text-indigo-600 mb-4">
                            ${product.price}
                        </p>
                        <p className="text-gray-600  dark:text-white  mb-6">{product.description}</p>

                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-yellow-500   dark:text-white  text-lg">
                                {"⭐".repeat(Math.round(product.rating?.rate || 0))}
                            </span>
                            <span className="text-gray-600  dark:text-white          text-sm">
                                {product.rating?.rate} ({product.rating?.count} reviews)
                            </span>
                        </div>
                        <p className="text-sm text-gray-500">
                            Category:{" "}
                            <span className="capitalize text-indigo-600">
                                {product.category}
                            </span>
                        </p>
                    </div>

                    <Link
                        href="/"
                        className="block mt-6 text-center text-gray-600 hover:text-indigo-600 transition text-sm"
                    >
                        ← Orqaga qaytish
                    </Link>
                </div>
            </div>

            {/* 🔹 O‘xshash mahsulotlar bo‘limi */}
            {related.length > 0 && (
                <div className="max-w-6xl w-full">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                        O‘xshash mahsulotlar
                    </h2>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                        {related.map((item) => (
                            <Link
                                key={item.id}
                                href={`/detail/${item.id}`}
                                className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition flex flex-col items-center text-center"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-32 object-contain mb-3"
                                />
                                <h3 className="text-sm font-semibold text-gray-700 line-clamp-2 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-indigo-600 font-bold">${item.price}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
