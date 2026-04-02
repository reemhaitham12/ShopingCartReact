
import { useState } from "react";

export default function CounterHistoryPage() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([0]);

  function updateCount(newValue) {
    setCount(newValue);
    setHistory((prev) => [...prev, newValue]);
  }

  function increment() {
    updateCount(count + 1);
  }

  function decrement() {
    updateCount(count - 1);
  }

  function undo() {
    if (history.length <= 1) return;

    const newHistory = history.slice(0, -1);
    const previousValue = newHistory[newHistory.length - 1];

    setHistory(newHistory);
    setCount(previousValue);
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl p-8 text-center space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">Counter with History</h1>

        <div className="text-6xl font-bold text-indigo-600">{count}</div>

        <div className="flex justify-center gap-4">
          <button
            onClick={decrement}
            className="px-5 py-3 rounded-xl bg-red-500 text-white"
          >
            Decrement
          </button>
          <button
            onClick={increment}
            className="px-5 py-3 rounded-xl bg-green-500 text-white"
          >
            Increment
          </button>
          <button
            onClick={undo}
            className="px-5 py-3 rounded-xl bg-gray-700 text-white"
          >
            Undo
          </button>
        </div>

        <div className="text-left bg-gray-50 rounded-2xl p-4">
          <h2 className="text-lg font-semibold mb-3">History</h2>
          <div className="flex flex-wrap gap-2">
            {history.map((item, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
