import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from "react-router-dom";
import './CartPage.css';

export default function CartPage() {
  const navigate = useNavigate();
  const { cart, removeFromCart, changeQty, cartCount, clearCart, user } = useApp();
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [toast, setToast] = useState('');
  const [toastType, setToastType] = useState('');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const fraisLivraison = subtotal >= 500 ? 0 : 50;
  const tva = Math.round((subtotal - discount) * 0.2);
  const total = subtotal - discount + tva + fraisLivraison;

  function showToast(msg, type = 'info') {
    setToast(msg); setToastType(type);
    setTimeout(() => setToast(''), 3000);
  }

  function handlePromo() {
    if (promo.trim().toUpperCase() === 'ARTISANA10') {
      setPromoApplied(true); showToast('✓ Code appliqué — 10% de réduction !', 'success');
    } else {
      showToast('Code promo invalide', 'error');
    }
  }

  function handleCheckout() {
    if (!user) {
      showToast('Veuillez vous connecter pour commander', 'error');
      setTimeout(() => navigate('/client/login'), 1500);
      return;
    }
    navigate('/payment', { state: { items: cart, subtotal, frais: fraisLivraison, tva, total } });
  }

  return (
    <div className="cart-page">
      <div className="cart-page__inner">
        <div className="cart-page__header">
          <button className="back-btn" onClick={() => navigate('/')}>
            <i className="fa-solid fa-arrow-left"></i> Continuer mes achats
          </button>
          <div>
            <p className="page-eyebrow">
              <i className="fa-solid fa-bag-shopping" style={{marginRight:"6px"}}></i>Mon panier
            </p>
            <h1 className="page-title">Vos <em>créations choisies</em></h1>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">
              <i className="fa-solid fa-bag-shopping" style={{fontSize:"2rem",color:"var(--clay)"}}></i>
            </div>
            <h2 className="empty-state__title">Votre panier est vide</h2>
            <p className="empty-state__sub">Découvrez nos créations artisanales et ajoutez vos coups de cœur.</p>
            <button className="primary-btn" onClick={() => navigate('/')}>
              <i className="fa-solid fa-compass" style={{marginRight:"6px"}}></i>Explorer les produits
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cart.map((item, i) => (
                <div className="cart-item" key={item.id} style={{ animationDelay:`${i * 0.07}s` }}>
                  <img className="cart-item__img" src={item.image} alt={item.name} />
                  <div className="cart-item__body">
                    <span className="cart-item__tag">
                      <i className="fa-solid fa-tag" style={{marginRight:"3px",fontSize:"0.65rem"}}></i>
                      {item.category}
                    </span>
                    <h3 className="cart-item__name">{item.name}</h3>
                    <p className="cart-item__artisan">
                      <i className="fa-solid fa-user-tie" style={{marginRight:"4px",color:"var(--clay)"}}></i>
                      par {item.artisan}
                    </p>
                    <div className="cart-item__controls">
                      <button className="qty-btn" onClick={() => changeQty(item.id, -1)}>−</button>
                      <span className="qty-val">{item.qty}</span>
                      <button className="qty-btn" onClick={() => changeQty(item.id, 1)}>+</button>
                      <span className="cart-item__unit">× {item.price} MAD</span>
                    </div>
                  </div>
                  <div className="cart-item__right">
                    <span className="cart-item__price">{(item.price * item.qty).toLocaleString()} MAD</span>
                    <button className="remove-btn" onClick={() => { removeFromCart(item.id); showToast('Article retiré'); }}>
                      <i className="fa-solid fa-trash-can" style={{fontSize:"13px"}}></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="cart-summary">
              <h2 className="cart-summary__title">
                <i className="fa-solid fa-receipt" style={{marginRight:"8px",color:"var(--clay)"}}></i>Récapitulatif
              </h2>
              <div className="summary-row">
                <span>Sous-total ({cartCount} article{cartCount>1?"s":""})</span>
                <strong>{subtotal.toLocaleString()} MAD</strong>
              </div>
              {promoApplied && (
                <div className="summary-row summary-row--discount">
                  <span><i className="fa-solid fa-tag" style={{marginRight:"4px"}}></i>Réduction (10%)</span>
                  <strong>−{discount.toLocaleString()} MAD</strong>
                </div>
              )}
              <div className="summary-row">
                <span><i className="fa-solid fa-truck-fast" style={{marginRight:"4px"}}></i>Livraison</span>
                <strong className={fraisLivraison===0?"free":""}>
                  {fraisLivraison===0 ? "Gratuite 🎁" : `${fraisLivraison} MAD`}
                </strong>
              </div>
              {fraisLivraison>0 && (
                <p style={{fontSize:".75rem",color:"var(--warm-gray)",marginTop:"-8px"}}>
                  <i className="fa-solid fa-circle-info" style={{marginRight:"4px"}}></i>Livraison gratuite dès 500 MAD
                </p>
              )}
              <div className="summary-row">
                <span>TVA (20%)</span>
                <strong>{tva.toLocaleString()} MAD</strong>
              </div>
              <hr className="summary-divider"/>
              <div className="summary-total">
                <span>Total</span>
                <span className="summary-total__price">{total.toLocaleString()} MAD</span>
              </div>

              <div className="promo-row">
                <input className="promo-input" placeholder="Code promo…" value={promo}
                  onChange={e => setPromo(e.target.value)} onKeyDown={e => e.key==='Enter' && handlePromo()}
                  disabled={promoApplied} />
                <button className="promo-btn" onClick={handlePromo} disabled={promoApplied}>
                  {promoApplied ? <i className="fa-solid fa-check"></i> : "Appliquer"}
                </button>
              </div>

              {user ? (
                <div style={{background:"rgba(139,90,60,0.07)",borderRadius:"10px",padding:"10px 14px",marginBottom:"12px",fontSize:".82rem"}}>
                  <i className="fa-solid fa-user-circle" style={{color:"var(--clay)",marginRight:"6px"}}></i>
                  <strong>{user.prenom} {user.nom}</strong>
                </div>
              ) : (
                <div style={{background:"#fff8f0",border:"1px solid #f0c080",borderRadius:"10px",padding:"10px 14px",marginBottom:"12px",fontSize:".82rem",color:"#b07020"}}>
                  <i className="fa-solid fa-triangle-exclamation" style={{marginRight:"6px"}}></i>
                  Connectez-vous pour commander
                </div>
              )}

              <button className="checkout-btn" onClick={handleCheckout}>
                <i className="fa-solid fa-lock" style={{marginRight:"8px"}}></i>
                {user ? "Passer la commande" : "Se connecter"}
              </button>

              <p className="guarantee">
                <i className="fa-solid fa-shield-halved" style={{color:"var(--clay)",marginRight:"4px"}}></i>
                Paiement sécurisé · Livraison assurée
              </p>
            </aside>
          </div>
        )}
      </div>
      {toast && (
        <div className="toast toast--show" style={{background:toastType==='success'?"#2ecc71":toastType==='error'?"#e74c3c":"#333"}}>
          {toast}
        </div>
      )}
    </div>
  );
}
