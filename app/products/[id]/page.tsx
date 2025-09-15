import React from "react";
import { notFound } from "next/navigation";
import CloseButton from "@/app/components/CloseButton";

type Props = { params: { id: string } };

export default async function ProductDetailPage({ params }: Props) {
  const id = params.id;
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    return notFound();
  }
  const product = await res.json();

  return (
    <div className="bg-white p-4 rounded shadow h-full flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <h2 className="text-lg font-semibold">{product.title}</h2>

        <CloseButton />
      </div>

      <div className="flex gap-4">
        <div className="w-48 flex-shrink-0">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-40 object-cover rounded"
          />
        </div>

        <div className="flex-1">
          <div className="mb-2 text-sm text-gray-500">
            Brand: {product.brand}
          </div>
          <div className="mb-2 text-sm text-gray-500">
            Category: {product.category}
          </div>

          <div className="mb-3">
            <div className="text-2xl font-bold">
              ${product.price}
              {product.discountPercentage ? (
                <span className="ml-3 text-base text-red-500">
                  ({product.discountPercentage}% off)
                </span>
              ) : null}
            </div>
            <div className="text-sm text-gray-500 mt-1">
              Rating: {product.rating}
            </div>
            <div
              className={`mt-2 text-sm ${
                product.stock > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {product.stock > 0
                ? `In stock (${product.stock})`
                : "Out of stock"}
            </div>
          </div>

          <div className="text-sm text-gray-700">{product.description}</div>
        </div>
      </div>

      <div className="mt-4">
        {product.images && product.images.length > 0 && (
          <div className="flex gap-2 mt-2 overflow-x-auto">
            {product.images.slice(0, 6).map((src: string, idx: number) => (
              <img
                key={idx}
                src={src}
                alt={`${product.title}-${idx}`}
                className="w-16 h-16 object-cover rounded"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
