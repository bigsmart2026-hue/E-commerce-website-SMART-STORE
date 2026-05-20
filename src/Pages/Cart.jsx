import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);

  const loadCart = useCallback(() => {
    const storedCart = localStorage.getItem("cart");
    const parsedCart = storedCart ? JSON.parse(storedCart) : [];
    setCart(parsedCart);
    
    const newTotal = parsedCart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newCount = parsedCart.reduce((sum, item) => sum + item.quantity, 0);
    setTotal(newTotal);
    setItemCount(newCount);
  }, []);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  const updateQuantity = useCallback((itemId, delta) => {
    setCart(prevCart => {
      const newCart = prevCart.map(item => {
        if (item.id === itemId) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      });
      localStorage.setItem("cart", JSON.stringify(newCart));
      return newCart;
    });
  }, []);

  const removeItem = useCallback((itemId) => {
    const newCart = cart.filter(item => item.id !== itemId);
    localStorage.setItem("cart", JSON.stringify(newCart));
    setCart(newCart);
  }, [cart]);

  // Recalculate totals when cart changes
  useEffect(() => {
    const newTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    setTotal(newTotal);
    setItemCount(newCount);
  }, [cart]);

  if (cart.length === 0) {
    return (
      <div className="max-w-lg mx-auto mt-20 text-center bg-white rounded-2xl shadow p-8">
        <p className="text-gray-500 mb-4">Your cart is empty 🛒</p>
        <Link to="/" className="text-red-600 hover:underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Shopping Cart ({itemCount} items)</h1>

      <div className="space-y-3">
        {cart.map(item => (
          <div key={item.id} className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
            {item.image && (
              <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
            )}
            <div className="flex-1">
              <h3 className="font-semibold text-gray-800 line-clamp-1">{item.title}</h3>
              <p className="text-sm text-gray-600">${item.price.toFixed(2)} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, -1)}
                className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100"
              >
                -
              </button>
              <span className="min-w-[2rem] text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, 1)}
                className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100"
              >
                +
              </button>
              <button
                onClick={() => removeItem(item.id)}
                className="ml-2 text-red-600 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gray-50 rounded-xl p-6">
        <div className="flex justify-between text-lg">
          <span>Total ({itemCount} items)</span>
          <span className="font-bold text-red-600">${total.toFixed(2)}</span>
        </div>
        <button className="w-full mt-4 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors">
          Proceed to Checkout
        </button>
        <Link to="/" className="block text-center text-sm text-gray-500 mt-3 hover:text-red-600">
          ← Back to products
        </Link>
      </div>
    </div>
  );
}