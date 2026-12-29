import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import { getProduits, seedData } from "../services/productService";
import { useApp } from "../context/AppContext";

const MOCK_PRODUCTS = [
  
];

export default function ProductList({ search = "", city = "", category = "", maxPrice = "" }) {
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const { addToCart } = useApp();

  useEffect(() => {
    async function load() {
      try {
        await seedData().catch(() => {});
        const data = await getProduits();
        if (data && data.length > 0) {
          const mapped = data.map(p => ({
            id: p._id || p.id,
            name: p.nom,
            desc: p.description,
            price: p.prix,
            oldPrice: p.ancienPrix,
            image: p.image || (p.images && p.images[0]),
            artisan: p.boutique_nom,
            category: p.categorie,
            city: p.ville,
            rating: p.note_moyenne,
            nb_avis: p.nb_avis,
            verified: p.verified,
          }));
          setProducts(mapped);
        }
      } catch {
        // keep mock
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = products.filter(p => {
    const s = (search || "").toLowerCase();
    const matchSearch = !s || p.name?.toLowerCase().includes(s) || p.artisan?.toLowerCase().includes(s) || p.category?.toLowerCase().includes(s);
    const matchCity = !city || p.city?.toLowerCase().includes(city.toLowerCase());
    const matchCat = !category || p.category?.toLowerCase().includes(category.toLowerCase());
    const matchPrice = !maxPrice || p.price <= Number(maxPrice);
    return matchSearch && matchCity && matchCat && matchPrice;
  });

  if (loading) return (
    <div style={{ textAlign: "center", padding: "4rem", color: "var(--warm-gray)" }}>
      <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>✦</div>
      <p>Chargement des créations...</p>
    </div>
  );

  return (
    <>
      <div style={{ padding: "0 2rem 1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p style={{ color: "var(--warm-gray)", fontSize: ".85rem" }}>
          <strong style={{ color: "var(--clay)" }}>{filtered.length}</strong> création{filtered.length > 1 ? "s" : ""} trouvée{filtered.length > 1 ? "s" : ""}
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px", padding: "0 2rem 4rem" }}>
        {filtered.map((p, i) => (
          <div key={p.id} style={{ animationDelay: `${i * 0.08}s` }}>
            <ProductCard product={p} onAddToCart={addToCart} onDetail={setModal} />
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "4rem", color: "var(--warm-gray)" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔍</div>
            <h3 style={{ color: "var(--charcoal)" }}>Aucun produit trouvé</h3>
            <p>Essayez d'autres filtres de recherche</p>
          </div>
        )}
      </div>
      {modal && <ProductModal product={modal} onClose={() => setModal(null)} onAddToCart={addToCart} />}
    </>
  );
}
