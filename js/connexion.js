/* Page connexion : e-mail valide et mot de passe d'au moins 8 caractères. */
(function () {
  const { validerConnexion } = window.Utils;
  const form = document.getElementById("form-connexion");
  const regle = (cle) => (valeur) => validerConnexion({ email: form.email.value, mdp: form.mdp.value, [cle]: valeur })[cle];
  window.validerFormulaire(form, { email: regle("email"), mdp: regle("mdp") },
    "Connexion réussie (site fictif : aucun compte réel).");
})();
