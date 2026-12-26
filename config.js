// Réglages du site : c'est le seul fichier à modifier au quotidien.
window.SITE = {
  // Numéros au format international, sans « + » ni espaces. Le premier reçoit les demandes WhatsApp et SMS.
  telephones: [
    { nom: "Houssem", numero: "213540948598", affichage: "0540 94 85 98" },
    { nom: "Chihab", numero: "213557933653", affichage: "0557 93 36 53" },
  ],

  // Adresse email qui reçoit les demandes. Vide = le bouton « Envoyer par email » reste caché.
  // Au premier envoi, FormSubmit envoie un lien d'activation à cette adresse : il faut cliquer dessus une fois.
  email: "",

  // Heures d'ouverture. Jours : 0 = dimanche, 1 = lundi, ... 5 = vendredi, 6 = samedi.
  ouverture: "08:30",
  fermeture: "17:00",
  joursFermes: [5],

  // Fermetures exceptionnelles, au format AAAA-MM-JJ. Exemple : ["2027-01-01"]
  datesFermees: [],
};
