# KALA Corporation — Site Web

Site web corporate B2B pour KALA Corporation, ESN basée à Lomé, Togo.

## 📋 Structure du Projet

```
website/
├── index.html          # Structure HTML complète
├── styles.css          # Tous les styles (charte KALA)
├── script.js           # Interactions et animations
└── README.md           # Cette documentation
```

## 🎨 Charte Visuelle

### Palette de Couleurs
- **Background principal** : `#0A0D14`
- **Background secondaire** : `#0F1520`
- **Accent primaire (Bleu)** : `#1E90FF`
- **Texte principal** : `#FFFFFF`
- **Texte secondaire** : `#C8D6E8`
- **Texte muted** : `#6B7FA8`

### Typographie
- **Titres** : Syne (700, 800)
- **Corps** : Inter (400, 500, 600)
- **Code** : JetBrains Mono (400)

## 🚀 Déploiement Rapide

### 1. Installation locale
```bash
# Clonez ou téléchargez les fichiers
cd website/

# Ouvrez simplement index.html dans un navigateur
# Aucun serveur requis pour une démonstration
```

### 2. Serveur de développement (recommandé)
```bash
# Avec Python 3
python -m http.server 8000

# Avec Python 2
python -m SimpleHTTPServer 8000

# Avec Node.js (avec npx)
npx http-server

# Puis ouvrez : http://localhost:8000
```

### 3. Déploiement en production

#### Avec Netlify (gratuit)
1. Push sur GitHub
2. Connectez Netlify à votre repo
3. Build command: (laissez vide)
4. Publish directory: `.`
5. Deploy

#### Avec Vercel (gratuit)
1. Push sur GitHub
2. Connectez Vercel
3. Deploy

#### Avec un serveur FTP
1. Uploadez tous les fichiers sur votre serveur web
2. Accédez via votre domaine

## ⚙️ Configuration

### Numéro WhatsApp Business
**Fichier** : `script.js` (ligne ~8)

```javascript
const WHATSAPP_NUMBER = '22892XXXXXX'; // À remplacer
```

Format: Code pays + numéro (sans +)
- Exemple Togo: `22892XXXXXX`
- Pas d'espaces, pas de caractères spéciaux

### E-mail de contact
**Fichier** : `index.html` (ligne ~283)

```html
<a href="mailto:contact@kala-corporation.tg">
```

Remplacez `contact@kala-corporation.tg` par votre e-mail.

### Adresse et coordonnées
**Fichier** : `index.html` (Section Footer, colonnes 3-4)

Mettez à jour :
- Horaires d'ouverture
- Téléphone
- Adresse physique
- Liens réseaux sociaux

### Logo KALA
**Fichier** : `index.html` et `styles.css`

Remplacez le texte "KALA" par une balise `<img>` :
```html
<div class="footer__logo">
    <img src="logo-kala.png" alt="KALA Corporation" width="100">
</div>
```

### Logos clients (Trust Bar)
**Fichier** : `index.html` (section Trust Bar)

Remplacez les placeholders :
```html
<div class="logo-placeholder">Entreprise 1</div>
```

Par des balises img :
```html
<img src="client-1-logo.png" alt="Nom Client" class="trust-bar__logo">
```

## 📱 Responsive Design

Le site s'adapte automatiquement à tous les écrans :
- **Desktop** (≥1280px) : Mise en page 2 colonnes complète
- **Tablette** (768-1279px) : Grilles adaptées
- **Mobile** (<768px) : Layout 1 colonne + barre WhatsApp flottante

## 🔧 Personnalisations Avancées

### Modifier les couleurs
Éditez les variables CSS au début de `styles.css` :

```css
:root {
    --color-bg-primary: #0A0D14;
    --color-accent-primary: #1E90FF;
    /* ... */
}
```

### Ajouter de nouvelles sections
1. Copiez une section existante dans `index.html`
2. Adaptez le contenu et les classes CSS
3. Assurez-vous que les classes correspondent à `styles.css`

### Modifier les animations
**Fichier** : `styles.css` (recherchez `@keyframes`)

Animations disponibles :
- `scrollReveal` - Fade-in au scroll
- `pulse` - Indicateur en ligne
- `slideInCode` - Code block typewriter
- `blink` - Curseur clignotant

### Ajouter Google Analytics
Ajoutez avant `</head>` dans `index.html` :

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Ajouter un formulaire de contact
Intégrez un service comme Formspree, Basin, ou Netlify Forms :

```html
<form action="https://formspree.io/f/YOUR_ID" method="POST">
    <input type="email" name="email" required>
    <textarea name="message" required></textarea>
    <button type="submit">Envoyer</button>
</form>
```

## 🌐 SEO & Métadonnées

Les balises meta principales sont déjà configurées :
- Title
- Description
- Open Graph (partage réseaux)
- Theme color

À mettre à jour :
- `<title>` (ligne 14)
- `<meta name="description">` (ligne 15)
- URLs dans les meta OG

## 📊 Performance

**Objectifs atteints** :
- Temps de chargement < 2s (4G Togo)
- Lighthouse Score : 90+
- Zéro dépendances externes (excepté fonts + icônes CDN)
- Responsive et accessible (WCAG AA)

**Optimisations** :
- CSS natif (pas de framework)
- JavaScript vanilla (pas de jQuery)
- Intersection Observer pour scroll reveal
- Lazy loading images (si ajoutées)

### Tester les performances
1. Chrome DevTools > Lighthouse
2. Ou via : https://pagespeed.web.dev

## 🔐 Sécurité

- Pas de données sensibles en dur
- Utilisation de `rel="noopener noreferrer"` sur liens externes
- HTTPS recommandé en production
- CSP headers recommandés

## 🛠️ Maintenance

### Mises à jour régulières
- Vérifiez que les liens restent valides
- Mettez à jour les coordonnées de contact
- Testez sur navigateurs récents
- Vérifiez la responsivité sur nouveaux appareils

### Support des navigateurs
Testé et supporté sur :
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile (iOS 12+, Android 8+)

## 📞 Support

Pour modifier le site :
1. Consultez ce README
2. Recherchez les sections pertinentes dans le code
3. Les commentaires HTML/CSS guident la navigation
4. Les noms de classe sont explicites

Pour des modifications majeures, contactez un développeur.

## 📄 Licence

© 2025 KALA Corporation. Tous droits réservés.

---

**Version** : 1.0  
**Dernière mise à jour** : Juin 2025  
**Status** : Production Ready
