import { Link } from "react-router-dom";

const tasks = [
  {
    id: 1,
    title: "Shopping Cart",
    path: "/cart",
    description:
      "Add item, remove item, update quantity, clear cart, and calculate total.",
  },
  {
    id: 2,
    title: "Multi-Step Form",
    path: "/multi-step-form",
    description:
      "3 steps: personal info, address, and review using useReducer.",
  },
  {
    id: 3,
    title: "Counter with History",
    path: "/counter-history",
    description:
      "Increment, decrement, and undo using a history array.",
  },
  {
    id: 4,
    title: "User Management",
    path: "/users",
    description:
      "Add, edit, delete users, toggle active state, and filter them.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          React Tasks Dashboard
        </h1>

        <div className="grid gap-6 md:grid-cols-2">
          {tasks.map((task) => (
            <Link
              key={task.id}
              to={task.path}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
                  {task.id}
                </div>
                <h2 className="text-xl font-semibold text-gray-800">
                  {task.title}
                </h2>
              </div>
              <p className="text-gray-600 leading-relaxed">{task.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
