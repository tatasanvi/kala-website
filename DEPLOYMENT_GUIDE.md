# KALA Corporation — Guide de Déploiement Complet

## 🚀 Options de Déploiement

Ce document couvre tous les moyens de déployer le site KALA Corporation en production.

---

## 1️⃣ DÉPLOIEMENT AVEC NETLIFY (Recommandé - Gratuit)

Netlify est la solution la plus simple pour un site statique. Gratuit, rapide, avec SSL inclus.

### Étape 1 : Préparation
1. Créez un compte [Netlify.com](https://netlify.com)
2. Connectez votre compte GitHub / GitLab / Bitbucket (ou uploadez manuellement)

### Étape 2 : Configuration du déploiement

**Option A : Depuis GitHub**
1. Poussez votre code sur GitHub
2. Sur Netlify : "New site from Git"
3. Sélectionnez votre repo
4. Settings :
   - Build command: (laissez vide ou `echo 'Static site'`)
   - Publish directory: `.` (racine)
5. Cliquez "Deploy"

**Option B : Drag & Drop**
1. Zippez tous les fichiers du projet
2. Drag & drop sur Netlify

### Étape 3 : Configuration personnalisée
1. Allez dans "Site settings"
2. Générales :
   - Change site name : `kala-corporation` (l'URL sera `kala-corporation.netlify.app`)
   - Domain management : Ajoutez votre domaine personnel

### Étape 4 : Variables d'environnement (optionnel)
Allez dans "Build & deploy" > "Environment" :
```
WHATSAPP_NUMBER = 22892XXXXXX
GOOGLE_ANALYTICS_ID = UA-XXXXX
```

### Étape 5 : SSL/HTTPS
Netlify génère automatiquement un certificat SSL gratuit. Attendez quelques minutes après le déploiement.

---

## 2️⃣ DÉPLOIEMENT AVEC VERCEL (Gratuit)

Vercel est optimisé pour les sites statiques et très rapide.

### Étape 1 : Setup
1. Allez sur [Vercel.com](https://vercel.com)
2. Créez un compte avec GitHub/GitLab
3. Autorisez Vercel à accéder à vos repos

### Étape 2 : Déployer
1. Importez votre repo KALA
2. Vercel détecte un site statique automatiquement
3. Cliquez "Deploy"
4. Attendez 1-2 minutes

### Étape 3 : Domaine personnel
1. Settings > Domains
2. Ajoutez votre domaine
3. Mettez à jour vos DNS chez votre registraire

### Configuration DNS pour domaine personnel
Une fois que vous avez un domaine (ex: kala-corporation.tg) :

**Chez Netlify** :
- Site settings > Domain management > Custom domain
- Ajoutez votre domaine
- Netlify vous donne des nameservers
- Changez les nameservers chez votre registraire vers ceux de Netlify

**Chez Vercel** :
- Project settings > Domains
- Ajoutez votre domaine
- Suivez les instructions DNS (ALIAS ou CNAME)

---

## 3️⃣ DÉPLOIEMENT AVEC FTP (Serveur personnel/partagé)

Si vous avez un serveur FTP (hosteur traditionnel).

### Étape 1 : Obtenez vos identifiants FTP
Demandez à votre hébergeur :
- Adresse FTP
- Identifiant
- Mot de passe
- Répertoire racine (souvent `public_html/`)

### Étape 2 : Upload des fichiers
Utilisez un client FTP :
- **FileZilla** (gratuit, recommandé)
- **WinSCP** (Windows)
- **Cyberduck** (Mac)

1. Connectez-vous au serveur FTP
2. Allez dans le répertoire racine
3. Uploadez TOUS les fichiers :
   - index.html
   - styles.css
   - script.js
   - robots.txt
   - sitemap.xml

### Étape 3 : Vérifiez
Accédez via votre domaine pour confirmer que tout fonctionne.

### Configuration HTTPS avec FTP
Si votre hébergeur propose Let's Encrypt (recommandé gratuit) :
1. Panel d'administration (cPanel, Plesk, etc.)
2. Recherchez "SSL Certificate"
3. Activez "Auto SSL" ou demandez à votre hébergeur

---

## 4️⃣ DÉPLOIEMENT AVEC GITHUB PAGES (Très gratuit)

GitHub Pages héberge gratuitement les sites statiques directement depuis un repo.

### Étape 1 : Créez un repo
```bash
git init
git add .
git commit -m "Initial commit - KALA Corporation"
git remote add origin https://github.com/VOTRE_USER/kala-website.git
git branch -M main
git push -u origin main
```

### Étape 2 : Activez GitHub Pages
1. Sur GitHub : Settings > Pages
2. Branch : `main`
3. Folder : `/ (root)`
4. Save

Votre site est maintenant live sur : `https://VOTRE_USER.github.io/kala-website`

### Étape 3 : Domaine personnel
1. Settings > Pages > Custom domain
2. Entrez : `kala-corporation.tg`
3. Ajouter DNS record CNAME chez votre registraire :
   ```
   Nom : kala-corporation.tg
   Type : CNAME
   Valeur : VOTRE_USER.github.io
   ```

---

## 5️⃣ DÉPLOIEMENT AVEC AWS S3 + CloudFront (Scalable)

Pour plus de contrôle et de scalabilité.

### Étape 1 : Créez un bucket S3
```bash
aws s3 mb s3://kala-corporation-website
```

### Étape 2 : Upload des fichiers
```bash
aws s3 sync . s3://kala-corporation-website --exclude ".git/*" --exclude "node_modules/*"
```

### Étape 3 : Configurez le bucket pour le web
1. AWS S3 Console > Bucket > Properties
2. Static website hosting > Edit
3. Index document : `index.html`
4. Error document : `index.html`

### Étape 4 : Cloudfront CDN (optionnel)
1. AWS Cloudfront
2. Create distribution
3. Origin : votre bucket S3
4. HTTPS auto via ACM
5. Custom domain (CNAME)

---

## 🔐 SÉCURITÉ — Points Vérifier Avant Production

Avant de déployer, vérifiez :

- [ ] Numéro WhatsApp Business configuré dans `script.js`
- [ ] E-mail de contact à jour dans `index.html` et `styles.css`
- [ ] Pas de fichiers `.env` en ligne
- [ ] Tous les liens externes ont `rel="noopener noreferrer"`
- [ ] HTTPS activé (certificat SSL/TLS)
- [ ] Domaine pointant correctement vers le serveur
- [ ] Métadonnées OG mises à jour
- [ ] Analytics configurés (si souhaité)

---

## 🚨 TROUBLESHOOTING

### "Le site charge mais les styles ne s'appliquent pas"
- **Cause** : Chemins CSS incorrects
- **Solution** : Vérifiez que `styles.css` est dans le même dossier que `index.html`

### "Le bouton WhatsApp ne fonctionne pas"
- **Cause** : Numéro WhatsApp invalide
- **Solution** : Vérifiez le format dans `script.js` (code pays + numéro)

### "Les images ne chargent pas"
- **Cause** : Vous avez ajouté des `<img>` sans les uploader
- **Solution** : Créez un dossier `assets/` et uploadez vos images

### "Le site est lent après déploiement"
- **Cause** : Cache du navigateur
- **Solution** : Vide le cache (Ctrl+Shift+Del) ou force refresh (Ctrl+F5)

### "Domaine personnalisé ne fonctionne pas"
- **Cause** : DNS n'a pas pris effet ou mal configuré
- **Solution** : Attendez 24-48h, vérifiez les enregistrements DNS

---

## 📊 POST-DÉPLOIEMENT

### 1. Testez sur tous les appareils
- Desktop (Chrome, Firefox, Safari)
- Mobile (iOS, Android)
- Tablette

### 2. Validez le SEO
```
Google Search Console : https://search.google.com/search-console
```

### 3. Mettez à jour DNS
Si vous avez un domaine personnel :
```
DNS Records :
  A record → IP du serveur
  ou CNAME → votre fournisseur d'hébergement
```

### 4. Configurez les emails
Si vous utilisez un domaine personnalisé avec email :
```
MX Records → Votre service email (Gmail, Office 365, etc.)
SPF Record → pour authenticité
DKIM → pour sécurité
```

### 5. Monitorer les performances
- Lighthouse : https://web.dev/measure
- PageSpeed : https://pagespeed.web.dev
- Uptime : UptimeRobot.com

---

## 🔄 MISE À JOUR ET MAINTENANCE

### Mise à jour locale
```bash
# Éditez les fichiers localement
# Testez sur http://localhost:8000
# Poussez sur Git
git add .
git commit -m "Description des changements"
git push origin main
```

### Déploiement automatique
Avec Netlify/Vercel : Les changements se déploient automatiquement à chaque push sur `main`.

### Rollback en cas de problème
```bash
git revert HEAD
git push origin main
```

---

## 📞 SUPPORT HÉBERGEURS

- **Netlify** : support@netlify.com | Discord : netlify.dev
- **Vercel** : support.vercel.com
- **GitHub Pages** : github.com/support
- **AWS** : aws.amazon.com/support

---

**✅ Checklist finale de déploiement**

- [ ] Site testé localement
- [ ] Tous les liens fonctionnent
- [ ] Responsive sur mobile
- [ ] HTTPS activé
- [ ] Domaine personnalisé configuré
- [ ] Coordinates de contact vérifiées
- [ ] Google Analytics (optionnel) configuré
- [ ] Sitemap.xml et robots.txt accessibles
- [ ] Pas d'erreurs console
- [ ] WhatsApp fonctionne sur le site en ligne

---

**Vous êtes prêt ! 🎉**

Pour toute question ou problème, consultez le README.md ou les logs du serveur.
