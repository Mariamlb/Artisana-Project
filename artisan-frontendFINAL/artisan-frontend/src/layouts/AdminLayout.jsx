import SidebarAdmin from "../components/SidebarAdmin";
import Navbar from "../components/NavbarAdmin";

export default function AdminLayout({ children }) {
  const styles = {
    layout: {
      backgroundColor: "#fcf6f0", // Couleur sable exacte de image_e10ad6.jpg
      minHeight: "100vh",
      display: "flex",
    },
    mainContent: {
      marginLeft: "270px",
      padding: "2rem",
      width: "100%",
      boxSizing: "border-box",
    },
    container: {
      marginTop: "2rem",
    }
  };

  return (
    <div style={styles.layout}>
      <SidebarAdmin />
      <div style={styles.mainContent}>
        <Navbar />
        <div style={styles.container}>
          {children}
        </div>
      </div>
    </div>
  );
}