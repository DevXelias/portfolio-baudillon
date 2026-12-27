# Portfolio — Alexis Baudillon (GitHub Pages)

Site statique prêt à déployer sur **GitHub Pages**, sans framework à maintenir et sans cookie tiers.

## Mise en ligne en 4 étapes (~10 minutes)

### 1. Ajouter vos médias depuis Google Drive
Téléchargez votre dossier Google Drive **`Site Portfolio`** et copiez ses 9 sous-dossiers directement dans le dossier `assets/` de ce projet :

```text
assets/
├── AOTC/
├── Campus/
├── HeadWar/
├── Icebraker/
├── Lulu/
├── Pirates/
├── Shader/
├── ShardsOfIdentity/
└── TIEInvaders/
```

Les noms de fichiers dans `js/projects.js` correspondent déjà exactement à ceux de votre Drive.

### 2. Attention aux gros fichiers pour GitHub (limite stricte : 100 Mo / fichier)
- **`assets/Campus/Enregistrement de l'écran 2024-11-24 171746.mp4` (~182 Mo)** : GitHub refusera le `git push` au-delà de **100 Mo**.
  - **Solution recommandée (2 min)** : compressez la vidéo en MP4 H.264 (720p ou 1080p) avec **HandBrake** ou FFmpeg pour la passer sous les 15–20 Mo :
    ```bash
    ffmpeg -i "Enregistrement de l'écran 2024-11-24 171746.mp4" -vcodec libx264 -crf 28 -preset medium -movflags +faststart "Enregistrement_compresse.mp4"
    ```
    (Puis remplacez l'original en gardant le même nom, ou mettez à jour le chemin dans `js/projects.js`.)
  - **Alternative** : publiez-la en « Non répertoriée » sur YouTube ou hébergez-la dans **GitHub Releases**.
- **`assets/Icebraker/Icebreaker_Build.zip` (~51,5 Mo)** : GitHub accepte le `git push` (limite à 100 Mo, avertissement au-dessus de 50 Mo), mais l'upload via l'interface web est limité à 25 Mo. Poussez donc via **Git en ligne de commande / GitHub Desktop**, ou placez les `.zip` de builds dans **GitHub Releases** et collez leur lien dans `js/projects.js`.

### 3. Personnaliser vos 3 coordonnées
Faites un « Rechercher / Remplacer » dans `index.html` et `mentions-legales.html` pour remplacer :
- `votre.email@exemple.com` par votre adresse e-mail professionnelle
- `https://www.linkedin.com/in/VOTRE-PROFIL-LINKEDIN/` par votre vrai lien LinkedIn
- `https://github.com/VOTRE-PSEUDO-GITHUB` par votre profil GitHub

### 4. Activer GitHub Pages
1. Créez un dépôt public GitHub nommé **`<votre-pseudo>.github.io`** (ou `portfolio`).
2. Poussez tous les fichiers sur la branche `main`.
3. Allez dans **Settings → Pages → Build and deployment → Source : Deploy from a branch (`main` / `/ (root)`)**.
4. Après ~1 minute, votre portfolio est en ligne à l'adresse `https://<votre-pseudo>.github.io/`.

## Ajouter un nouveau projet plus tard
Ouvrez simplement `js/projects.js`, dupliquez un bloc dans le tableau `PROJECTS`, et ajoutez vos captures dans `assets/`.
# alexis-baudillon.github.io
