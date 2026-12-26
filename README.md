# Site vitrine Houssam Système de Freinage

Page statique en français et en arabe, hébergée gratuitement sur GitHub Pages :
https://imeddrioua.github.io/houssam-freinage/

- `config.js` : numéros, email, horaires et jours de fermeture. C'est le seul fichier à modifier au quotidien.
- `index.html` : textes. Le français est dans la page, l'arabe dans les attributs `data-ar`.
- `style.css`, `app.js` : mise en forme, formulaire, changement de langue.

## Demandes des clients

Le formulaire (rendez-vous, pièce, question) ouvre WhatsApp ou les SMS avec le message déjà écrit. Le site n'enregistre rien.

Pour recevoir aussi les demandes par email, remplir `email` dans `config.js`, puis envoyer une demande d'essai depuis le site en ligne et cliquer sur le lien d'activation reçu de [FormSubmit](https://formsubmit.co). Les demandes envoyées par email passent alors par ce service.

## Mise en ligne

Le dépôt doit être public (obligatoire avec un compte GitHub gratuit). Settings > Pages > Deploy from a branch > `main` / `(root)`.
Chaque modification sur `main` est publiée en une ou deux minutes.

Polices Archivo et Alexandria sous licence OFL (voir `fonts/`).
