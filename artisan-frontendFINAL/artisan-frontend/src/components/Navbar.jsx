import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { cartCount, favorites, user, logout } = useApp();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const goToSection = (id) => {
    if (window.location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior:"smooth", block:"start" });
    }
    setMenuOpen(false);
  };

  return (
<header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
  <div className="navbar__inner">
    
    <div
      className="navbar__logo"
      onClick={() => navigate("/")}
      style={{ cursor: "pointer" }}
    >
      <span className="navbar__logo-text">
        <em>Artisana</em>
        <small>Fait à la main</small>
      </span>
    </div>

    <nav className={`navbar__nav ${menuOpen ? "navbar__nav--open" : ""}`}>
      
      <span className="navbar__link" onClick={() => goToSection("accueil")}>
        <i className="fa-solid fa-house" style={{ marginRight: "5px" }}></i>
        Accueil
      </span>

      <span className="navbar__link" onClick={() => goToSection("produits")}>
        <i className="fa-solid fa-store" style={{ marginRight: "5px" }}></i>
        Produits
      </span>

      <span className="navbar__link" onClick={() => goToSection("about")}>
        <i className="fa-solid fa-circle-info" style={{ marginRight: "5px" }}></i>
        About
      </span>

      <span className="navbar__link" onClick={() => goToSection("contact")}>
        <i className="fa-solid fa-envelope" style={{ marginRight: "5px" }}></i>
        Contact
      </span>

      {user ? (
        <>
          {/* Espace selon utilisateur */}
          <span
            className="navbar__link navbar__link--btn"
            onClick={() => navigate("/client")}
          >
            <i className="fa-solid fa-user" style={{ marginRight: "5px" }}></i>
            {user.prenom}
          </span>

          {/* Déconnexion unique */}
          <span
            className="navbar__link"
            style={{
              cursor: "pointer",
              color: "white",
              fontSize: ".82rem"
            }}
            onClick={() => {
              logout();
              navigate("/");
            }}
          >
            <i
              className="fa-solid fa-right-from-bracket"
              style={{ marginRight: "5px",color:"white" }}
            ></i>
            Déconnexion
          </span>
        </>
      ) : (
        <>
          {/* Espace Client */}
          <span
            className="navbar__link navbar__link--btn"
            onClick={() => navigate("/client/login")}
          >
            <i
              className="fa-solid fa-user"
              style={{ marginRight: "5px" }}
            ></i>
            Espace Client
          </span>

          {/* Espace Artisan */}
          <span
            className="navbar__link navbar__link--btn"
            onClick={() => navigate("/artisan/login")}
          >
            <i
              className="fa-solid fa-hammer"
              style={{ marginRight: "5px" }}
            ></i>
            Espace Artisan
          </span>

          {/* Espace Admin */}
          <span
            className="navbar__link navbar__link--btn"
            onClick={() => navigate("/admin/login")}
          >
            <i
              className="fa-solid fa-user-shield"
              style={{ marginRight: "5px" }}
            ></i>
            Espace Admin
          </span>
        </>
      )}
    </nav>

        <div className="navbar__actions">
          <button className="navbar__btn navbar__cart" onClick={() => navigate("/cart")} title="Panier">
            <i className="fa-solid fa-bag-shopping" style={{fontSize:"18px"}}></i>
            {cartCount > 0 && <span className="navbar__badge">{cartCount}</span>}
          </button>
          <button className="navbar__btn" onClick={() => navigate("/favorites")} title="Favoris" style={{ position:"relative" }}>
            <i className="fa-solid fa-heart" style={{fontSize:"18px"}}></i>
            {favorites.length > 0 && <span className="navbar__badge" style={{ background:"var(--clay)" }}>{favorites.length}</span>}
          </button>
          <button className="navbar__btn" onClick={() => navigate("/messages")} title="Messages">
            <i className="fa-solid fa-comment-dots" style={{fontSize:"18px"}}></i>
          </button>
          <button className={`navbar__hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}