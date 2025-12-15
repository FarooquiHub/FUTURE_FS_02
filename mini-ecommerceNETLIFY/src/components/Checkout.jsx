
export default function Checkout() {
  const handleSubmit = e => {
    e.preventDefault();
    alert("Order placed successfully!");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-2">
      <input required className="border p-2 w-full" placeholder="Name" />
      <input required type="email" className="border p-2 w-full" placeholder="Email" />
      <input required className="border p-2 w-full" placeholder="Address" />
      <button className="bg-green-600 text-white px-4 py-2 rounded">Place Order</button>
    </form>
  );
}
