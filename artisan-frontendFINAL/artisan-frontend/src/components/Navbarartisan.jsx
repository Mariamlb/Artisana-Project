import React, { useEffect, useState } from "react";
import { Bell, User } from "lucide-react";

export default function Navbar() {
  const [user, setUser] = useState({ nom: "", prenom: "", email: "", photo: "" });

  useEffect(() => {
    const updateNavbar = () => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) setUser(JSON.parse(storedUser));
    };

    window.addEventListener("storage", updateNavbar);
    updateNavbar(); // Chargement lowl
    return () => window.removeEventListener("storage", updateNavbar);
  }, []);

  return (
    <div className="bg-white p-5 rounded-[24px] flex justify-end items-center shadow-sm border border-[#f0ece8]">
      <div className="flex items-center gap-6">
        <div className="relative text-[#c56d3f]"><Bell size={22} /><span className="absolute -top-1 -right-1 w-2 h-2 bg-[#c56d3f] rounded-full border border-white"></span></div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <h2 className="font-bold text-sm">{user.prenom} {user.nom}</h2>
            <p className="text-xs text-[#8a8478]">{user.email}</p>
          </div>
          <div className="w-11 h-11 rounded-full border-2 border-[#c56d3f] overflow-hidden flex items-center justify-center bg-[#fcf6f0]">
            {user.photo ? <img src={user.photo} alt="Profil" className="w-full h-full object-cover" /> : <User size={22} className="text-[#8a8478]" />}
          </div>
        </div>
      </div>
    </div>
  );
}