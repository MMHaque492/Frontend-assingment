// app/page.tsx
'use client';
import { useState, useMemo } from 'react';
import Navbar from '@/components/navbar';
import Sidebar from '@/components/sidebar';
import ProductCard from '@/components/productCard';
import Footer from '@/components/Footer';
import { mockProducts } from '@/data/products';

export default function Home() {
  const [filters, setFilters] = useState({ color: '', brand: [] });
  const [sortBy, setSortBy] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  const filteredAndSortedProducts = useMemo(() => {
    let tempProducts = [...mockProducts];

    // Filtering logic
    if (filters.color) {
      tempProducts = tempProducts.filter(p => p.colors.includes(filters.color));
    }
    if (filters.brand.length > 0) {
      tempProducts = tempProducts.filter(p => filters.brand.includes(p.brand));
    }

    // Sorting logic
    if (sortBy === 'price_asc') {
      tempProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      tempProducts.sort((a, b) => b.price - a.price);
    }

    return tempProducts;
  }, [filters, sortBy]);

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredAndSortedProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredAndSortedProducts.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div>
      <Navbar />
      <main className="container mx-auto p-4 flex">
        <Sidebar 
          onColorSelect={(color) => setFilters(prev => ({ ...prev, color }))} 
          onBrandSelect={(brand) => setFilters(prev => {
            const newBrands = prev.brand.includes(brand) ? prev.brand.filter(b => b !== brand) : [...prev.brand, brand];
            return { ...prev, brand: newBrands };
          })}
        />
        <div className="flex-1 ml-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Product Listing</h2>
            <select onChange={(e) => setSortBy(e.target.value)} className="border p-2 rounded">
              <option value="">Sort by</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="flex justify-center mt-8">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => paginate(i + 1)}
                className={`mx-1 px-3 py-1 border rounded ${currentPage === i + 1 ? 'bg-blue-500 text-white' : 'bg-white'}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}