# 🚀 KALA Corporation — Guide Démarrage Rapide

Bienvenue ! Voici comment démarrer avec votre site KALA Corporation en 5 minutes.

---

## ⚡ 5 Minutes pour Commencer

### 1. Ouvrir le site localement
```bash
# Option A : Double-cliquez simplement sur index.html
# Option B : Utilisez un serveur local
cd e:\MARC\ SANVI\ENTREPRISE\WEBSITE
python -m http.server 8000
# Ouvrez http://localhost:8000
```

### 2. Configurer votre numéro WhatsApp
**Fichier** : `script.js` (ligne ~8)
```javascript
const WHATSAPP_NUMBER = '22892XXXXXX'; // REMPLACEZ PAR VOTRE NUMÉRO
```

Exemple pour Togo :
```javascript
const WHATSAPP_NUMBER = '22892123456'; // Sans +, sans espaces
```

### 3. Configurer votre e-mail
**Fichier** : `index.html` (ligne ~283, section Footer)

Cherchez et remplacez :
```html
contact@kala-corporation.tg
```

Par votre e-mail réel.

### 4. Tester les boutons
- Cliquez sur "Discutons de votre projet"
- Cliquez sur "Contacter sur WhatsApp"

Les deux doivent ouvrir WhatsApp avec un message pré-rempli.

### 5. Déployer en ligne
Choisissez **une** option :

#### Option A : Netlify (Recommandé - 5 min)
1. Allez sur [netlify.com](https://netlify.com)
2. Créez un compte gratuit
3. Drag & drop le dossier WEBSITE
4. Votre site est live ! 🎉

#### Option B : Vercel (aussi gratuit)
1. Allez sur [vercel.com](https://vercel.com)
2. Créez un compte avec GitHub
3. Importez votre repo
4. Deploy en 1 clic

#### Option C : Votre serveur FTP
Demandez les identifiants à votre hébergeur et uploadez les fichiers.

---

## 📁 Structure des Fichiers Expliquée

```
website/
├── index.html          ← Le cœur : structure du site
├── styles.css          ← Tout ce qui est beau (design)
├── script.js           ← Ce qui bouge (animations, interactions)
├── README.md           ← Documentation complète
├── DEPLOYMENT_GUIDE.md ← Comment mettre en ligne
├── MAINTENANCE.md      ← Comment l'entretenir
├── CHANGELOG.md        ← Historique des versions
└── [autres fichiers]   ← Configuration serveur
```

---

## 🎨 Personnalisations Communes

### Changer les couleurs
**Fichier** : `styles.css` (lignes 8-35)

```css
:root {
    --color-bg-primary: #0A0D14;        /* Fond noir KALA */
    --color-accent-primary: #1E90FF;   /* Bleu électrique */
    /* ... */
}
```

Changez simplement les couleurs hex.

### Modifier le texte
Cherchez simplement le texte dans `index.html` et remplacez-le :
- "Votre équipe tech." → votre phrase
- "Nos services" → votre titre
- "50" → votre nombre de clients

### Ajouter un logo
Créez une image (300x100px recommandé) et mettez-la dans `index.html` :

**Ligne ~45 (Hero)** :
```html
<!-- Remplacez ce texte -->
<span>KALA</span>

<!-- Par une image -->
<img src="mon-logo.png" alt="KALA Corporation" width="100">
```

**Ligne ~283 (Footer)** :
```html
<div class="footer__logo">KALA</div>
```

Remplacez par :
```html
<div class="footer__logo">
    <img src="mon-logo.png" alt="KALA" width="100">
</div>
```

---

## 🔧 Configuration Finale Avant Déploiement

### Checklist Rapide
- [ ] Numéro WhatsApp configuré dans `script.js`
- [ ] E-mail de contact mis à jour dans `index.html`
- [ ] Pas de texte "TODO" ou "À remplir"
- [ ] Le site charge sans erreurs (F12 console vide)
- [ ] Boutons cliquables testés
- [ ] Site beau sur mobile (testez avec F12)

### Tester avant de déployer
```bash
# Ouvrez DevTools
Touche F12 ou Clic droit > Inspecter

# Vérifiez :
# - Console : aucune erreur (rouge)
# - Network : pas de fichiers 404
# - Éléments : structure HTML correcte
```

---

## 🌍 Déployer en 3 Clics (Netlify)

1. **Allez sur** : https://netlify.com/drop
2. **Drag & drop** : Le dossier WEBSITE
3. **Attendez** : 2 minutes maximum

Votre site aura une URL comme : `competent-marmot-94f.netlify.app`

### Ajouter votre domaine (optionnel)
1. Achetez un domaine : [namecheap.com](https://namecheap.com) ou [godaddy.com](https://godaddy.com)
2. Dans Netlify : Site settings > Domain management > Custom domain
3. Suivez les instructions

---

## 🆘 Problèmes Courants

### "Le site ne charge pas"
- [ ] Vérifiez que tous les fichiers sont dans le même dossier
- [ ] Vérifiez qu'il n'y a pas d'erreurs console (F12)
- [ ] Testez sur un autre navigateur

### "WhatsApp ne fonctionne pas"
- [ ] Vérifiez le format du numéro (pas de +, pas d'espaces)
- [ ] Testez sur votre téléphone
- [ ] Vérifiez que le numéro a WhatsApp installé

### "Les emails n'arrivent pas"
- [ ] Vérifiez l'adresse e-mail (pas de typo)
- [ ] Cherchez dans le dossier SPAM
- [ ] Testez avec un autre navigateur

### "Site lent"
- [ ] Vous avez des images très lourdes ? Compressez-les
- [ ] Attendez 24h après le déploiement (DNS)
- [ ] Testez sur 4G (ouvrez DevTools > Network > throttling)

---

## 📞 Ressources Utiles

### Documentation Complète
- [README.md](README.md) - Vue d'ensemble complète
- [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) - Toutes les options de déploiement
- [MAINTENANCE.md](MAINTENANCE.md) - Comment entretenir le site
- [CHECKLIST_PRELANCEMENT.md](CHECKLIST_PRELANCEMENT.md) - Avant de lancer

### Outils Recommandés
- **Tester la vitesse** : https://pagespeed.web.dev
- **Tester sur mobile** : Chrome DevTools (F12)
- **Vérifier les liens cassés** : https://www.deadlinkchecker.com
- **Compresser des images** : https://imagecompressor.com

### Hébergeurs Recommandés
- **Netlify** : netlify.com (gratuit, facile)
- **Vercel** : vercel.com (gratuit, rapide)
- **GitHub Pages** : github.com (très gratuit, technique)

---

## ✅ Les 3 Prochaines Étapes

### Maintenant (5 minutes)
1. ✅ Configurez WhatsApp et e-mail
2. ✅ Testez les boutons
3. ✅ Vérifiez sur mobile

### Cette semaine
1. ⏰ Déployez le site (Netlify/Vercel/FTP)
2. ⏰ Configurez Google Analytics (optionnel)
3. ⏰ Testez depuis votre téléphone en ligne

### Mois prochain
1. 📅 Vérifiez les stats de visite
2. 📅 Répondez aux premiers contacts
3. 📅 Planifiez les améliorations

---

## 🎓 Prochaines Améliorations (Optionnel)

Une fois votre site en ligne, envisagez :

- **Blog** : Partager des conseils IT
- **Testimonials** : Ajouter des avis clients
- **Contact Form** : Formulaire plus avancé
- **Multi-langue** : Français + Anglais
- **Chat Widget** : Chat en direct (Intercom, Drift)

Tout cela peut être ajouté graduellement.

---

## 🚀 Vous êtes Prêt !

Félicitations 🎉 ! Votre site KALA Corporation est prêt.

**Prochaine étape** :
1. Configurez votre numéro WhatsApp
2. Déployez sur Netlify/Vercel
3. Partagez avec votre équipe
4. Collectez vos premiers leads !

---

### Questions ?
Consultez :
- README.md pour la documentation complète
- DEPLOYMENT_GUIDE.md pour les détails de déploiement
- Code comments dans les fichiers

**Bonne chance ! 🚀**

---

*Quick Start v1.0 | Créé : Juin 2025 | KALA Corporation*
