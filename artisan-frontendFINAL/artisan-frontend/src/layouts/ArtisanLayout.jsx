import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbarartisan";

export default function ArtisanLayout({ children }) {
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
    /* 🟢 Zdna l-class "artisan-body" hna bach t-7mi o trjje3 style dyalk n9i */
    <div className="artisan-body" style={styles.layout}>
      <Sidebar />
      <div style={styles.mainContent}>
        <Navbar />
        <div style={styles.container}>
          {children}
        </div>
      </div>
    </div>
  );
}