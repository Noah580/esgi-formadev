/* Validation commune des formulaires : affiche les erreurs champ par champ. */
window.validerFormulaire = function (form, regles, messageOk) {
  const msg = form.querySelector(".form-msg");
  const verifier = (nom) => {
    const champ = form.elements[nom];
    const erreur = regles[nom](champ.value);
    champ.setAttribute("aria-invalid", String(Boolean(erreur)));
    document.getElementById(`${nom}-err`).textContent = erreur || "";
    return !erreur;
  };
  Object.keys(regles).forEach((nom) => {
    form.elements[nom].addEventListener("blur", () => verifier(nom));
    form.elements[nom].addEventListener("input", () => {
      if (form.elements[nom].getAttribute("aria-invalid") === "true") verifier(nom);
    });
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const resultats = Object.keys(regles).map(verifier);
    const ok = resultats.every(Boolean);
    msg.className = `form-msg ${ok ? "is-ok" : "is-error"}`;
    msg.textContent = ok ? messageOk : "Merci de corriger les champs signalés.";
    if (ok) form.reset();
    else form.querySelector('[aria-invalid="true"]').focus();
  });
};
