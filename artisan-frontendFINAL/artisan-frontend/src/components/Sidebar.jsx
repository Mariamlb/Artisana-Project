import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  MessageCircle,
  Star,
  User,
  PlusCircle
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const styles = {
    sidebar: {
      width: "270px",
      height: "100vh",
      background: "#f3eade", // Qahwi fath bzaf (Beige artisanal)
      color: "#4a3b32", // Ktaba b 9ahwi fih l-bna texturé
      position: "fixed",
      left: 0,
      top: 0,
      padding: "2rem 1.5rem",
      display: "flex",
      flexDirection: "column",
      boxShadow: "4px 0 25px rgba(197, 109, 63, 0.05)",
      borderRight: "1px solid #e6dcd0",
      zIndex: 100,
    },
    logoContainer: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginBottom: "3.5rem",
    },
    logoCircle: {
      width: "80px",
      height: "80px",
      borderRadius: "50%",
      background: "transparent",
      border: "2px solid #c56d3f", 
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#c56d3f",
      fontWeight: "bold",
      fontSize: "14px",
      letterSpacing: "2px",
      marginBottom: "1rem",
    },
    brandName: {
      fontFamily: "Georgia, serif",
      fontSize: "1.4rem",
      fontWeight: "bold",
      color: "#c56d3f", // Terracotta
      textAlign: "center",
    },
    menuList: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: "0.5rem",
    },
    navLink: {
      textDecoration: "none",
      color: "inherit",
    },
    menuItem: (isActive) => ({
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "12px 16px",
      borderRadius: "14px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      backgroundColor: isActive ? "#c56d3f" : "transparent", 
      color: isActive ? "#ffffff" : "#5c4d42", // Hover / Text actif
      fontSize: "15px",
      fontWeight: isActive ? "600" : "400",
    }),
  };

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/artisan/dashboard" },
    { name: "Produits", icon: <Package size={20} />, path: "/artisan/produits" },
    { name: "Ajouter Produit", icon: <PlusCircle size={20} />, path: "/artisan/ajouter-produit" },
    { name: "Commandes", icon: <ShoppingCart size={20} />, path: "/artisan/commandes" },
    { name: "Messages", icon: <MessageCircle size={20} />, path: "/artisan/messages" },
    { name: "Avis", icon: <Star size={20} />, path: "/artisan/avis" },
    { name: "Profil", icon: <User size={20} />, path: "/artisan/profil" },
  ];

  return (
    <div style={styles.sidebar}>
      <style>{`
        .sidebar-item:hover {
          background-color: rgba(197, 109, 63, 0.1) !important;
          color: #c56d3f !important;
          transform: translateX(5px);
        }
      `}</style>

      {/* LOGO SECTION */}
      <div style={styles.logoContainer}>
        <div style={styles.logoCircle}>LOGO</div>
        <h1 style={styles.brandName}>Artisan Space</h1>
      </div>

      {/* MENU SECTION */}
      <nav>
        <ul style={styles.menuList}>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link to={item.path} key={item.name} style={styles.navLink}>
                <li 
                  className="sidebar-item" 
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

      {/* FOOTER SIDEBAR */}
      <div style={{ marginTop: "auto", fontSize: "10px", color: "#8c7e74", textAlign: "center", letterSpacing: "1px" }}>
        © 2026 L'HÉRITAGE MAROCAIN
      </div>
    </div>
  );
}