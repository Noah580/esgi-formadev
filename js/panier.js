/* Page panier : liste des formations du panier, total et suppression. */
(function () {
  const { FORMATIONS } = window.CATALOGUE;
  const { formaterPrix, formaterDuree, totalPanier } = window.Utils;
  const CLE = "formadev-panier";
  const $ = (s) => document.querySelector(s);

  const lire = () => {
    try { const v = JSON.parse(localStorage.getItem(CLE)); return Array.isArray(v) ? v : []; } catch { return []; }
  };
  const ecrire = (ids) => {
    try { localStorage.setItem(CLE, JSON.stringify(ids)); } catch { /* stockage indisponible */ }
    document.querySelectorAll("[data-cart-count]").forEach((el) => (el.textContent = ids.length));
  };

  function afficher() {
    const ids = lire();
    const items = ids.map((id) => FORMATIONS.find((f) => f.id === id)).filter(Boolean);
    $("#panier-vide").hidden = items.length > 0;
    $("#panier-plein").hidden = items.length === 0;
    $("#panier-liste").innerHTML = items.map((f) => `
      <li class="cart__item">
        <div class="cover cover--${f.couleur}" aria-hidden="true">${f.sigle.replace(/</g, "&lt;")}</div>
        <div class="cart__info">
          <h2 class="cart__title"><a href="formation.html?id=${f.id}">${f.titre}</a></h2>
          <p>${f.niveau} · ${formaterDuree(f.heures)}</p>
        </div>
        <span class="price">${formaterPrix(f.prix)}</span>
        <button class="btn btn--plain btn--sm" type="button" data-remove="${f.id}" aria-label="Retirer ${f.titre} du panier">Retirer</button>
      </li>`).join("");
    $("#panier-total").textContent = formaterPrix(totalPanier(ids, FORMATIONS));
  }

  document.addEventListener("click", (e) => {
    const retrait = e.target.closest("[data-remove]");
    if (retrait) { ecrire(lire().filter((id) => id !== retrait.dataset.remove)); afficher(); }
  });
  $("#vider").addEventListener("click", () => { ecrire([]); afficher(); });
  $("#commander").addEventListener("click", () => {
    const toast = document.querySelector(".toast");
    toast.textContent = "Site fictif : aucune commande n'est passée.";
    toast.classList.add("is-visible");
    setTimeout(() => toast.classList.remove("is-visible"), 4000);
  });
  window.addEventListener("storage", afficher);
  afficher();
})();
