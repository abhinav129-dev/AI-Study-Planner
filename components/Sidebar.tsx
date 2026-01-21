"use client";

import { motion } from "framer-motion";

type Tab = "planner" | "resources" | "history" | "settings";

type SidebarProps = {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
};

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const baseBtn =
    "text-left px-3 py-2 rounded-lg transition flex items-center gap-2 text-sm font-semibold";

  const inactive =
    "text-gray-700 hover:bg-gray-100 hover:text-black";

  const active =
    "bg-blue-600 text-white font-bold shadow";

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="hidden md:flex md:flex-col w-64 bg-white rounded-2xl shadow-lg p-4 border border-gray-200"
    >
      {/* Brand */}
      <div className="mb-6">
        <h2
          className="text-xl font-extrabold text-black"
          style={{ fontFamily: "Times New Roman, serif" }}
        >
          AI Study Planner
        </h2>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        <button
          onClick={() => setActiveTab("planner")}
          className={`${baseBtn} ${
            activeTab === "planner" ? active : inactive
          }`}
        >
          📘 Planner
        </button>

        <button
          onClick={() => setActiveTab("resources")}
          className={`${baseBtn} ${
            activeTab === "resources" ? active : inactive
          }`}
        >
          🔗 Resources
        </button>

        <button
          onClick={() => setActiveTab("history")}
          className={`${baseBtn} ${
            activeTab === "history" ? active : inactive
          }`}
        >
          🕘 History
        </button>

        <button
          onClick={() => setActiveTab("settings")}
          className={`${baseBtn} ${
            activeTab === "settings" ? active : inactive
          }`}
        >
          ⚙️ Settings
        </button>
      </nav>

      {/* Footer */}
      <div className="mt-auto text-xs text-gray-500">
        Built with Next.js, Groq & Vercel AI SDK
      </div>
    </motion.aside>
  );
}
