
import Home from "./pages/Home";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";

export default function App() {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Mini E-Commerce Store</h1>
      <Home />
      <Cart />
      <Checkout />
    </div>
  );
}
