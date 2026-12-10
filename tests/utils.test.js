import { describe, it, expect } from "vitest";
import Utils from "../js/utils.js";
import Catalogue from "../js/data.js";

const { filtrerFormations, formaterPrix, formaterDuree, emailValide, normaliser } = Utils;
const { FORMATIONS, CATEGORIES } = Catalogue;

describe("normaliser", () => {
  it("retire les accents et met en minuscules", () => {
    expect(normaliser("  Éléphant ")).toBe("elephant");
  });
});

describe("formaterPrix", () => {
  it("affiche des euros sans décimales", () => {
    expect(formaterPrix(690).replace(/\s/g, " ")).toBe("690 €");
  });
});

describe("formaterDuree", () => {
  it("utilise la virgule décimale", () => {
    expect(formaterDuree(3.5)).toBe("3,5 h");
  });
});

describe("emailValide", () => {
  it.each(["prenom@domaine.fr", " a.b@ecole.edu "])("accepte %s", (email) => {
    expect(emailValide(email)).toBe(true);
  });
  it.each(["", "prenom", "prenom@domaine", "a b@domaine.fr", "prenom@domaine.f"])("refuse « %s »", (email) => {
    expect(emailValide(email)).toBe(false);
  });
});

describe("filtrerFormations", () => {
  it("renvoie tout le catalogue sans filtre", () => {
    expect(filtrerFormations(FORMATIONS)).toHaveLength(FORMATIONS.length);
  });
  it("filtre par catégorie", () => {
    const front = filtrerFormations(FORMATIONS, { categorie: "front" });
    expect(front.length).toBeGreaterThan(0);
    expect(front.every((f) => f.categorie === "front")).toBe(true);
  });
  it("cherche sans tenir compte des accents ni de la casse", () => {
    const res = filtrerFormations(FORMATIONS, { recherche: "MODELISATION" });
    expect(res.map((f) => f.id)).toContain("sql");
  });
  it("trie par prix croissant", () => {
    const prix = filtrerFormations(FORMATIONS, { tri: "prix-asc" }).map((f) => f.prix);
    expect(prix).toEqual([...prix].sort((a, b) => a - b));
  });
  it("ne modifie pas le catalogue d'origine", () => {
    const avant = FORMATIONS.map((f) => f.id);
    filtrerFormations(FORMATIONS, { tri: "prix-desc" });
    expect(FORMATIONS.map((f) => f.id)).toEqual(avant);
  });
});

describe("cohérence du catalogue", () => {
  it("a des identifiants uniques", () => {
    const ids = FORMATIONS.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it.each(FORMATIONS.map((f) => [f.id, f]))("%s : catégorie connue, prix positif, durée = somme des modules", (_, f) => {
    expect(CATEGORIES).toHaveProperty(f.categorie);
    expect(f.prix).toBeGreaterThan(0);
    expect(f.programme.reduce((t, m) => t + m.heures, 0)).toBe(f.heures);
  });
});

describe("totalPanier", () => {
  it("additionne les prix des formations du panier", () => {
    const ids = FORMATIONS.slice(0, 2).map((f) => f.id);
    expect(Utils.totalPanier(ids, FORMATIONS)).toBe(FORMATIONS[0].prix + FORMATIONS[1].prix);
  });
  it("ignore les identifiants inconnus et vaut 0 pour un panier vide", () => {
    expect(Utils.totalPanier(["inconnue"], FORMATIONS)).toBe(0);
    expect(Utils.totalPanier([], FORMATIONS)).toBe(0);
  });
});

describe("validerContact", () => {
  it("accepte un formulaire complet", () => {
    expect(Utils.validerContact({ nom: "Ada", email: "ada@ecole.fr", message: "Bonjour, une question." })).toEqual({});
  });
  it("signale chaque champ invalide", () => {
    expect(Object.keys(Utils.validerContact({ nom: "", email: "x", message: "court" }))).toEqual(["nom", "email", "message"]);
  });
});

describe("validerConnexion", () => {
  it("accepte un e-mail valide et un mot de passe de 8 caractères", () => {
    expect(Utils.validerConnexion({ email: "ada@ecole.fr", mdp: "12345678" })).toEqual({});
  });
  it("refuse un mot de passe trop court", () => {
    expect(Utils.validerConnexion({ email: "ada@ecole.fr", mdp: "1234" })).toHaveProperty("mdp");
  });
});
