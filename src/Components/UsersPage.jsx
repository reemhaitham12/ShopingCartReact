import { useMemo, useState } from "react";

export default function UsersPage() {
  const [users, setUsers] = useState([
    { id: 1, name: "Ali", isActive: true },
    { id: 2, name: "Sara", isActive: false },
  ]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("all");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) return;

    if (editingId) {
      setUsers((prev) =>
        prev.map((user) =>
          user.id === editingId ? { ...user, name } : user
        )
      );
      setEditingId(null);
    } else {
      setUsers((prev) => [
        ...prev,
        { id: Date.now(), name, isActive: true },
      ]);
    }

    setName("");
  }

  function deleteUser(id) {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  }

  function editUser(user) {
    setName(user.name);
    setEditingId(user.id);
  }

  function toggleStatus(id) {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, isActive: !user.isActive } : user
      )
    );
  }

  const filteredUsers = useMemo(() => {
    if (filter === "active") return users.filter((user) => user.isActive);
    if (filter === "inactive") return users.filter((user) => !user.isActive);
    return users;
  }, [users, filter]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8 space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">User Management</h1>

        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Enter user name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button className="bg-indigo-600 text-white px-5 py-3 rounded-xl">
            {editingId ? "Update User" : "Add User"}
          </button>
        </form>

        <div className="flex gap-3">
          <button
            onClick={() => setFilter("all")}
            className="px-4 py-2 rounded-xl bg-gray-200"
          >
            All
          </button>
          <button
            onClick={() => setFilter("active")}
            className="px-4 py-2 rounded-xl bg-green-200 text-green-700"
          >
            Active
          </button>
          <button
            onClick={() => setFilter("inactive")}
            className="px-4 py-2 rounded-xl bg-red-200 text-red-700"
          >
            Inactive
          </button>
        </div>

        <div className="space-y-4">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border rounded-2xl p-4"
            >
              <div>
                <h2 className="text-lg font-semibold text-gray-800">{user.name}</h2>
                <p
                  className={`font-medium ${
                    user.isActive ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {user.isActive ? "Active" : "Inactive"}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => editUser(user)}
                  className="px-4 py-2 rounded-xl bg-yellow-400 text-white"
                >
                  Edit
                </button>
                <button
                  onClick={() => toggleStatus(user.id)}
                  className="px-4 py-2 rounded-xl bg-blue-500 text-white"
                >
                  Toggle Status
                </button>
                <button
                  onClick={() => deleteUser(user.id)}
                  className="px-4 py-2 rounded-xl bg-red-500 text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

