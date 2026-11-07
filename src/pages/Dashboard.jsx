import React, { useState, useEffect } from "react";
import useAuth from "../hooks/useAuth";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function Dashboard() {
  // ✅ useAuth instead of localStorage
  const { user, hasRole } = useAuth();

  const [childrenCount, setChildrenCount] = useState(0);
  const [staffCount, setStaffCount] = useState(0);
  const [volunteerCount, setVolunteerCount] = useState(0);
  const [donorCount, setDonorCount] = useState(0);

  const getData = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  };

  useEffect(() => {
    const loadData = () => {
      setChildrenCount(getData("children").length);
      setStaffCount(getData("staff").length);
      setVolunteerCount(getData("volunteers").length);
      setDonorCount(getData("donors").length);
    };

    loadData();
    window.addEventListener("dataUpdated", loadData);

    return () => {
      window.removeEventListener("dataUpdated", loadData);
    };
  }, []);

  const data = [
    { name: "Children", value: childrenCount },
    { name: "Staff", value: staffCount },
    { name: "Volunteers", value: volunteerCount },
    { name: "Donors", value: donorCount },
  ];

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

  return (
    <>
      {/* Navbar */}
      <div className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold">
          Dashboard ({user?.role})
        </h1>

        <button
          onClick={() => {
            localStorage.removeItem("currentUser");
            window.location.href = "/";
          }}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* 🔵 ADMIN DASHBOARD */}
      {hasRole("admin") && (
        <>
          <div className="p-6 grid grid-cols-4 gap-6">
            <Card title="Total Children" value={childrenCount} />
            <Card title="Total Donors" value={donorCount} />
            <Card title="Staff Members" value={staffCount} />
            <Card title="Total Volunteers" value={volunteerCount} />
          </div>

          <div className="p-6 grid grid-cols-2 gap-6">
            {/* Bar Chart */}
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-lg font-semibold mb-4">Overview</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-lg font-semibold mb-4">Distribution</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={data} dataKey="value" outerRadius={100} label>
                    {data.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}

      {/* 🟢 STAFF DASHBOARD */}
      {hasRole("staff") && (
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">
            Children Overview
          </h2>
          <Card title="Total Children" value={childrenCount} />
        </div>
      )}

      {/* 🟡 DONOR DASHBOARD */}
      {hasRole("donor") && (
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">
            Donation Summary
          </h2>
          <Card title="Total Donors" value={donorCount} />
        </div>
      )}

      {/* 🟣 VOLUNTEER DASHBOARD */}
      {hasRole("volunteer") && (
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">
            Volunteer Overview
          </h2>
          <Card title="Total Volunteers" value={volunteerCount} />
        </div>
      )}
    </>
  );
}

// ✅ Card Component
function Card({ title, value }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h3 className="text-gray-500">{title}</h3>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

export default Dashboard;