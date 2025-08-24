import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../slices/productsSlice';
import { addToCart } from '../slices/cartSlice';
import { useParams } from 'react-router-dom';

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selected } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  if (!selected) return <div className="p-4">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <img src={selected.images?.[0]} alt={selected.name} className="w-full h-80 object-cover rounded" />
          <div className="flex gap-2 mt-2">
            {selected.images?.slice(1).map((src, idx) => (
              <img key={idx} src={src} alt="thumb" className="w-20 h-20 object-cover rounded" />
            ))}
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-bold">{selected.name}</h1>
          <div className="text-gray-600">{selected.category}</div>
          <div className="mt-2">{selected.description}</div>
          <div className="mt-2">Material: {selected.material}</div>
          <div className="mt-2">Brand: {selected.brand || '—'}</div>
          <div className="mt-2">Surface: {selected.surfaceType || '—'}</div>
          <div className="mt-2">Dimensions: {selected.dimensions?.length}x{selected.dimensions?.width} {selected.dimensions?.unit}</div>
          <div className="mt-2 font-bold text-blue-600">${selected.pricePerUnit} / {selected.unit}</div>
          <div className="mt-2">Stock: {selected.stock}</div>
          <button
            onClick={() => dispatch(addToCart({ productId: selected._id, quantity: 1 }))}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}


