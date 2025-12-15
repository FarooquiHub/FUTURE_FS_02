
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="border p-4 rounded shadow">
      <img src={product.image} className="mb-2" />
      <h3 className="font-bold">{product.name}</h3>
      <p>₹{product.price}</p>
      <button className="bg-blue-600 text-white px-3 py-1 rounded mt-2" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}
