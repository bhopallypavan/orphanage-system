import React,{ useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  // 🔹 State
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");


  useEffect(() => {
    const existing = localStorage.getItem("users");

    if (!existing) {
      const users = [
        {username:"admin", password: "1234", role:"admin"},
        {username:"staff1", password: "1234", role:"staff"},
        {username:"donor1", password: "1234", role:"donor"},
        {username:"volunteer", password: "1234", role:"volunteer"}
      ];

      localStorage.setItem("users",JSON.stringify(users));

    }
  },[]);


  // 🔹 Navigation
  const navigate = useNavigate();

  // 🔹 Handle Login
  const handleLogin = (e) => {
    e.preventDefault();

    // Validation
    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    // Check credentials
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      setError("");
      navigate("/app/dashboard");
    }else{
      setError("Invalid credentials");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">

      <div className="flex w-[800px] h-[450px] bg-white shadow-lg rounded-2xl overflow-hidden">

        {/* 🔹 Left Image */}
        <div className="w-1/2">
          <img
            src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800"
            alt="orphanage"
            className="h-full w-full object-cover"
          />
        </div>

        {/* 🔹 Right Form */}
        <div className="w-1/2 flex flex-col justify-center p-8">

          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            Orphanage Login
          </h2>

          {/* 🔴 Error Message */}
          {error && (
            <p className="text-red-500 text-sm mb-3">{error}</p>
          )}

          <form onSubmit={handleLogin} className="space-y-4">

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Login
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}