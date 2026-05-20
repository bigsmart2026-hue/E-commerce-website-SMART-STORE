import { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../components/AuthContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), type === "error" ? 3500 : 2000);
  }, []);

  const updateQuantity = useCallback((productId, delta) => {
    setProducts(prev => prev.map(prod => {
      if (prod._id === productId) {
        const newQuantity = Math.max(1, (prod.quantity || 1) + delta);
        return { ...prod, quantity: newQuantity };
      }
      return prod;
    }));
  }, []);

  const handleAddToCart = useCallback((e, product) => {
    e.preventDefault();
    e.stopPropagation();

    if (!currentUser) {
      navigate("/signup");
      return;
    }

    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItem = existingCart.find(item => item.id === product._id); // Fixed: use _id

    if (existingItem) {
      existingItem.quantity += product.quantity || 1;
    } else {
      existingCart.push({
        id: product._id, // Fixed: use _id
        title: product.name,
        price: product.price,
        image: product.imageUrl,
        quantity: product.quantity || 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    showToast("success", "Item added to cart!");
  }, [currentUser, navigate, showToast]);

  useEffect(() => {
    const abortController = new AbortController();
    
    fetch("https://ecommerce-api-v2-wd7q.onrender.com/products", {
      signal: abortController.signal
    })
      .then(res => res.json())
      .then(data => {
        // Initialize each product with quantity = 1
        const productsWithQuantity = data.map(product => ({
          ...product,
          quantity: 1
        }));
        setProducts(productsWithQuantity);
        setLoading(false);
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          console.error("Fetch error:", err);
          setLoading(false);
        }
      });
    
    return () => abortController.abort();
  }, []);

  // Memoized product list to prevent unnecessary re-renders
  const productList = useMemo(() => products, [products]);

  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 p-8">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border p-4 animate-pulse">
            <div className="bg-gray-200 h-44 rounded-xl"></div>
            <div className="h-4 bg-gray-200 mt-4 rounded"></div>
            <div className="h-4 bg-gray-200 mt-2 w-2/3 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto px-4 py-8 lg:w-[1400px]">
      {toast && (
        <div className={`fixed top-20 right-4 z-50 flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium shadow-lg animate-slide-in ${
          toast.type === "success"
            ? "bg-green-50 border border-green-200 text-green-700"
            : "bg-red-50 border border-red-200 text-red-600"
        }`}>
          {toast.type === "success" ? "✓" : "✗"} {toast.message}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {productList.map((product) => (
          <div key={product._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-4 flex flex-col gap-3">
            <div className="bg-gray-50 rounded-xl flex items-center justify-center h-44">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="max-h-36 max-w-full object-contain"
                loading="lazy"
              />
            </div>

            <p className="text-sm font-semibold text-gray-800 line-clamp-2">
              {product.name}
            </p>
            <p className="text-xs text-gray-400">{product.stock} in stock</p>
            <p className="text-xs text-gray-500 line-clamp-2">{product.description}</p>
            
            <div className="flex items-center justify-between mt-auto">
              <span className="text-base font-bold text-gray-900">
                ${product.price.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center gap-3 mt-4">
              <button 
                onClick={() => updateQuantity(product._id, -1)}
                className="w-8 h-8 rounded border border-gray-300 bg-white text-gray-800 hover:bg-gray-100 transition-colors text-lg font-bold"
                aria-label="Decrease quantity"
              >
                -
              </button>

              <span className="text-lg font-semibold min-w-[2rem] text-center">
                {product.quantity || 1}
              </span>

              <button
                onClick={() => updateQuantity(product._id, 1)}
                className="w-8 h-8 rounded border border-gray-300 bg-white text-gray-800 hover:bg-gray-100 transition-colors text-lg font-bold"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              onClick={(e) => handleAddToCart(e, product)}
              className="bg-red-600 hover:bg-red-700 text-white flex items-center justify-center px-2 py-2 w-full rounded-xl transition-colors font-medium"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}