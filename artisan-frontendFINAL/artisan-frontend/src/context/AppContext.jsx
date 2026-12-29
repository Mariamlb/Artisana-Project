import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("artisana_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [conversations, setConversations] = useState({});

  // Set auth header on init
  useEffect(() => {
    const token = localStorage.getItem("artisana_token");
    if (token) api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }, []);

  /* ── AUTH ── */
  async function login(email, motDePasse) {
    const { data } = await api.post("/auth/login", { email, motDePasse });
    setUser(data);
    localStorage.setItem("artisana_user", JSON.stringify(data));
    localStorage.setItem("artisana_token", data.token);
    api.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
    return data;
  }

  async function register(form) {
    const { data } = await api.post("/auth/register", form);
    setUser(data);
    localStorage.setItem("artisana_user", JSON.stringify(data));
    localStorage.setItem("artisana_token", data.token);
    api.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
    return data;
  }

  function logout() {
    setUser(null);
    setCart([]);
    setFavorites([]);
    localStorage.removeItem("artisana_user");
    localStorage.removeItem("artisana_token");
    delete api.defaults.headers.common["Authorization"];
  }

  /* ── CART ── */
  function addToCart(product) {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  }
  function removeFromCart(id) { setCart(prev => prev.filter(i => i.id !== id)); }
  function changeQty(id, delta) {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  }
  function clearCart() { setCart([]); }
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  /* ── FAVORITES ── */
  function toggleFavorite(product) {
    setFavorites(prev =>
      prev.find(p => p.id === product.id)
        ? prev.filter(p => p.id !== product.id)
        : [...prev, product]
    );
  }
  function isFavorite(id) { return favorites.some(p => p.id === id); }

  /* ── MESSAGES ── */
  function sendMessage(artisan, text) {
    const msg = { from: "user", text, time: new Date().toISOString() };
    setConversations(prev => ({ ...prev, [artisan]: [...(prev[artisan] || []), msg] }));
    setTimeout(() => {
      const replies = [
        `Merci pour votre message ! Je suis ${artisan}, je vous réponds dès que possible.`,
        "Bonjour ! Merci de l'intérêt pour mes créations.",
        "Avec plaisir ! Cette pièce est faite à la main, livraison sous 5 jours.",
      ];
      const reply = { from: "artisan", text: replies[Math.floor(Math.random() * replies.length)], time: new Date().toISOString() };
      setConversations(prev => ({ ...prev, [artisan]: [...(prev[artisan] || []), reply] }));
    }, 1500);
  }
  function getConversation(artisan) { return conversations[artisan] || []; }
  function getUnreadCount() { return Object.values(conversations).flat().filter(m => m.from === "artisan").length; }

  return (
    <AppContext.Provider value={{
      user, login, register, logout,
      cart, addToCart, removeFromCart, changeQty, clearCart, cartCount,
      favorites, toggleFavorite, isFavorite,
      conversations, sendMessage, getConversation, getUnreadCount,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() { return useContext(AppContext); }
