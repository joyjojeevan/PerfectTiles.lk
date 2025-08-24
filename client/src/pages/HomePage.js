import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, fetchCategories, setFilters } from '../slices/productsSlice';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const dispatch = useDispatch();
  const { items, status, categories, filters } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const [local, setLocal] = useState(filters);

  useEffect(() => {
    dispatch(fetchProducts(filters));
  }, [dispatch, filters]);

  function applyFilters() {
    dispatch(setFilters(local));
  }

  function toggleCategory(cat) {
    const set = new Set(local.category);
    if (set.has(cat)) set.delete(cat); else set.add(cat);
    setLocal({ ...local, category: Array.from(set) });
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Tile Products</h1>

      <div className="bg-white rounded border p-3 mb-4 grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="md:col-span-2">
          <input
            className="w-full border p-2 rounded"
            placeholder="Search by name or description"
            value={local.q}
            onChange={(e) => setLocal({ ...local, q: e.target.value })}
          />
        </div>
        <div>
          <select
            className="w-full border p-2 rounded"
            value={local.sort}
            onChange={(e) => setLocal({ ...local, sort: e.target.value })}
          >
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
        <div className="flex gap-2">
          <input
            type="number"
            className="w-full border p-2 rounded"
            placeholder="Min Price"
            value={local.minPrice}
            onChange={(e) => setLocal({ ...local, minPrice: e.target.value })}
          />
          <input
            type="number"
            className="w-full border p-2 rounded"
            placeholder="Max Price"
            value={local.maxPrice}
            onChange={(e) => setLocal({ ...local, maxPrice: e.target.value })}
          />
        </div>
        <div className="md:col-span-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => toggleCategory(cat)}
              className={`px-3 py-1 rounded border ${local.category.includes(cat) ? 'bg-blue-600 text-white border-blue-600' : 'bg-white'}`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="md:col-span-4 flex gap-2 justify-end">
          <button onClick={() => setLocal({ q: '', category: [], sort: 'newest', minPrice: '', maxPrice: '' })} className="px-4 py-2 border rounded">Reset</button>
          <button onClick={applyFilters} className="px-4 py-2 bg-blue-600 text-white rounded">Apply</button>
        </div>
      </div>

      {status === 'loading' && <p>Loading...</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {items.map((p) => (
          <Link key={p._id} to={`/product/${p._id}`} className="border rounded p-3 hover:shadow">
            <img src={p.images?.[0]} alt={p.name} className="h-40 w-full object-cover mb-2" />
            <div className="font-semibold">{p.name}</div>
            <div className="text-sm text-gray-500">{p.category}</div>
            <div className="text-blue-600 font-bold mt-1">${p.pricePerUnit} / {p.unit}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}


