import React, { useState } from "react";
import Badge from "@mui/material/Badge";

const ProfileMenu = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div
      style={{ position: "relative", display: "flex", alignItems: "center" }}
    >
      <Badge
        color="success"
        variant="dot"
        overlap="circular"
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
      >
        <img
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt="profile"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            cursor: "pointer",
            border: "2px solid #f0f0f0",
          }}
          onClick={() => setShowMenu(!showMenu)}
        />
      </Badge>
      <div style={{ marginRight: "10px", textAlign: "right" }}>
        <div style={{ fontWeight: "600" }}>Pamela Cain</div>
        <div style={{ fontSize: "12px", color: "gray" }}>pamela@dyson.com</div>
      </div>

      {/* Dropdown */}
      {showMenu && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "50px",
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            width: "180px",
            zIndex: 100,
          }}
        >
          <div style={{ padding: "12px", cursor: "pointer" }}>Account</div>
          <div style={{ padding: "12px", cursor: "pointer" }}>Billing</div>
          <div style={{ padding: "12px", cursor: "pointer" }}>Settings</div>
          <div
            style={{
              padding: "12px",
              cursor: "pointer",
              color: "red",
              borderTop: "1px solid #eee",
            }}
          >
            Logout
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
