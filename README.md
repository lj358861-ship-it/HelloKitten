# 🐾 HelloKitten

Site d'adoption de chatons — France, Luxembourg, Canada, Suisse.

## Stack

- Node.js + Express (backend + rendu de pages)
- EJS (templates serveur)
- Vanilla CSS / JS (thème néon, carrousel, formulaire)
- Données chatons/pays en JSON (`data/kittens.json`, `data/countries.json`)

## Pages

- `/` — Accueil : carrousel photo, logo néon animé, slogan animé, sélection rapide de pays
- `/adoption` — Liste des chatons par pays (`?pays=FR|LU|CA|CH`) avec prix et description
- `/contact` — Formulaire de contact + numéro de téléphone qui change selon le pays sélectionné
- `/contrat-adoption` — Contrat d'adoption (imprimable)

## Développement local

```bash
npm install
npm start
```

Le site est servi sur http://localhost:3000 (ou le port défini par `PORT`).

## Déploiement sur Railway

1. Poussez ce dossier sur un dépôt GitHub.
2. Sur [railway.app](https://railway.app), créez un nouveau projet → **Deploy from GitHub repo**.
3. Railway détecte automatiquement Node.js (Nixpacks) et exécute `npm install` puis `npm start`.
4. Railway fournit automatiquement la variable `PORT` ; le serveur l'utilise déjà (`process.env.PORT`).
5. Aucune base de données n'est requise : les données chatons/pays sont en JSON, les messages de contact sont stockés en mémoire (à remplacer par une vraie base si besoin de persistance).

## Modifier les chatons ou les pays

- Chatons : `data/kittens.json`
- Pays / téléphones / devises : `data/countries.json`

## Photos

Les photos utilisées se trouvent dans `public/images/`.
