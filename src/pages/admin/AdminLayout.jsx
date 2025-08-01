import { useState } from "react";
import Sidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar - fixed */}
      <Sidebar sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main content */}
      <div
        className={`flex flex-col flex-1 transition-all duration-300`}
        style={{
          marginLeft: sidebarOpen ? "15rem" : "4rem", // 64px/20px equivalent
          width: `calc(100% - ${sidebarOpen ? "16rem" : "5rem"})`,
        }}
      >
        <AdminNavbar toggleSidebar={toggleSidebar} />
        <main className="flex-1 p-6 bg-gray-50 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
