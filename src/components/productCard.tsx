// components/ProductCard.tsx
import Image from 'next/image';

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-lg p-4">
      <Image src={product.image} alt={product.name} width={200} height={200} />
      <h3 className="mt-2 font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-600">{product.brand}</p>
      <p className="font-bold mt-1">${product.price.toFixed(2)}</p>
    </div>
  );
}