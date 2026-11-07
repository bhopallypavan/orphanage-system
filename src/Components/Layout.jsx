import { NavLink, Outlet } from "react-router-dom";
import { 
  FaTachometerAlt, 
  FaChild, 
  FaDonate, 
  FaUsers, 
  FaHandsHelping 
} from "react-icons/fa";

export default function Layout() {

  
  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white flex flex-col p-5">
        <h2 className="text-2xl font-bold mb-8">Orphanage</h2>

        <nav className="space-y-4">

          {/* Dashboard */}
          <NavLink
            to="/app/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded ${
                isActive ? "bg-blue-600" : "hover:bg-gray-700"
              }`
            }
          >
            <FaTachometerAlt /> Dashboard
          </NavLink>

          {/* Children */}
          <NavLink
            to="/app/children"
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded ${
                isActive ? "bg-blue-600" : "hover:bg-gray-700"
              }`
            }
          >
            <FaChild /> Children
          </NavLink>

          {/* Donors */}
          <NavLink
            to="/app/donors"
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded ${
                isActive ? "bg-blue-600" : "hover:bg-gray-700"
              }`
            }
          >
            <FaDonate /> Donors
          </NavLink>

          {/* Staff */}
          <NavLink
            to="/app/staff"
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded ${
                isActive ? "bg-blue-600" : "hover:bg-gray-700"
              }`
            }
          >
            <FaUsers /> Staff
          </NavLink>

          {/* Volunteers */}
          <NavLink
            to="/app/volunteers"
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded ${
                isActive ? "bg-blue-600" : "hover:bg-gray-700"
              }`
            }
          >
            <FaHandsHelping /> Volunteers
          </NavLink>

        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <Outlet />
      </div>

    </div>
  );
}