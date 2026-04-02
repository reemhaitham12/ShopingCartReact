
import { useState } from "react";

export default function CartPage() {
  const [cart, setCart] = useState([
    { id: 1, name: "Laptop", price: 1200, qty: 1 },
    { id: 2, name: "Mouse", price: 50, qty: 2 },
  ]);

  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState("");

  function addItem(e) {
    e.preventDefault();

    if (!itemName.trim() || !itemPrice) return;

    const newItem = {
      id: Date.now(),
      name: itemName,
      price: Number(itemPrice),
      qty: 1,
    };

    setCart((prev) => [...prev, newItem]);
    setItemName("");
    setItemPrice("");
  }

  function removeItem(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function updateQty(id, qty) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: qty < 1 ? 1 : qty } : item
      )
    );
  }

  function clearCart() {
    setCart([]);
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8 space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>

        <form onSubmit={addItem} className="grid md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Item name"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="number"
            placeholder="Price"
            value={itemPrice}
            onChange={(e) => setItemPrice(e.target.value)}
            className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button className="bg-indigo-600 text-white rounded-xl px-4 py-3 font-medium hover:bg-indigo-700 transition">
            Add Item
          </button>
        </form>

        <div className="space-y-4">
          {cart.length === 0 ? (
            <p className="text-gray-500">Cart is empty.</p>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border rounded-2xl p-4"
              >
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
                  <p className="text-gray-500">${item.price}</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    className="bg-gray-200 px-3 py-1 rounded-lg"
                  >
                    -
                  </button>
                  <span className="font-medium">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="bg-gray-200 px-3 py-1 rounded-lg"
                  >
                    +
                  </button>
                </div>

                <div className="font-semibold text-gray-700">
                  ${item.price * item.qty}
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-4 border-t">
          <h2 className="text-2xl font-bold text-gray-800">Total: ${total}</h2>
          <button
            onClick={clearCart}
            className="bg-black text-white px-5 py-3 rounded-xl hover:opacity-90 transition"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}