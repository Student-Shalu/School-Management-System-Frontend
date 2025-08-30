import React, { useState } from "react";
import Sidebar from "./componenet/layout/Sidebar";
import Header from "./componenet/layout/Header";
import { Routes, Route } from "react-router-dom";

const Dashboard = () => <h1 className="p-6">📊 Dashboard Page</h1>;
const Admission = () => <h1 className="p-6">🎓 Admission & Registration</h1>;
const Attendance = () => <h1 className="p-6">📝 Attendance Management</h1>;
const OnlineClasses = () => <h1 className="p-6">💻 Online Classes</h1>;
const OnlineExam = () => <h1 className="p-6">🧾 Online Exam</h1>;
const Finance = () => <h1 className="p-6">💰 Finance Overview</h1>;

const App = () => {
  const [sideBarCollapsed, setSideBarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500 ">
      <div className="flex h-screen overflow-hidden">
        <Sidebar collapsed={sideBarCollapsed} />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Header
            sideBarCollapsed={sideBarCollapsed}
            onToggleSidebar={() => setSideBarCollapsed(!sideBarCollapsed)}
          />

          <div className="flex-1 overflow-y-auto text-white">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/admission" element={<Admission />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/online-classes" element={<OnlineClasses />} />
              <Route path="/online-exam" element={<OnlineExam />} />
              <Route path="/finance" element={<Finance />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
