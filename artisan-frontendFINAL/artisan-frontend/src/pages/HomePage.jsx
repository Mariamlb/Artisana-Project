import React, { useState, useEffect, useRef } from "react";
import ProductList from "../components/ProductList";
import "./HomePage.css";
import bi from '../img/bi.jpg'
import bijou from '../img/bijou.jpg'
import bijou2 from '../img/bijou2.jpg'
import bois from '../img/bois.jpg'
import fakhar from '../img/fakhar.jpg'
import metal from '../img/metal.jpg'
import sac from '../img/sacTraditionnel.jpg'
import tin from '../img/tin.jpg'
import zalij from '../img/zalij.jpg'
import zarabi from '../img/zarabi.jpg'
import art from '../img/art.jpg'
import art2 from '../img/art2.jpg'
import zalij2 from '../img/zalij2.jpg'
import tissage from '../img/tissage.jpg'
import maroquinerie from '../img/moroquinerie.jpg'
import poteri from '../img/poteri.jpg'
import boi2 from '../img/boi2.jpg'

const BAND_ITEMS = ["Poterie", "Tissage", "Bijoux", "Maroquinerie", "Bois sculpté", "Zellige", "Cuir", "Argent"];

const HERO_IMAGES = [zarabi,zalij,tin
  
];
const HERO_SMALL1 = [
  bi,bois,fakhar
];
const HERO_SMALL2 = [
  bijou,sac,metal
];

function Counter({ target }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const num = parseInt(target.replace(/\D/g, ""));
      let start = 0;
      const step = Math.ceil(num / 60);
      const t = setInterval(() => {
        start = Math.min(start + step, num);
        setVal(start);
        if (start >= num) clearInterval(t);
      }, 22);
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{target.includes("+") ? val + "+" : val}</span>;
}

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % HERO_IMAGES.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <main>
      {/* ── HERO ── */}
      <section className="hero-premium" id="accueil">
        <div className="hero-premium__bg"></div>
        <div className="hero-premium__container">
          <div className="hero-premium__content">
            <p className="hero-premium__eyebrow">
              <i className="fa-solid fa-star" style={{fontSize:"0.7rem",marginRight:"6px"}}></i>
              L'héritage artisanal marocain
            </p>
            <h1 className="hero-premium__title">L'Art qui <br /><span>raconte une histoire</span></h1>
            <p className="hero-premium__desc">Découvrez des créations uniques façonnées à la main par des artisans marocains passionnés, entre tradition et modernité.</p>
            <div className="hero-premium__actions">
              <a href="#produits" className="hero-premium__btn hero-premium__btn--primary" style={{color:"white"}}>
                <i className="fa-solid fa-compass" style={{marginRight:"8px",color:"white"}}></i>Explorer les créations
              </a>
              <a href="#about" className="hero-premium__btn hero-premium__btn--ghost" >
                <i className="fa-solid fa-book-open" style={{marginRight:"8px"}}></i>Notre histoire
              </a>
            </div>
            <div className="hero-premium__stats">
              {[
                { value: "480+", label: "Artisans", icon: "fa-users" },
                { value: "12", label: "Villes", icon: "fa-location-dot" },
                { value: "3200", label: "Créations", icon: "fa-palette" }
              ].map(item => (
                <div key={item.label} className="hero-premium__stat-card">
                  <i className={`fa-solid ${item.icon}`} style={{color:"var(--gold)",marginBottom:"4px"}}></i>
                  <div className="hero-premium__stat-value"><Counter target={item.value} /></div>
                  <div className="hero-premium__stat-label">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-premium__visual">
            <div className="hero-card hero-card--big">
              <img src={HERO_IMAGES[heroIdx]} style={{transition:"opacity 0.8s"}} />
            </div>
            <div className="hero-card hero-card--small1">
              <img src={HERO_SMALL1[heroIdx]} />
            </div>
            <div className="hero-card hero-card--small2">
              <img src={HERO_SMALL2[heroIdx]} />
            </div>
            <div className="hero-glow"></div>
          </div>
        </div>
      </section>

      {/* ── BAND ── */}
      <div className="cat-band">
        <div className="cat-band__track">
          {[...BAND_ITEMS, ...BAND_ITEMS, ...BAND_ITEMS, ...BAND_ITEMS].map((c, i) => (
            <span key={i} className="cat-band__item">
              <i className="fa-solid fa-diamond" style={{fontSize:"0.5rem",marginRight:"6px",opacity:0.6}}></i>
              {c}
              <span className="cat-band__sep">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── CATEGORIES VISUELLES ── */}
      <section style={{padding:"3rem 2rem",maxWidth:"1400px",margin:"0 auto"}}>
        <p style={{textAlign:"center",color:"var(--warm-gray)",fontSize:".85rem",letterSpacing:"2px",textTransform:"uppercase",marginBottom:"0.5rem"}}>Explorez par catégorie</p>
        <h2 style={{textAlign:"center",fontFamily:"'Playfair Display',serif",fontSize:"2rem",color:"var(--charcoal)",marginBottom:"2.5rem"}}>
          Nos <em style={{color:"var(--clay)"}}>savoir-faire</em>
        </h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:"16px"}}>
          {[
            { label:"Poterie", icon:"fa-vihara", img:poteri },
            { label:"Bijoux", icon:"fa-gem", img:bijou2 },
            { label:"Tissage", icon:"fa-grip-lines", img:tissage },
            { label:"Maroquinerie", icon:"fa-briefcase", img:maroquinerie },
            { label:"Bois sculpté", icon:"fa-tree", img:boi2},
            { label:"Zellige", icon:"fa-border-all", img:zalij2 },
          ].map(cat => (
            <button key={cat.label}
              onClick={() => { setCategory(cat.label); document.getElementById("produits")?.scrollIntoView({behavior:"smooth"}); }}
              style={{position:"relative",borderRadius:"16px",overflow:"hidden",border:"none",cursor:"pointer",aspectRatio:"1",padding:0,background:"none"}}>
              <img src={cat.img} alt={cat.label} style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform 0.4s"}}
                onMouseEnter={e=>e.currentTarget.style.transform="scale(1.08)"}
                onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
              />
              <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg,transparent 30%,rgba(45,37,32,0.75)100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-end",padding:"12px"}}>
                <i className={`fa-solid ${cat.icon}`} style={{color:"var(--gold)",fontSize:"1.2rem",marginBottom:"4px"}}></i>
                <span style={{color:"#fff",fontWeight:600,fontSize:".9rem",fontFamily:"'Playfair Display',serif"}}>{cat.label}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── SEARCH ── */}
      <section className="search-section">
        <div className="search-container">
          <div className="search-input-wrapper">
            <span className="search-icon"><i className="fa-solid fa-magnifying-glass"></i></span>
            <input type="text" placeholder="Rechercher un produit, artisan..." value={search} onChange={e => setSearch(e.target.value)} className="search-input" />
          </div>
          <div className="select-wrapper">
            <select value={city} onChange={e => setCity(e.target.value)} className="search-select">
              <option value="">Toutes les villes</option>
              {["Fès","Marrakech","Meknès","Rabat","Salé","Tétouan","Ouarzazate","Casablanca"].map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
          <div className="select-wrapper">
            <select value={category} onChange={e => setCategory(e.target.value)} className="search-select">
              <option value="">Toutes les catégories</option>
              {["Poterie","Tissage","Bijoux","Maroquinerie","Bois sculpté","Zellige"].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <input type="number" placeholder="Prix max (MAD)" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className="search-input" style={{ maxWidth:"150px" }} />
          {(search || city || category || maxPrice) && (
            <button onClick={() => { setSearch(""); setCity(""); setCategory(""); setMaxPrice(""); }}
              style={{padding:"8px 16px",border:"1.5px solid var(--clay)",borderRadius:"8px",background:"transparent",color:"var(--clay)",cursor:"pointer",fontSize:".82rem",whiteSpace:"nowrap"}}>
              <i className="fa-solid fa-xmark" style={{marginRight:"4px"}}></i>Effacer
            </button>
          )}
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section id="produits">
        <ProductList search={search} city={city} category={category} maxPrice={maxPrice} />
      </section>

      {/* ── ABOUT ── */}
      <section className="about-section" id="about">
        <div className="about-section__blur about-section__blur--1"></div>
        <div className="about-section__blur about-section__blur--2"></div>
        <div className="about-section__container">
          <div className="about-section__images">
            <div className="about-card about-card--large">
              <img src={art} alt="Artisan marocain" />
            </div>
            <div className="about-card about-card--small">
              <img src={art2} alt="Poterie" />
            </div>
            <div className="about-floating-badge"><span>+480</span><small>Artisans partenaires</small></div>
          </div>
          <div className="about-section__content">
            <p className="about-section__eyebrow">Héritage • Passion • Authenticité</p>
            <h2 className="about-section__title">L'art marocain entre<span> tradition et modernité</span></h2>
            <p className="about-section__description">Artisana célèbre la richesse du savoir-faire marocain à travers une sélection de créations uniques façonnées à la main par des artisans talentueux venant des quatre coins du Maroc.</p>
            <div className="about-features">
              <div className="about-feature"><i className="fa-solid fa-handshake"></i><span>Soutien direct aux artisans</span></div>
              <div className="about-feature"><i className="fa-solid fa-gem"></i><span>Produits 100% authentiques</span></div>
              <div className="about-feature"><i className="fa-solid fa-truck-fast"></i><span>Livraison partout au Maroc</span></div>
              <div className="about-feature"><i className="fa-solid fa-shield-halved"></i><span>Paiement sécurisé</span></div>
            </div>
            <a href="#contact" className="about-section__btn">
              <i className="fa-solid fa-arrow-right" style={{marginRight:"8px"}}></i>Découvrir notre univers
            </a>
          </div>
        </div>
      </section>

      {/* ── TEMOIGNAGES ── */}
      <section style={{padding:"4rem 2rem",background:"#faf8f5"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>
          <p style={{textAlign:"center",color:"var(--warm-gray)",fontSize:".85rem",letterSpacing:"2px",textTransform:"uppercase",marginBottom:"0.5rem"}}>Ce qu'ils disent</p>
          <h2 style={{textAlign:"center",fontFamily:"'Playfair Display',serif",fontSize:"2rem",color:"var(--charcoal)",marginBottom:"2.5rem"}}>
            Avis de nos <em style={{color:"var(--clay)"}}>clients</em>
          </h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"20px"}}>
            {[
              {name:"Yasmine L.",city:"Casablanca",text:"Des pièces magnifiques, la qualité artisanale est vraiment exceptionnelle. Je commande régulièrement !",note:5},
              {name:"Karim B.",city:"Rabat",text:"Livraison rapide, emballage soigné. Le tajine est superbe, exactement comme sur les photos.",note:5},
              {name:"Sofia M.",city:"Marrakech",text:"Artisana m'a permis de trouver des cadeaux authentiques pour ma famille à l'étranger. Merci !",note:4},
            ].map((t,i) => (
              <div key={i} style={{background:"#fff",borderRadius:"16px",padding:"1.5rem",boxShadow:"0 2px 20px rgba(0,0,0,0.06)"}}>
                <div style={{display:"flex",gap:"2px",marginBottom:"12px"}}>
                  {[1,2,3,4,5].map(s => (
                    <i key={s} className="fa-solid fa-star" style={{color:s<=t.note?"#e8a838":"#e0d5c8",fontSize:"12px"}}></i>
                  ))}
                </div>
                <p style={{color:"var(--warm-gray)",fontSize:".88rem",lineHeight:1.6,marginBottom:"1rem",fontStyle:"italic"}}>"{t.text}"</p>
                <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                  <div style={{width:"36px",height:"36px",borderRadius:"50%",background:"var(--clay)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>
                    {t.name[0]}
                  </div>
                  <div>
                    <p style={{fontWeight:600,fontSize:".88rem",color:"var(--charcoal)",margin:0}}>{t.name}</p>
                    <p style={{fontSize:".78rem",color:"var(--warm-gray)",margin:0}}>
                      <i className="fa-solid fa-location-dot" style={{marginRight:"3px"}}></i>{t.city}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer" id="contact">
        <div className="footer-overlay"></div>
        <div className="footer__inner">
          <div className="footer__brand">
            <h2 className="footer__logo">Artisana</h2>
            <p className="footer__desc">Une plateforme dédiée à la valorisation de l'artisanat marocain authentique.</p>
            <div className="footer__socials">
              <a href="#"><i className="fa-brands fa-instagram"></i></a>
              <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#"><i className="fa-brands fa-pinterest-p"></i></a>
              <a href="#"><i className="fa-brands fa-tiktok"></i></a>
            </div>
          </div>
          <div className="footer__column">
            <h4><i className="fa-solid fa-compass" style={{marginRight:"6px"}}></i>Navigation</h4>
            <a href="#accueil">Accueil</a><a href="#produits">Produits</a><a href="#about">À propos</a><a href="#contact">Contact</a>
          </div>
          <div className="footer__column">
            <h4><i className="fa-solid fa-palette" style={{marginRight:"6px"}}></i>Catégories</h4>
            <a href="#">Poterie</a><a href="#">Bijoux</a><a href="#">Tissage</a><a href="#">Maroquinerie</a>
          </div>
          <div className="footer__column">
            <h4><i className="fa-solid fa-envelope" style={{marginRight:"6px"}}></i>Contact</h4>
            <p><i className="fa-solid fa-envelope" style={{marginRight:"6px",opacity:.6}}></i>contact@artisana.ma</p>
            <p><i className="fa-solid fa-phone" style={{marginRight:"6px",opacity:.6}}></i>+212 6 00 00 00 00</p>
            <p><i className="fa-solid fa-location-dot" style={{marginRight:"6px",opacity:.6}}></i>Casablanca, Maroc</p>
          </div>
        </div>
        <div className="footer__bottom">
          <p>© 2026 Artisana — Fait avec <i className="fa-solid fa-heart" style={{color:"var(--clay)"}}></i> au Maroc</p>
        </div>
      </footer>
    </main>
  );
}
