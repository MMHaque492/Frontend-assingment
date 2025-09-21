// components/Sidebar.tsx
'use client';
import { useState } from 'react';

export default function Sidebar({ onColorSelect, onBrandSelect }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside className="w-64 p-4">
      <h3 className="font-bold mb-2">Filters</h3>
      <div>
        <h4 className="font-semibold cursor-pointer" onClick={() => setExpanded(!expanded)}>
          Categories
        </h4>
        {expanded && (
          <ul className="ml-2 mt-1">
            <li>Sneakers</li>
            <li>Sandals</li>
          </ul>
        )}
      </div>
      <div className="mt-4">
        <h4 className="font-semibold">Price</h4>
        {/* Price range sliders */}
      </div>
      <div className="mt-4">
        <h4 className="font-semibold">Color</h4>
        <div className="flex space-x-2 mt-1">
          <div className="w-6 h-6 rounded-full bg-black cursor-pointer" onClick={() => onColorSelect('black')}></div>
          <div className="w-6 h-6 rounded-full bg-blue-500 cursor-pointer" onClick={() => onColorSelect('blue')}></div>
          {/* Add more color swatches */}
        </div>
      </div>
      <div className="mt-4">
        <h4 className="font-semibold">Brand</h4>
        <div className="mt-1">
          <label><input type="checkbox" onChange={() => onBrandSelect('Nike')} /> Nike</label>
          <label><input type="checkbox" onChange={() => onBrandSelect('Adidas')} /> Adidas</label>
        </div>
      </div>
    </aside>
  );
}