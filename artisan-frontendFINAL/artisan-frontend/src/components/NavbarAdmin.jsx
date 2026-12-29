import React, { useEffect, useState } from "react";
import { Bell, User } from "lucide-react";

export default function NavbarAdmin() {
  const [admin, setAdmin] = useState({ nom: "Admin", prenom: "", email: "admin@artisanat.ma" });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed.role === "admin" || parsed.email?.includes("admin")) {
          setAdmin(parsed);
        }
      } catch (e) {
        console.error("Erreur parse admin:", e);
      }
    }
  }, []);

  const styles = {
    container: {
      background: "#ffffff",
      padding: "1.25rem",
      borderRadius: "24px",
      display: "flex",
      justifyContent: "flex-end", // Kolchi m9ad 3la l-geman nican
      alignItems: "center",
      boxShadow: "0 10px 30px rgba(197, 109, 63, 0.05)",
      border: "1px solid #f0ece8",
    },
    iconWrapper: {
      position: "relative",
      cursor: "pointer",
      color: "#c56d3f", // Terracotta dyal l-style
    },
    profileName: {
      fontFamily: "Georgia, serif",
      fontSize: "16px",
      fontWeight: "bold",
      color: "#1a1a1a",
      margin: 0,
    },
    profileEmail: {
      fontSize: "12px",
      color: "#8a8478",
      margin: 0,
    },
    avatarWrapper: {
      width: "44px",
      height: "44px",
      borderRadius: "50%",
      border: "2px solid #c56d3f", 
      padding: "2px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#fcf6f0",
      overflow: "hidden"
    }
  };

  return (
    <div style={styles.container}>
      <div className="flex items-center gap-6">
        {/* Notifications Admin */}
        <div style={styles.iconWrapper}>
          <Bell size={22} />
          <span style={{
            position: "absolute",
            top: -2,
            right: -2,
            width: "8px",
            height: "8px",
            background: "#c56d3f",
            borderRadius: "50%",
            border: "2px solid white"
          }}></span>
        </div>

        {/* Profil Admin */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <h2 style={styles.profileName}>{admin.prenom || "Admin"} {admin.nom}</h2>
            <p style={styles.profileEmail}>{admin.email}</p>
          </div>
          
          {/* 🟢 Admin Icon khawya dyal Facebook style */}
          <div style={styles.avatarWrapper}>
            <User size={22} className="text-[#8a8478]" />
          </div>
        </div>
      </div>
    </div>
  );
}