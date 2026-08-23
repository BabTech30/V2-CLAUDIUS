# 🔧 Multitech34 - Site Web Officiel

> **Bastien, artisan plombier chauffagiste RGE à Lattes et Montpellier**

---

## 📋 Description

Site vitrine professionnel pour Multi-Technique Montpellier (Multitech34), entreprise de plomberie, chauffage et climatisation intervenant sur Montpellier et sa région.

### Services proposés :
- 💧 **Plomberie** : Dépannage, recherche de fuite, installation
- 🔥 **Chauffage** : PAC, chaudières, entretien
- ❄️ **Climatisation** : Installation, maintenance, dépannage
- 🛠️ **Multiservices** : Dépannages d'urgence 24/7

### Zone d'intervention :
- Montpellier et métropole
- Lattes, Pérols, Castelnau-le-Lez, Mauguio
- Littoral : Palavas, Grau du Roi, Grande Motte

---

## 📁 Structure des fichiers

```
multitech34/
├── index.html              # Page d'accueil
├── plomberie.html          # Services plomberie
├── chauffage.html          # Services chauffage
├── climatisation.html      # Services climatisation
├── depannage.html          # Multiservices / Dépannage
├── contact.html            # Formulaire de contact
├── boutique.html           # Boutique en ligne (forfaits)
├── reservation.html        # Système de réservation
├── confirmation.html       # Page de confirmation
├── faq.html                # Questions fréquentes
│
├── lattes.html             # Page locale Lattes
├── montpellier.html        # Page locale Montpellier
├── perols.html             # Page locale Pérols
├── castelnau.html          # Page locale Castelnau
├── mauguio.html            # Page locale Mauguio
├── littoral.html           # Page locale Littoral
│
├── styles.css              # Feuille de styles principale
├── multitech34.js          # Scripts JavaScript
│
├── sitemap.xml             # Plan du site pour SEO
├── robots.txt              # Instructions moteurs de recherche
├── llms.txt                # Instructions pour IA (ChatGPT, etc.)
│
└── images/
    ├── multitech34.jpg
    ├── multitech34_2.jpg
    ├── Logocapeb.jpg
    ├── installationclimatiseurLattes.jpg
    ├── installationmultisplitperol.jpg
    ├── entretienspanneauxsolairemontpellier.jpg
    └── unnamed4-8.jpg
```

---

## 🚀 Déploiement

### Option 1 : GitHub Pages
```bash
# Cloner le repo
git clone https://github.com/[votre-username]/multitech34.git

# Aller dans le dossier
cd multitech34

# Pousser les modifications
git add .
git commit -m "Mise à jour du site"
git push origin main
```

### Option 2 : Hébergement classique
Uploader tous les fichiers via FTP à la racine de votre hébergement.

### Option 3 : Netlify / Vercel
Glisser-déposer le dossier sur netlify.com/drop

---

## ⚙️ Configuration

### Domaine
Le site est configuré pour : `https://www.multi-technique-montpellier.fr`

Pour changer le domaine, modifier dans tous les fichiers HTML :
- Les balises `<link rel="canonical">`
- Les URLs dans le Schema.org JSON-LD
- Le fichier `sitemap.xml`

### Contact
- **Téléphone** : 06 49 95 52 98
- **Email** : contact@multitech34.fr
- **Adresse** : 18 plan de New York, 34970 Lattes

---

## 🎨 Technologies utilisées

- **HTML5** sémantique avec Schema.org
- **CSS3** avec Tailwind CSS (classes utilitaires)
- **JavaScript** vanilla pour les interactions
- **Font Awesome** pour les icônes
- **Google Fonts** : Inter, Outfit

---

## 📱 Responsive Design

Le site est optimisé pour :
- 📱 Mobile (< 768px)
- 📱 Tablette (768px - 1024px)
- 💻 Desktop (> 1024px)

---

## 🔍 SEO & Optimisations

### Implémenté :
- ✅ Balises meta optimisées
- ✅ Schema.org LocalBusiness, Service, Product
- ✅ Sitemap XML
- ✅ Robots.txt
- ✅ Pages locales (SEO géolocalisé)
- ✅ llms.txt pour indexation IA

### Core Web Vitals :
- Images optimisées
- CSS minifié
- Chargement asynchrone des fonts

---

## 📞 Support

Pour toute question technique :
- Créer une issue sur GitHub
- Contacter le développeur

---

## 📝 Changelog

### Version 2.1 (23/08/2026)
- ✅ Correction définitive de l'encodage (mojibake résiduel sur llms.txt, robots.txt, sitemap.xml, multitech34.js et la dédicace footer de 16 pages — la v2.0 n'avait pas tout corrigé)
- 🐛 Réparation de 3 pages HTML tronquées en fin de fichier (perols.html, castelnau.html, mauguio.html) qui ne chargeaient jamais multitech34.js (menu mobile et chat Madison inactifs)
- 🐛 Réparation de boutique.html tronquée (script de gestion des onglets incomplet)
- 🐛 Correction du lien de redirection cassé après commande (reservation.html pointait vers une URL invalide)
- 🔍 SEO technique : balises Open Graph / Twitter Card, preconnect, canonical et meta description manquants ajoutés sur les 16 pages ; dates sitemap.xml actualisées
- 🖼️ Nouvelle section "Nos réalisations" en page d'accueil utilisant enfin les vraies photos de chantier (auparavant présentes dans le dépôt mais jamais affichées sur le site)
- ♿ Ajout d'attributs aria-label sur les boutons/liens icône seule (menu mobile, appel, chat Madison)
- 🛡️ Ajout d'un champ anti-spam (honeypot) sur les formulaires de contact et de commande
- 🖼️ Attributs width/height/loading="lazy" sur les images pour réduire les décalages de mise en page

### Version 2.0 (29/12/2025)
- ✅ Correction complète de l'encodage UTF-8
- ✅ Tous les accents français corrigés
- ✅ Emojis du menu mobile corrigés
- ✅ Dédicace footer restaurée

### Version 1.0 (28/12/2025)
- 🎉 Lancement initial
- 51 modifications appliquées (prix, contenus, footer)

---

## 📜 Licence

© 2025 Multitech34 - Tous droits réservés

---

*Créé avec amour pour ❤️ Lucille ❤️ — Grâce à Dieu, pour sa gloire.*
