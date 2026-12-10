/* Fonctions pures, sans accès au DOM : testables avec Node. */
(function (root) {
  const normaliser = (texte) => String(texte).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

  const formaterPrix = (prix) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(prix);

  const formaterDuree = (heures) => `${String(heures).replace(".", ",")} h`;

  function filtrerFormations(liste, { categorie = "toutes", recherche = "", tri = "defaut" } = {}) {
    const q = normaliser(recherche);
    const resultat = liste.filter(
      (f) => (categorie === "toutes" || f.categorie === categorie) && normaliser(`${f.titre} ${f.resume}`).includes(q)
    );
    const tris = {
      "prix-asc": (a, b) => a.prix - b.prix,
      "prix-desc": (a, b) => b.prix - a.prix,
      duree: (a, b) => a.heures - b.heures
    };
    return tris[tri] ? resultat.sort(tris[tri]) : resultat;
  }

  const emailValide = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim());

  const totalPanier = (ids, catalogue) =>
    ids.reduce((somme, id) => somme + (catalogue.find((f) => f.id === id)?.prix ?? 0), 0);

  root.Utils = { normaliser, formaterPrix, formaterDuree, filtrerFormations, emailValide, totalPanier };
  if (typeof module !== "undefined") module.exports = root.Utils;
})(typeof window !== "undefined" ? window : globalThis);
