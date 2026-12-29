import { BrowserRouter, Routes, Route } from "react-router-dom";

// 🔵 IMPORTS LES COMPONENTS & PAGES DIALHA (CLIENT / VITRINE)
import Navbar from '../components/Navbar';
import HomePage from '../pages/HomePage';
import CartPage from '../pages/CartPage';
import FavoritesPage from '../pages/FavoritesPage';
import MessagesPage from '../pages/MessagePage';
import PaymentPage from '../pages/PaymentPage';
import LivreurPage from '../pages/LivreurPage';
import ClientLogin from '../pages/client/ClientLogin';
import ClientDashboard from '../pages/client/ClientDashboard';

// 🟢 IMPORTS LES PAGES DIALK NTA (AUTH / ARTISAN / ADMIN)
import LoginAdmin from "../pages/auth/LoginAdmin";
import LoginArtisan from "../pages/auth/LoginArtisan";
import RegisterArtisan from "../pages/auth/RegisterArtisan";
import Dashboard from "../pages/artisan/Dashboard";
import Produits from "../pages/artisan/Produits";
import AjouterProduit from "../pages/artisan/AjouterProduit";
import ModifierProduit from '../pages/artisan/ModifierProduit'; 
import Commandes from "../pages/artisan/Commandes";
import Messages from "../pages/artisan/Messages";
import Avis from "../pages/artisan/Avis";
import Profil from "../pages/artisan/Profil";
import DashboardAdmin from "../pages/admin/DashboardAdmin";
import Artisans from "../pages/admin/Artisans";
import CommandesAdmin from "../pages/admin/CommandesAdmin";

// 🔵 Le composant Layout dialha (Mghllof b `.client-body` bash style dyalha may-khssrch lik d-dashboard)
const LayoutWithNavbar = ({ children }) => (
  <div className="client-body">
    <Navbar />
    {children}
  </div>
);

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ─── 🔵 ROUTES DIAL VITRINE / CLIENT (DIALHA) ────────────────── */}
        {/* 🚨 HA HIYA "/" L-WA7DA LI KAYNA FL-APP HYYA HOMEPAGE DIALHA */}
        <Route path="/" element={<LayoutWithNavbar><HomePage /></LayoutWithNavbar>} />
        
        <Route path="/cart" element={<LayoutWithNavbar><CartPage /></LayoutWithNavbar>} />
        <Route path="/payment" element={<LayoutWithNavbar><PaymentPage /></LayoutWithNavbar>} />
        <Route path="/favorites" element={<LayoutWithNavbar><FavoritesPage /></LayoutWithNavbar>} />
        <Route path="/messages" element={<LayoutWithNavbar><MessagesPage /></LayoutWithNavbar>} />
        
        {/* Pages Client sans Navbar (Dima mghlfin b .client-body) */}
        <Route path="/client/login" element={<div className="client-body"><ClientLogin /></div>} />
        <Route path="/client" element={<div className="client-body"><ClientDashboard /></div>} />
        <Route path="/livreur" element={<div className="client-body"><LivreurPage /></div>} />


        {/* ─── 🟢 ROUTES DIAL L-ARTISAN & ADMIN (DIALK NTA) ────────────── */}
        {/* Auth routes */}
        <Route path="/artisan/login" element={<LoginArtisan />} /> {/* 👈 N-login dial l-artisan bddlnah l /artisan */}
        <Route path="/register-artisan" element={<RegisterArtisan />} />
        <Route path="/admin/login" element={<LoginAdmin />} />

        {/* Artisan Dashboard Espace */}
        <Route path="/artisan/dashboard" element={<Dashboard />} />
        <Route path="/artisan/produits" element={<Produits />} />
        <Route path="/artisan/ajouter-produit" element={<AjouterProduit />} />
        <Route path="/artisan/modifier-produit/:id" element={<ModifierProduit />} />
        <Route path="/artisan/commandes" element={<Commandes />} />
        <Route path="/artisan/messages" element={<Messages />} />
        <Route path="/artisan/avis" element={<Avis />} />
        <Route path="/artisan/profil" element={<Profil />} />

        {/* Admin Dashboard Espace */}
        <Route path="/admin/dashboard" element={<DashboardAdmin />} />
        <Route path="/admin/artisans" element={<Artisans />} />
        <Route path="/admin/commandes" element={<CommandesAdmin />} />
      </Routes>
    </BrowserRouter>
  );
}