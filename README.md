# AMA Champagne - Site Web de Distribution

Site web professionnel pour AMA Champagne, spécialisé dans la distribution de champagne et l'organisation de dégustations.

## Fonctionnalités

### 🍾 Page d'accueil
- Design élégant et moderne adapté à l'univers du champagne
- Présentation de la sélection de champagnes (Brut, Rosé, Prestige, Millésime)
- Section dégustation avec lien direct vers Calendly
- Présentation des avantages de l'espace client
- Informations de contact complètes

### 👤 Système d'authentification
- Inscription avec validation des données
- Connexion sécurisée
- Gestion de session via localStorage
- Options de connexion sociale (Google, Facebook) - interface prête

### 📊 Espace Client
- **Vue d'ensemble** : Statistiques personnelles, actions rapides, activité récente
- **Mes commandes** : Historique et suivi des commandes
- **Mes réservations** : Gestion des réservations de dégustation
- **Programme fidélité** : Carte Gold, points, récompenses
- **Mon profil** : Modification des informations personnelles

### 🎯 Réservation de dégustation
- Intégration Calendly pour la réservation : https://calendly.com/contact-amachampagne/30min
- Accessible depuis plusieurs points du site
- Réservation prioritaire pour les membres

## Structure du projet

```
siteama/
├── index.html              # Page d'accueil
├── login.html              # Page de connexion/inscription
├── client-dashboard.html   # Tableau de bord client
├── styles.css              # Tous les styles
├── script.js               # Toutes les fonctionnalités JavaScript
└── README.md               # Ce fichier
```

## Installation et utilisation

1. Cloner le repository
2. Ouvrir `index.html` dans un navigateur web
3. Aucune installation ou serveur nécessaire - fonctionne en local !

## Technologies utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Design responsive avec Grid et Flexbox
- **JavaScript** : Fonctionnalités interactives
- **LocalStorage** : Stockage des données utilisateurs
- **Google Fonts** : Playfair Display & Montserrat

## Fonctionnalités JavaScript

- Système d'authentification complet
- Gestion de session utilisateur
- Navigation dans le tableau de bord
- Système de notifications
- Animations scroll reveal
- Smooth scrolling
- Formulaires avec validation

## Design

- **Palette de couleurs** : Noir, Or (champagne), Blanc
- **Typographie** : Playfair Display (titres), Montserrat (texte)
- **Style** : Élégant, luxueux, moderne
- **Responsive** : Optimisé pour mobile, tablette et desktop

## Compte de démonstration

Pour tester l'espace client, vous pouvez :
1. Créer un nouveau compte via le formulaire d'inscription
2. Ou décommenter la fonction `initializeDemoData()` dans script.js pour avoir un compte démo :
   - Email : jean.dupont@example.com
   - Mot de passe : demo123

## Liens importants

- **Réservation dégustation** : https://calendly.com/contact-amachampagne/30min
- **Email contact** : contact@amachampagne.fr

## Améliorations futures possibles

- Backend avec base de données réelle
- Système de paiement en ligne
- Catalogue de produits dynamique
- Système de notification par email
- API de gestion des commandes
- Chat en direct
- Blog/actualités
- Galerie photos des événements

## Licence

© 2024 AMA Champagne. Tous droits réservés.

---

**Note** : L'abus d'alcool est dangereux pour la santé, à consommer avec modération.
