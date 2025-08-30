import { ChevronDown, LayoutDashboard } from "lucide-react";
import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const MenuItems = [
  {
    id: "Dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
    path: "/",   // 👈 Added path
  },
  {
    id: "Student Management",
    label: "Student Management",
    submenu: [
      { id: "a", label: "Admission and Registration", path: "/admission" },
      { id: "b", label: "Attendance Management", path: "/attendance" },
      { id: "c", label: "Online Classes", path: "/online-classes" },
      { id: "d", label: "Online Exam", path: "/online-exam" },
    ],
  },
  {
    id: "Finance",
    label: "Finance",
    submenu: [
      { id: "a", label: "Fee Collection and Management", path: "/finance" },
    ],
  },
];

const Sidebar = ({ collapsed = false }) => {
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (id) => {
    setOpenMenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      className={`transition-all duration-300 text-white ${
        collapsed ? "w-20" : "w-72"
      } bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col relative z-10`}
    >
      {/* Logo */}
      <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
        <h1 className="font-bold">LOGO</h1>
      </div>

      {/* Menu */}
      <nav className="p-3">
        {MenuItems.map((item) => (
          <div key={item.id} className="mb-2">
            {/* Main Menu */}
            <button
              onClick={() => item.submenu && toggleMenu(item.id)}
              className="w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 hover:bg-slate-200/60 dark:hover:bg-slate-700/50"
            >
              <div className="flex items-center space-x-3">
                {item.icon && <item.icon className="w-5 h-5" />}
                <span className="font-medium ml-2">{item.label}</span>
              </div>
              {item.submenu && (
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openMenus[item.id] ? "rotate-180" : ""
                  }`}
                />
              )}
            </button>

            {/* Submenu */}
            {item.submenu && openMenus[item.id] && (
              <div className="ml-8 mt-2 space-y-1">
                {item.submenu.map((subitem) => (
                  <NavLink
                    key={subitem.id}
                    to={subitem.path}
                    className={({ isActive }) =>
                      `block w-full text-left px-2 py-1 text-sm rounded-md ${
                        isActive
                          ? "bg-blue-500 text-white"
                          : "hover:bg-slate-200/60 dark:hover:bg-slate-700/50"
                      }`
                    }
                  >
                    {subitem.label}
                  </NavLink>
                ))}
              </div>
            )}

            {/* Direct link if no submenu */}
            {!item.submenu && item.path && (
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `block w-full text-left px-3 py-2 text-sm rounded-md ${
                    isActive
                      ? "bg-blue-500 text-white"
                      : "hover:bg-slate-200/60 dark:hover:bg-slate-700/50"
                  }`
                }
              >
                {item.label}
              </NavLink>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
