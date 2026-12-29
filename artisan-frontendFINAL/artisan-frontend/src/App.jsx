import React from "react";
import AppRouter from "./router/AppRouter";

// 🔵 1. Importi l-Provider dialha (Checki s-smya dl ficher exact f dossier context)
import { AppProvider } from "./context/AppContext"; 

export default function App() {
  return (
    // 🔵 2. Wrap l-AppRouter b l-Provider bash l-Navbar tl9a 'cartCount' dialha
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}