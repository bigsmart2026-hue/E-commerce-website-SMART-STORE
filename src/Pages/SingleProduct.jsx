import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../components/AuthContext";

export default function SingleProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    const abortController = new AbortController();
    
    fetch(`https://ecommerce-api-v2-wd7q.onrender.com/products/${id}`, {
      signal: abortController.signal
    })
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
    
    return () => abortController.abort();
  }, [id]);

  const handleAddToCart = () => {
    if (!currentUser) {
      navigate("/signup");
      return;
    }

    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItem = existingCart.find(item => item.id === product._id); // Fixed: use _id

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      existingCart.push({
        id: product._id, // Fixed: use _id
        title: product.name,
        price: product.price,
        image: product.imageUrl,
        quantity: 1
      });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    alert("Added to cart!");
  };

  if (loading) return <div className="text-center p-8 animate-pulse">Loading...</div>;
  if (!product) return <div className="text-center p-8">Product not found</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <button onClick={() => navigate("/")} className="text-red-600 mb-4 hover:underline">
        ← Back to products
      </button>
      
      <div className="bg-white rounded-xl shadow p-6">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="h-64 mx-auto object-contain"
          loading="lazy"
        />
        <h1 className="text-2xl font-bold mt-4">{product.name}</h1>
        <p className="text-gray-600 mt-2">{product.description}</p>
        <p className="text-red-600 text-2xl font-bold mt-4">${product.price}</p>
        <button
          onClick={handleAddToCart}
          className="mt-4 bg-red-600 text-white px-6 py-2 rounded-lg w-full hover:bg-red-700 transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}