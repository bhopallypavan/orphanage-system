import { useState, useEffect } from "react";

export default function Volunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [name, setName] = useState("");
  const [skill, setSkill] = useState("");
  const [editId, setEditId] = useState(null);

  // LOAD DATA
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("volunteers")) || [];
    setVolunteers(saved);
  }, []);

  // ADD + UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedSkill = skill.trim();

    if (!trimmedName || !trimmedSkill) {
      alert("Enter valid details");
      return;
    }

    if (editId) {
      const updated = volunteers.map((v) =>
        v.id === editId
          ? { ...v, name: trimmedName, skill: trimmedSkill }
          : v
      );

      setVolunteers(updated);
      localStorage.setItem("volunteers", JSON.stringify(updated));
      setEditId(null);

    } else {
      const newVolunteer = {
        id: Date.now(),
        name: trimmedName,
        skill: trimmedSkill,
      };

      const updated = [...volunteers, newVolunteer];
      setVolunteers(updated);
      localStorage.setItem("volunteers", JSON.stringify(updated));
    }

    // 🔥 keep dashboard in sync
    window.dispatchEvent(new Event("dataUpdated"));

    setName("");
    setSkill("");
  };

  // DELETE
  const deleteVolunteer = (id) => {
    const updated = volunteers.filter((v) => v.id !== id);
    setVolunteers(updated);
    localStorage.setItem("volunteers", JSON.stringify(updated));

    window.dispatchEvent(new Event("dataUpdated"));
  };

  // EDIT
  const editVolunteer = (v) => {
    setName(v.name);
    setSkill(v.skill);
    setEditId(v.id);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Volunteers Management
      </h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Volunteer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <input
          type="text"
          placeholder="Skill"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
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
            <th className="p-2">Skill</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {volunteers.length === 0 ? (
            <tr>
              <td colSpan="3" className="p-4 text-center text-gray-500">
                No volunteers yet
              </td>
            </tr>
          ) : (
            volunteers.map((v) => (
              <tr key={v.id} className="text-center border-t">
                <td className="p-2">{v.name}</td>
                <td className="p-2">{v.skill}</td>
                <td className="p-2 space-x-2">

                  <button
                    onClick={() => editVolunteer(v)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteVolunteer(v.id)}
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