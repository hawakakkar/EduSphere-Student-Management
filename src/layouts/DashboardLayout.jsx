import { useState } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Header from "../components/dashboard/Header1";

const DashboardLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="relative min-h-screen">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <main
        className={`min-h-screen border-l border-[#cbd5e1] transition-all duration-500 ${
          isSidebarOpen ? "ml-[240px]" : "ml-[115px]"
        }`}
      >
        <Header />
        <div className="p-5">{children}</div>
      </main>
    </div>
  );
};

export default DashboardLayout;
