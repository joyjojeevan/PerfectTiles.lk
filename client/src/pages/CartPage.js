import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart, updateCart, removeFromCart } from '../slices/cartSlice';
//import { Link } from 'react-router-dom';

export default function CartPage() {
  const dispatch = useDispatch();
  const { items } = useSelector((s) => s.cart);
  const user = useSelector((s) => s.auth.user);

  useEffect(() => {
    if (user) {
      dispatch(fetchCart());
    }
  }, [dispatch, user]);

  const total = items.reduce((sum, it) => sum + (it.product?.pricePerUnit || 0) * it.quantity, 0);

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
        <p className="mb-2">Please login to view your cart.</p>
        <a className="text-blue-600 underline" href={(process.env.REACT_APP_API_URL ? `${process.env.REACT_APP_API_URL}/auth/google` : '/api/auth/google')}>Login with Google</a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
      {items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="space-y-3">
          {items.map((it) => (
            <div key={it.product._id} className="flex items-center gap-3 border p-2 rounded">
              <img src={it.product.images?.[0]} alt={it.product.name} className="w-16 h-16 object-cover rounded" />
              <div className="flex-1">
                <div className="font-semibold">{it.product.name}</div>
                <div className="text-sm text-gray-600">Qty: {it.quantity}</div>
                <div className="flex items-center gap-2 mt-1">
                  <button className="px-2 py-1 border rounded" onClick={() => dispatch(updateCart({ productId: it.product._id, quantity: it.quantity - 1 }))}>-</button>
                  <button className="px-2 py-1 border rounded" onClick={() => dispatch(updateCart({ productId: it.product._id, quantity: it.quantity + 1 }))}>+</button>
                  <button className="px-2 py-1 border rounded text-red-600" onClick={() => dispatch(removeFromCart(it.product._id))}>Remove</button>
                </div>
              </div>
              <div className="font-bold">${(it.product.pricePerUnit * it.quantity).toFixed(2)}</div>
            </div>
          ))}
          <div className="text-right text-xl font-bold">Total: ${total.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
}


