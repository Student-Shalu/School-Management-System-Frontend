import React from "react";
import { Menu, Search } from "lucide-react";

const Header = ({ onToggleSidebar }) => {
  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 px-6 py-4 text-white">
      <div className="flex items-center justify-between">
        {/*left section*/}
        <div className="flex items-center space-x-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden md:block">
            <h1>Dashboard</h1>
          </div>
        </div>

        {/* center section */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search Anything"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 plackeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-ransparent transition-all"
            />
          </div>
        </div>

        {/* right section */}
        <div>
          <button className="bg-slate-800 p-3 rounded-xl">Login/Singup</button>
        </div>
      </div>
    </div>
  );
};

export default Header;
