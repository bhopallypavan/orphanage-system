import { useState, useEffect } from "react";

export default function Staff() {
  const [staff, setStaff] = useState([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [phone, setPhone] = useState("");
  const [editId, setEditId] = useState(null);

  // LOAD DATA
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("staff")) || [];
    setStaff(saved);
  }, []);

  // ADD + UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedRole = role.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedRole || trimmedPhone.length < 10) {
      alert("Enter valid details");
      return;
    }

    if (editId) {
      const updated = staff.map((s) =>
        s.id === editId
          ? { ...s, name: trimmedName, role: trimmedRole, phone: trimmedPhone }
          : s
      );

      setStaff(updated);
      localStorage.setItem("staff", JSON.stringify(updated));
      setEditId(null);

    } else {
      const newStaff = {
        id: Date.now(),
        name: trimmedName,
        role: trimmedRole,
        phone: trimmedPhone,
      };

      const updated = [...staff, newStaff];
      setStaff(updated);
      localStorage.setItem("staff", JSON.stringify(updated));

      // ✅ FIXED (this was unreachable before)
      window.dispatchEvent(new Event("dataUpdated"));
    }

    setName("");
    setRole("");
    setPhone("");
  };

  // DELETE
  const deleteStaff = (id) => {
    const updated = staff.filter((s) => s.id !== id);
    setStaff(updated);
    localStorage.setItem("staff", JSON.stringify(updated));
  };

  // EDIT
  const editStaff = (s) => {
    setName(s.name);
    setRole(s.role);
    setPhone(s.phone);
    setEditId(s.id);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Staff Management</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="flex gap-4 mb-6 flex-wrap">
        <input
          type="text"
          placeholder="Staff Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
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
            <th className="p-2">Role</th>
            <th className="p-2">Phone</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {staff.length === 0 ? (
            <tr>
              <td colSpan="4" className="p-4 text-center text-gray-500">
                No staff yet
              </td>
            </tr>
          ) : (
            staff.map((s) => (
              <tr key={s.id} className="text-center border-t">
                <td className="p-2">{s.name}</td>
                <td className="p-2">{s.role}</td>
                <td className="p-2">{s.phone}</td>
                <td className="p-2 space-x-2">
                  <button
                    onClick={() => editStaff(s)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteStaff(s.id)}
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