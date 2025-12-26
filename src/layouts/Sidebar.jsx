import React from "react";

// Using lucide-react for icons. You would need to install it:
// npm install lucide-react
// Or you can replace these with your own SVGs.
import {
  LayoutDashboard,
  Mail,
  Globe,
  Database,
  Link2,
  Settings,
  LogOut,
  ChevronsLeft,
  ChevronsRight,
  Menu,
  X,
} from "lucide-react";
import { useNavigate } from "react-router";

// --- Sidebar Component ---
const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, active: true },
    { name: "Email Search", icon: Mail, active: false },
    { name: "Domain Search", icon: Globe, active: false },
    { name: "Database Search", icon: Database, active: false },
    { name: "Social URL Search", icon: Link2, active: false },
  ];
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <>
      {/* Mobile Sidebar Toggle Button */}
      <button
        className={`
         md:hidden fixed top-4 z-20 p-2 bg-white text-gray-800 rounded-md 
         transition-all duration-300
         ${isSidebarOpen ? "left-[200px]" : "left-4"}
  `}
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static md:translate-x-0
          inset-y-0 left-0 z-10
          flex flex-col
          bg-white text-gray-800
          transition-all duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          ${isSidebarOpen ? "w-64" : "w-0 md:w-20"}
        `}
      >
        {/* Logo and Toggle */}
        <div className="flex items-center justify-between p-4 h-16 border-b border-gray-700">
          <img
            src="/image 2.jpg" // <-- Change to your actual image name
            alt="UPTOSKILLS Logo"
            className={`
            w-32 transition-opacity duration-300
            ${isSidebarOpen ? "opacity-100" : "opacity-0"}
            ${!isSidebarOpen && "hidden"}
  `}
          />

          {/* Desktop Toggle Button */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="hidden md:block p-1 rounded-full text-gray-400 hover:bg-gray-700"
          >
            {isSidebarOpen ? (
              <ChevronsLeft size={20} />
            ) : (
              <ChevronsRight size={20} />
            )}
          </button>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 p-4 mt-4">
          <img
            src="https://placehold.co/40x40/60A5FA/FFF?text=D"
            alt="User Avatar"
            className="w-10 h-10 rounded-full"
          />
          <div
            className={`
              transition-opacity duration-300
              ${isSidebarOpen ? "opacity-100" : "opacity-0"}
              ${!isSidebarOpen && "hidden"}
            `}
          >
            <span className="block font-semibold text-sm text-gray-700">
              Devansh sharma
            </span>
            <span className="block text-xs text-gray-700">
              devanshsharma9280@gmail.com
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.name}
              href="#"
              className={`
                flex items-center p-3 rounded-lg
                text-sm font-medium
                transition-colors duration-200 
                ${
                  item.active
                    ? " text-gray-800"
                    : "text-gray-800 hover:bg-gray-700 hover:text-white "
                }
                ${isSidebarOpen ? "justify-start" : "justify-center"}
              `}
            >
              <item.icon
                size={20}
                className={`
                  flex-shrink-0
                  ${isSidebarOpen ? "mr-3" : "mr-0"}
                  ${!isSidebarOpen ? "hidden md:block" : ""}
  `}
              />
              <span
                className={`
                  transition-opacity duration-300
                  ${isSidebarOpen ? "opacity-100" : "opacity-0"}
                  ${!isSidebarOpen && "hidden"}
                `}
              >
                {item.name}
              </span>
            </a>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-2 border-t border-gray-700">
          <a
            href="#"
            className={`
              flex items-center p-3 rounded-lg
              text-sm font-medium text-gray-800
              hover:bg-gray-700 hover:text-white
              ${isSidebarOpen ? "justify-start" : "justify-center"}
            `}
          >
            <Settings
              size={20}
              className={`
              flex-shrink-0
              ${isSidebarOpen ? "mr-3" : "hidden md:block"}
    `}
            />
            <span
              className={`
                transition-opacity duration-300
                ${isSidebarOpen ? "opacity-100" : "opacity-0"}
                ${!isSidebarOpen && "hidden"}
              `}
            >
              Settings
            </span>
          </a>
          <button
            onClick={handleLogout}
            href="#"
            className={`
              flex items-center p-6 rounded-lg
              text-sm font-medium text-gray-800
              hover:bg-gray-700 hover:text-white
              ${isSidebarOpen ? "justify-start" : "justify-center"}
              
            `}
          >
            <LogOut
              size={20}
              className={`flex-shrink-0 ${
                isSidebarOpen ? "mr-3" : "hidden md:block"
              }`}
            />

            <spam
              className={`
                transition-opacity duration-300
                ${isSidebarOpen ? "opacity-100" : "opacity-0"}
                ${!isSidebarOpen && "hidden"}
              `}
            >
              Logout
            </spam>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
