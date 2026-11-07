import { useState, useEffect } from "react";

export default function Donors() {
  const [donors, setDonors] = useState([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [editId, setEditId] = useState(null);

  // LOAD DATA
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("donors")) || [];
    setDonors(saved);
  }, []);

  // ADD + UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName || !amount || Number(amount) <= 0) {
      alert("Enter valid details");
      return;
    }

    if (editId) {
      const updated = donors.map((donor) =>
        donor.id === editId
          ? { ...donor, name: trimmedName, amount: Number(amount) }
          : donor
      );

      setDonors(updated);
      localStorage.setItem("donors", JSON.stringify(updated));
      setEditId(null);

    } else {
      const newDonor = {
        id: Date.now(),
        name: trimmedName,
        amount: Number(amount),
      };

      const updated = [...donors, newDonor];
      setDonors(updated);
      localStorage.setItem("donors", JSON.stringify(updated));

      // optional (for dashboard sync)
      window.dispatchEvent(new Event("dataUpdated"));
    }

    setName("");
    setAmount("");
  };

  // DELETE
  const deleteDonor = (id) => {
    const updated = donors.filter((donor) => donor.id !== id);
    setDonors(updated);
    localStorage.setItem("donors", JSON.stringify(updated));
  };

  // EDIT
  const editDonor = (donor) => {
    setName(donor.name);
    setAmount(donor.amount);
    setEditId(donor.id);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Donor Management</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Donor Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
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
            <th className="p-2">Amount</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {donors.length === 0 ? (
            <tr>
              <td colSpan="3" className="p-4 text-center text-gray-500">
                No donors yet
              </td>
            </tr>
          ) : (
            donors.map((donor) => (
              <tr key={donor.id} className="text-center border-t">
                <td className="p-2">{donor.name}</td>
                <td className="p-2">{donor.amount}</td>
                <td className="p-2 space-x-2">
                  <button
                    onClick={() => editDonor(donor)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteDonor(donor.id)}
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