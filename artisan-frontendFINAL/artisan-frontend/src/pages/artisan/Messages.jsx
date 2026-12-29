import React, { useState, useEffect } from "react";
import ArtisanLayout from "../../layouts/ArtisanLayout";
import { Mail, MessageCircle, Send } from "lucide-react";
import axios from "axios";
import "./Messages.css"; // Importation dial l-style l-jdid

export default function Messages() {
  const [conversations, setConversations] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  const fetchConversations = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8000/api/artisan/messages", {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (res.data && res.data.length > 0) {
        setConversations(res.data);
      } else {
        setConversations([
          { id: 1, client_nom: "Karim", aperçu: "Bonjour, est-il possible d'avoir ce tapis en 2x3m ?", heure: "10:30", lu: false },
          { id: 2, client_nom: "Laila", aperçu: "Merci pour l'envoi, le colis est bien arrivé !", heure: "Hier", lu: true }
        ]);
      }
    } catch (err) {
      console.error("Erreur convs:", err);
      setConversations([
        { id: 1, client_nom: "Karim", aperçu: "Bonjour, est-il possible d'avoir ce tapis en 2x3m ?", heure: "10:30", lu: false },
        { id: 2, client_nom: "Laila", aperçu: "Merci pour l'envoi, le colis est bien arrivé !", heure: "Hier", lu: true }
      ]);
    }
  };

  useEffect(() => { fetchConversations(); }, []);

  const openChat = async (conv) => {
    setActiveChat(conv);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8000/api/artisan/messages", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (Array.isArray(res.data)) {
        const filtered = res.data.filter(m => m.conversation_id === conv.id || m.id === conv.id);
        setMessages(filtered.length > 0 ? filtered : [
          { id: 1, expediteur: "client", texte: conv.aperçu, heure: conv.heure },
          { id: 2, expediteur: "artisan", texte: "Bonjour ! Oui bien sûr, c'est faisable sous 15 jours.", heure: "11:00" }
        ]);
      }
    } catch (err) {
      console.error("Erreur messages:", err);
      setMessages([
        { id: 1, expediteur: "client", texte: conv.aperçu, heure: conv.heure },
        { id: 2, expediteur: "artisan", texte: "Bonjour ! Oui bien sûr, c'est faisable sous 15 jours.", heure: "11:00" }
      ]);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(`http://localhost:8000/api/artisan/messages`, {
        conversation_id: activeChat.id,
        texte: newMessage
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessages([...messages, res.data]);
      setNewMessage("");
    } catch (err) {
      console.error("Erreur envoi message backend:", err);
      setMessages([...messages, { id: Date.now(), expediteur: "artisan", texte: newMessage, heure: "Maintenant" }]);
      setNewMessage("");
    }
  };

  return (
    <ArtisanLayout>
      <div className="mb-6">
        <h1 className="messages-title">Messages</h1>
        <p className="messages-subtitle">Discutez en direct avec vos acheteurs</p>
      </div>

      <div className="chat-container-box">
        
        {/* COLONNE GAUCHE : LISTE DES CHATS */}
        <div className="chat-sidebar-left">
          <div className="chat-sidebar-header">Discussions</div>
          {conversations.map((msg) => (
            <div 
              key={msg.id} 
              onClick={() => openChat(msg)}
              className={`conv-item-row ${activeChat?.id === msg.id ? "active-chat" : ""}`}
            >
              <div className="conv-item-left">
                <div className={`conv-icon-avatar ${msg.lu ? "read" : "unread"}`}>
                  {msg.lu ? <Mail size={18} /> : <MessageCircle size={18} />}
                </div>
                <div className="conv-details-text">
                  <h3 className={!msg.lu ? "unread-bold" : "read-normal"}>
                    {msg.client_nom}
                  </h3>
                  <p>{msg.aperçu || msg.texte}</p>
                </div>
              </div>
              <div className="conv-item-right">
                <span className="conv-time-stamp">{msg.heure || "12:00"}</span>
                {!msg.lu && <div className="unread-dot-indicator"></div>}
              </div>
            </div>
          ))}
        </div>

        {/* COLONNE DROITE : DISCUSSION OUVERTE */}
        <div className="chat-main-window-right">
          {activeChat ? (
            <>
              {/* Entête du chat */}
              <div className="chat-active-header">
                <div className="chat-avatar-letter">
                  {activeChat.client_nom ? activeChat.client_nom[0] : "C"}
                </div>
                <span className="chat-active-name">{activeChat.client_nom}</span>
              </div>

              {/* Zone des messages émis/reçus */}
              <div className="chat-messages-scroll-area">
                {messages.map((m) => {
                  const isArtisan = m.expediteur === "artisan" || m.role === "ARTISAN";
                  return (
                    <div key={m.id} className={`message-bubble-row ${isArtisan ? "artisan-row" : "client-row"}`}>
                      <div className={`msg-bubble ${isArtisan ? "artisan-bubble" : "client-bubble"}`}>
                        <p>{m.texte || m.message}</p>
                        <span className="msg-time-inside">
                          {m.heure || "Maintenant"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Input WhatsApp style form */}
              <form onSubmit={handleSendMessage} className="chat-input-form-bar">
                <input 
                  type="text" 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Écrivez votre réponse..." 
                  className="chat-input-field"
                />
                <button type="submit" className="chat-send-btn">
                  <Send size={18} />
                </button>
              </form>
            </>
          ) : (
            <div className="chat-empty-selection-state">
              <MessageCircle size={40} className="chat-empty-icon" />
              <p>Sélectionnez une discussion pour commencer à répondre</p>
            </div>
          )}
        </div>

      </div>
    </ArtisanLayout>
  );
}