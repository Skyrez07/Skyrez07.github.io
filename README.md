# SKYREZ — Portfolio

Portfolio personnel statique en HTML, CSS et JavaScript, responsive mobile/ordinateur.

## Pages
- `index.html` : accueil et profil
- `competences.html` : compétences et parcours
- `environnement.html` : Kali Linux, Ubuntu et Windows
- `projets.html` : galerie de projets
- `reseaux.html` : GitHub et Discord

## Ouvrir sur Termux
1. Place le ZIP dans `Téléchargements`.
2. Dans Termux, exécute :
   ```bash
   termux-setup-storage
   pkg update
   pkg install unzip python
   cd ~/storage/downloads
   unzip -o skyrez_portfolio_v15.zip
   cd skyrez_portfolio
   python -m http.server 8000
   ```
3. Ouvre le navigateur sur `http://localhost:8000`.
4. Pour arrêter le serveur, reviens dans Termux et fais `CTRL + C`.

Les logos de technologies sont chargés depuis Devicon : une connexion Internet est nécessaire pour les afficher.


Le formulaire de `contact.html` envoie les messages par e-mail via Web3Forms (clé dans `script.js`).
