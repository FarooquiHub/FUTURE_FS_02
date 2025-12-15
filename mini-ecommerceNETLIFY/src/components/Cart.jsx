
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, updateQty, removeFromCart } = useCart();
  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold">Cart</h2>
      {cart.map(item => (
        <div key={item.id} className="flex justify-between mt-2">
          <span>{item.name}</span>
          <input type="number" min="1" value={item.qty}
            onChange={e => updateQty(item.id, +e.target.value)} className="border w-16" />
          <button className="text-red-500" onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}
