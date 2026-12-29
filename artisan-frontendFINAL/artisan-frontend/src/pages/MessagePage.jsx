import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import api from '../services/api';
import './MessagePage.css';

const ARTISANS_META = {
  'Fatima Benali':    { avatar:'https://i.pravatar.cc/150?img=47', city:'Fès',         specialty:'Poterie',      id:2 },
  'Hassan Ouchikh':   { avatar:'https://i.pravatar.cc/150?img=11', city:'Marrakech',   specialty:'Tissage',      id:3 },
  'Khadija Ifergan':  { avatar:'https://i.pravatar.cc/150?img=45', city:'Agadir',      specialty:'Bijoux',       id:4 },
  'Mohammed Ziani':   { avatar:'https://i.pravatar.cc/150?img=15', city:'Fès',         specialty:'Maroquinerie', id:5 },
  'Youssef Semlali':  { avatar:'https://i.pravatar.cc/150?img=12', city:'Rabat',       specialty:'Bois sculpté', id:6 },
  'Aicha Bensouda':   { avatar:'https://i.pravatar.cc/150?img=44', city:'Casablanca',  specialty:'Zellige',      id:7 },
};

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString('fr-MA', { hour:'2-digit', minute:'2-digit' });
}

export default function MessagesPage() {
  const { user, conversations, sendMessage: sendLocal, getConversation } = useApp();
  const [activeArtisan, setActiveArtisan] = useState(null);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  const ALL_ARTISANS = Object.keys(ARTISANS_META);
  const artisansWithConvos = ALL_ARTISANS.filter(a => (conversations[a] || []).length > 0);
  const artisansNoConvo    = ALL_ARTISANS.filter(a => !(conversations[a] || []).length);
  const activeMessages = activeArtisan ? getConversation(activeArtisan) : [];
  const activeMeta     = activeArtisan ? ARTISANS_META[activeArtisan] : null;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior:'smooth' });
  }, [activeMessages]);

  async function handleSend() {
    if (!input.trim() || !activeArtisan) return;
    const text = input.trim();
    setInput('');
    setSending(true);

    // Envoyer localement pour affichage immédiat
    sendLocal(activeArtisan, text);

    // Envoyer au backend si connecté
    if (user && activeMeta?.id) {
      try {
        await api.post('/messages', {
          id_destinataire: activeMeta.id,
          contenu: text,
          sujet: `Message concernant votre boutique`,
        });
      } catch {}
    }

    setSending(false);
    setTyping(true);
    setTimeout(() => setTyping(false), 1800);
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  }

  const QUICK_REPLIES = [
    'Bonjour, est-ce que cet article est disponible ?',
    'Puis-je personnaliser les couleurs ?',
    'Quel est le délai de livraison ?',
    'Proposez-vous des réductions pour plusieurs achats ?',
  ];

  return (
    <div className="msg-page">
      <aside className="msg-sidebar">
        <div className="msg-sidebar__header">
          <p className="msg-sidebar__eyebrow">
            <i className="fa-solid fa-comments" style={{marginRight:"6px"}}></i>Messagerie
          </p>
          <h2 className="msg-sidebar__title">Vos conversations</h2>
          {!user && (
            <p style={{fontSize:".75rem",color:"#e67e22",background:"rgba(230,126,34,0.1)",padding:"6px 10px",borderRadius:"8px",marginTop:"8px"}}>
              <i className="fa-solid fa-triangle-exclamation" style={{marginRight:"4px"}}></i>
              Connectez-vous pour sauvegarder vos messages
            </p>
          )}
        </div>

        {artisansWithConvos.length > 0 && (
          <div className="msg-sidebar__section">
            <p className="msg-sidebar__section-label">Actives</p>
            {artisansWithConvos.map(name => {
              const meta = ARTISANS_META[name];
              const msgs = conversations[name] || [];
              const last = msgs[msgs.length - 1];
              return (
                <button key={name} className={`conv-item ${activeArtisan===name?'conv-item--active':''}`} onClick={() => setActiveArtisan(name)}>
                  <div className="conv-item__avatar-wrap">
                    <img src={meta.avatar} alt={name} className="conv-item__avatar"/>
                    <span className="conv-item__online"/>
                  </div>
                  <div className="conv-item__info">
                    <div className="conv-item__top">
                      <span className="conv-item__name">{name}</span>
                      {last && <span className="conv-item__time">{formatTime(last.time)}</span>}
                    </div>
                    <div className="conv-item__bottom">
                      <span className="conv-item__preview">
                        {last ? (last.from==='user' ? 'Vous: ' : '') + last.text.slice(0,40) : ''}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        <div className="msg-sidebar__section">
          <p className="msg-sidebar__section-label">
            <i className="fa-solid fa-user-tie" style={{marginRight:"5px"}}></i>Contacter un artisan
          </p>
          {artisansNoConvo.map(name => {
            const meta = ARTISANS_META[name];
            return (
              <button key={name} className={`conv-item conv-item--new ${activeArtisan===name?'conv-item--active':''}`} onClick={() => setActiveArtisan(name)}>
                <img src={meta.avatar} alt={name} className="conv-item__avatar"/>
                <div className="conv-item__info">
                  <span className="conv-item__name">{name}</span>
                  <span className="conv-item__specialty">
                    <i className="fa-solid fa-palette" style={{marginRight:"3px",fontSize:"9px"}}></i>
                    {meta.specialty} · {meta.city}
                  </span>
                </div>
                <i className="fa-solid fa-chevron-right conv-item__arrow"></i>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="msg-chat">
        {!activeArtisan ? (
          <div className="msg-empty">
            <div className="msg-empty__icon">
              <i className="fa-regular fa-comments" style={{fontSize:"2.5rem",color:"var(--clay)"}}></i>
            </div>
            <h3 className="msg-empty__title">Choisissez un artisan</h3>
            <p className="msg-empty__sub">Sélectionnez une conversation ou commencez-en une nouvelle.</p>
          </div>
        ) : (
          <>
            <div className="chat-header">
              <div className="chat-header__left">
                <div className="chat-header__avatar-wrap">
                  <img src={activeMeta.avatar} alt={activeArtisan} className="chat-header__avatar"/>
                  <span className="chat-header__online"/>
                </div>
                <div>
                  <h3 className="chat-header__name">{activeArtisan}</h3>
                  <p className="chat-header__meta">
                    <i className="fa-solid fa-palette" style={{marginRight:"4px",color:"var(--clay)"}}></i>
                    {activeMeta.specialty} · {activeMeta.city}
                  </p>
                </div>
              </div>
              <div className="chat-header__actions">
                <button className="chat-action-btn" title="Appeler">
                  <i className="fa-solid fa-phone"></i>
                </button>
                <button className="chat-action-btn" title="Voir profil">
                  <i className="fa-solid fa-user"></i>
                </button>
              </div>
            </div>

            <div className="chat-messages">
              {activeMessages.length === 0 && (
                <div className="chat-start">
                  <div className="chat-start__avatar"><img src={activeMeta.avatar} alt={activeArtisan}/></div>
                  <p className="chat-start__name">{activeArtisan}</p>
                  <p className="chat-start__sub">
                    <i className="fa-solid fa-award" style={{color:"var(--gold)",marginRight:"4px"}}></i>
                    {activeMeta.specialty} · {activeMeta.city}
                  </p>
                  <p className="chat-start__hint">Envoyez un message pour commencer.</p>
                  <div className="quick-replies">
                    {QUICK_REPLIES.map(q => (
                      <button key={q} className="quick-reply" onClick={() => setInput(q)}>{q}</button>
                    ))}
                  </div>
                </div>
              )}

              {activeMessages.map((msg, i) => (
                <div key={i} className={`bubble-row ${msg.from==='user'?'bubble-row--user':'bubble-row--artisan'}`}>
                  {msg.from==='artisan' && <img src={activeMeta.avatar} alt={activeArtisan} className="bubble-avatar"/>}
                  <div className="bubble-col">
                    <div className={`bubble ${msg.from==='user'?'bubble--user':'bubble--artisan'}`}>{msg.text}</div>
                    <span className="bubble-time">{formatTime(msg.time)}</span>
                  </div>
                </div>
              ))}

              {typing && (
                <div className="bubble-row bubble-row--artisan">
                  <img src={activeMeta.avatar} alt={activeArtisan} className="bubble-avatar"/>
                  <div className="typing-indicator"><span/><span/><span/></div>
                </div>
              )}
              <div ref={messagesEndRef}/>
            </div>

            <div className="chat-input-area">
              <div className="chat-input-row">
                <button className="attach-btn" title="Joindre">
                  <i className="fa-solid fa-paperclip"></i>
                </button>
                <textarea className="chat-input"
                  placeholder={`Écrire à ${activeArtisan}…`}
                  value={input} onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey} rows={1} />
                <button className={`send-btn ${input.trim()?'send-btn--active':''}`}
                  onClick={handleSend} disabled={!input.trim() || sending}>
                  {sending
                    ? <i className="fa-solid fa-circle-notch fa-spin"></i>
                    : <i className="fa-solid fa-paper-plane"></i>
                  }
                </button>
              </div>
              <p className="chat-hint">
                <i className="fa-solid fa-keyboard" style={{marginRight:"4px"}}></i>
                Entrée pour envoyer · Shift+Entrée pour nouvelle ligne
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
