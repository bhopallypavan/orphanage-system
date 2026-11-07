import React, { useState, useEffect } from "react";

function ManagementPage({ title, storageKey }) {
  const [list, setList] = useState([]);
  const [formData, setFormData] = useState({ name: "", age: "" });
  const [editId, setEditId] = useState(null);

  //  Load data
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(storageKey)) || [];
    setList(stored);
  }, [storageKey]);

  // Handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add
  const handleAdd = () => {
    if (!formData.name) return alert("Name required");

    const newItem = {
      id: Date.now(),
      ...formData,
    };

    const updated = [...list, newItem];
    setList(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));

    setFormData({ name: "", age: "" });
  };

  // ✅ Edit
  const handleEdit = (item) => {
    setFormData(item);
    setEditId(item.id);
  };

  // ✅ Update
  const handleUpdate = () => {
    const updated = list.map((item) =>
      item.id === editId ? { ...formData, id: editId } : item
    );

    setList(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));

    setEditId(null);
    setFormData({ name: "", age: "" });
  };

  // ✅ Delete
  const handleDelete = (id) => {
    const updated = list.filter((item) => item.id !== id);
    setList(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{title}</h1>

      {/* FORM */}
      <div className="bg-white p-4 rounded shadow mb-6 flex gap-4">
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded w-1/3"
        />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleChange}
          className="border p-2 rounded w-1/3"
        />

        <button
          onClick={editId ? handleUpdate : handleAdd}
          className={`px-4 py-2 rounded text-white ${
            editId ? "bg-green-500" : "bg-blue-500"
          }`}
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white p-4 rounded shadow">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Age</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {list.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center p-4">
                  No data found
                </td>
              </tr>
            ) : (
              list.map((item) => (
                <tr key={item.id}>
                  <td className="p-2 border">{item.name}</td>
                  <td className="p-2 border">{item.age}</td>
                  <td className="p-2 border space-x-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="bg-yellow-400 px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManagementPage;