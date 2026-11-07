import { useState, useEffect } from "react";

export default function Children() {
  const [children, setChildren] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [editId, setEditId] = useState(null);

  // LOAD DATA
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("children")) || [];
    setChildren(saved);
  }, []);

  // ADD + UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName || !age || Number(age) <= 0) {
      alert("Enter valid details");
      return;
    }

    if (editId) {
      const updated = children.map((child) =>
        child.id === editId
          ? { ...child, name: trimmedName, age: Number(age) }
          : child
      );

      setChildren(updated);
      localStorage.setItem("children", JSON.stringify(updated));
      setEditId(null);

    } else {
      const newChild = {
        id: Date.now(),
        name: trimmedName,
        age: Number(age),
      };

      const updated = [...children, newChild];
      setChildren(updated);
      localStorage.setItem("children", JSON.stringify(updated));

      // (optional but useful for dashboard sync)
      window.dispatchEvent(new Event("dataUpdated"));
    }

    setName("");
    setAge("");
  };

  // DELETE
  const deleteChild = (id) => {
    const updated = children.filter((child) => child.id !== id);
    setChildren(updated);
    localStorage.setItem("children", JSON.stringify(updated));
  };

  // EDIT
  const editChild = (child) => {
    setName(child.name);
    setAge(child.age);
    setEditId(child.id);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Children Management
      </h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Child Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* TABLE */}
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Name</th>
            <th className="p-2">Age</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {children.length === 0 ? (
            <tr>
              <td colSpan="3" className="p-4 text-center text-gray-500">
                No children added yet
              </td>
            </tr>
          ) : (
            children.map((child) => (
              <tr key={child.id} className="text-center border-t">
                <td className="p-2">{child.name}</td>
                <td className="p-2">{child.age}</td>
                <td className="p-2 space-x-2">

                  <button
                    onClick={() => editChild(child)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteChild(child.id)}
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
  );
}