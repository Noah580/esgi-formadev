/* Page contact : nom, e-mail et message obligatoires. */
(function () {
  const { validerContact } = window.Utils;
  const form = document.getElementById("form-contact");
  const regle = (cle) => (valeur) => validerContact({ nom: form.nom.value, email: form.email.value, message: form.message.value, [cle]: valeur })[cle];
  window.validerFormulaire(form, { nom: regle("nom"), email: regle("email"), message: regle("message") },
    "Merci, votre message a bien été envoyé (site fictif).");
})();
