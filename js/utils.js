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

  function validerContact({ nom = "", email = "", message = "" } = {}) {
    const erreurs = {};
    if (String(nom).trim().length < 2) erreurs.nom = "Indiquez votre nom (2 caractères minimum).";
    if (!emailValide(email)) erreurs.email = "Indiquez une adresse e-mail valide.";
    if (String(message).trim().length < 10) erreurs.message = "Votre message doit faire au moins 10 caractères.";
    return erreurs;
  }

  function validerConnexion({ email = "", mdp = "" } = {}) {
    const erreurs = {};
    if (!emailValide(email)) erreurs.email = "Indiquez une adresse e-mail valide.";
    if (String(mdp).length < 8) erreurs.mdp = "Le mot de passe doit faire au moins 8 caractères.";
    return erreurs;
  }

  root.Utils = { normaliser, formaterPrix, formaterDuree, filtrerFormations, emailValide, totalPanier, validerContact, validerConnexion };
  if (typeof module !== "undefined") module.exports = root.Utils;
})(typeof window !== "undefined" ? window : globalThis);
