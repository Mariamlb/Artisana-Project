import { LayoutDashboard, Users, ShoppingCart } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function SidebarAdmin() {
  const location = useLocation();

  const styles = {
    sidebar: {
      width: "270px",
      height: "100vh",
      background: "#f3eade", // Qahwi fath (Style Terre cuite claire)
      color: "#4a3b32",
      position: "fixed",
      left: 0,
      top: 0,
      padding: "2.5rem 1.5rem",
      display: "flex",
      flexDirection: "column",
      borderRight: "1px solid #e6dcd0",
      boxShadow: "4px 0 25px rgba(197, 109, 63, 0.05)",
    },
    logoSection: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginBottom: "3.5rem",
    },
    logoCircle: {
      width: "70px",
      height: "70px",
      borderRadius: "50%",
      background: "transparent",
      border: "2px solid #c56d3f",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#c56d3f",
      fontWeight: "bold",
      fontSize: "12px",
      letterSpacing: "2px",
      marginBottom: "1rem",
    },
    title: {
      fontFamily: "Georgia, serif",
      fontSize: "1.2rem",
      color: "#c56d3f", // Terracotta
      letterSpacing: "1px",
      margin: 0,
      fontWeight: "bold"
    },
    menuList: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: "0.6rem",
    },
    menuItem: (isActive) => ({
      display: "flex",
      alignItems: "center",
      gap: "14px",
      padding: "14px 18px",
      borderRadius: "16px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      backgroundColor: isActive ? "#c56d3f" : "transparent",
      color: isActive ? "#ffffff" : "#5c4d42",
      textDecoration: "none",
      fontSize: "15px",
      fontWeight: isActive ? "600" : "400",
    }),
  };

  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Artisans", path: "/admin/artisans", icon: <Users size={20} /> },
    { name: "Commandes", path: "/admin/commandes", icon: <ShoppingCart size={20} /> },
  ];

  return (
    <div style={styles.sidebar}>
      <style>{`
        .admin-nav-item:hover {
          background-color: rgba(197, 109, 63, 0.1) !important;
          color: #c56d3f !important;
          transform: translateX(4px);
        }
      `}</style>

      <div style={styles.logoSection}>
        <div style={styles.logoCircle}>LOGO</div>
        <h1 style={styles.title}>Admin Panel</h1>
      </div>

      <nav>
        <ul style={styles.menuList}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link to={item.path} key={item.name} style={{ textDecoration: "none" }}>
                <li 
                  className="admin-nav-item" 
                  style={styles.menuItem(isActive)}
                >
                  {item.icon}
                  {item.name}
                </li>
              </Link>
            );
          })}
        </ul>
      </nav>

      <div style={{ 
        marginTop: "auto", 
        textAlign: "center", 
        fontSize: "10px", 
        color: "#8c7e74", 
        letterSpacing: "1px",
        textTransform: "uppercase" 
      }}>
        Système de gestion artisanal
      </div>
    </div>
  );
}