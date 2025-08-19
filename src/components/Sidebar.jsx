// Sidebar.js
import React from "react";
import {
  Home,
  Users,
  BarChart2,
  FileText,
  Settings,
  LogOut,
  PhoneCall,
  Package,
  Folder,
  CircleCheck,
} from "lucide-react";
import Round from '../assets/round.png'

const Sidebar = () => {
  const topMenuItems = [
    { icon: <Home size={20} />, label: "Dashboard" },
    { icon: <Users size={20} />, label: "Leads" },
    { icon: <PhoneCall size={20} />, label: "Calls" },
    { icon: <FileText size={20} />, label: "Documents" },
    { icon: <Package size={20} />, label: "Packages" },
    { icon: <BarChart2 size={20} />, label: "Analytics" },
    { icon: <FileText size={20} />, label: "Reports" },
    { icon: <Settings size={20} />, label: "Settings" },
    { icon: <LogOut size={20} />, label: "Logout" },
  ];

  const bottomMenuItems = [
    { icon: <CircleCheck size={20} />, label: "Completed" },
    { icon: <Folder size={20} />, label: "Files" },
  ];

  return (
    <div
      style={{
        width: "60px",
        background: "#fff",
        borderRight: "1px solid #e5e7eb",
        padding: "10px 0",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between", // keeps top & bottom apart
        alignItems: "center",
      }}
    >
      <img style={{width:"50px",height:"50px"}} src={Round} alt="" />
      {/* Top Icons */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" ,marginBottom:"280px"}}>
        {topMenuItems.map((item, index) => (
          <div key={index} style={{ cursor: "pointer", color: "#374151" }}>
            {item.icon}
          </div>
        ))}
      </div>

      {/* Bottom Icons */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {bottomMenuItems.map((item, index) => (
          <div key={index} style={{ cursor: "pointer", color: "#374151" }}>
            {item.icon}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
