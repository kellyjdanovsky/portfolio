# Portfolio — RAJAONARISOA Kelly Fortuna

Dossier professionnel interactif (Comptabilité, Collecte de données & Administratif) au design éditorial clair (blanc papier, or mat et gris pierre), avec verre dépoli et sculpture 3D Three.js.

## Structure du projet

```text
portfolio-kelly-rajaonarisoa/
├── index.html               # Structure éditoriale (Folios 00 à 04)
├── css/
│   └── style.css            # Styles, mise en page Grand Livre, verre dépoli & impression
├── js/
│   ├── data.js              # Données structurées des 8 expériences
│   ├── sculpt3d.js          # Sculpture 3D dorée (Three.js)
│   └── main.js              # Filtres, accordéon Grand Livre, navigation & formulaire
└── assets/
    └── images/
        └── portrait.jpg     # Photo de profil
```

## Déploiement sur GitHub Pages

```bash
git init
git add .
git commit -m "Ajout du portfolio modulaire (HTML, CSS, JS, 3D)"
git branch -M main
git remote add origin https://github.com/kellyjdanovsky/portfolio.git
git push -u origin main --force
```

Activez ensuite **Settings → Pages → Branch: `main` (/root)** sur GitHub pour publier le site sur `https://kellyjdanovsky.github.io/portfolio/`.
