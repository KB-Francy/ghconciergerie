# Conciergerie Pontault-Combault - TODO

## Design et Structure
- [x] Définir la palette de couleurs et le style visuel
- [x] Générer le logo de la conciergerie
- [x] Générer l'image hero pour la page d'accueil
- [x] Générer les images pour les sections de services

## Pages et Sections
- [x] Section Hero avec présentation de la conciergerie
- [x] Section À propos avec informations sur Pontault-Combault
- [x] Section Services pour particuliers
- [x] Section Services pour entreprises
- [x] Section Avantages de la conciergerie
- [x] Section Témoignages clients
- [x] Section Contact avec formulaire et informations
- [x] Footer avec liens et informations légales

## Fonctionnalités
- [x] Navigation responsive avec menu mobile
- [x] Formulaire de contact fonctionnel
- [x] Animations et transitions fluides
- [x] Design responsive pour mobile, tablette et desktop
- [x] Optimisation des images

## Finalisation
- [x] Vérification complète du site
- [x] Tests de responsivité
- [x] Création du checkpoint

## Mise à jour avec informations Goo-Home Conciergerie
- [x] Mettre à jour le nom et logo vers Goo-Home Conciergerie
- [x] Changer la palette de couleurs (doré #CDAF63 au lieu de l'or actuel)
- [x] Mettre à jour les coordonnées réelles (téléphone, email, adresse)
- [x] Remplacer les services génériques par les services de gestion locative
- [x] Ajouter les formules Standard, Premium, Luxe avec tarifs
- [x] Mettre à jour la zone d'intervention
- [x] Ajouter les informations sur Goo-VTC (transferts)
- [x] Mettre à jour le slogan "Simplifiez vos locations, on s'occupe de tout"

## Intégration grille tarifaire détaillée
- [x] Ajouter section tarification avec exemples de revenus
- [x] Intégrer les options supplémentaires (blanchisserie, maintenance, etc.)
- [x] Ajouter les conditions de facturation
- [ ] Créer un calculateur de revenus interactif
- [x] Ajouter les projections annuelles

## Intégration Stripe pour paiements (Reporté)
- [x] Ajouter la fonctionnalité Stripe au projet (prêt pour plus tard)
- [ ] Créer les produits Stripe pour les formules (Standard, Premium, Luxe)
- [ ] Créer les produits Stripe pour les options supplémentaires
- [ ] Intégrer le formulaire de paiement sur la page
- [ ] Créer une page de succès après paiement
- [ ] Tester les paiements en mode test

## Optimisation SEO
- [x] Ajouter meta description et og:tags
- [x] Créer un sitemap.xml
- [x] Ajouter robots.txt
- [x] Optimiser les titres et balises H1-H6
- [x] Ajouter schema.json pour données structurées
- [x] Optimiser les images (alt text, compression)
- [ ] Ajouter breadcrumbs structurés
- [ ] Créer une page /blog ou actualités
- [x] Ajouter Google Analytics (Umami déjà intégré)
- [ ] Créer un plan de contenu pour le blog

## Section Blog
- [x] Créer la page /blog avec liste des articles
- [x] Rédiger le premier article sur les avantages de la gestion locative
- [x] Créer la page article individuelle
- [x] Ajouter navigation vers le blog
- [ ] Ajouter métadonnées SEO pour les articles
- [x] Créer un système de catégories d'articles

## Amélioration Section Témoignages
- [x] Ajouter plus de témoignages clients (5-6 minimum)
- [x] Ajouter des évaluations par étoiles visuelles
- [x] Inclure les informations du client (nom, type de bien, durée d'utilisation)
- [x] Ajouter des photos de profil des clients
- [ ] Créer un carrousel de témoignages interactif
- [x] Ajouter des statistiques (taux de satisfaction, nombre de clients)

## Intégration Avis Google et Trustpilot
- [ ] Créer une section d'avis vérifiés sur la page d'accueil
- [ ] Intégrer le widget Google Reviews
- [ ] Intégrer le widget Trustpilot
- [ ] Ajouter des avis statiques en attente de l'intégration API
- [ ] Afficher les badges de certification Google et Trustpilot
- [ ] Ajouter des liens vers les profils Google Business et Trustpilot

## Nettoyage du contenu
- [x] Supprimer uniquement "Accueil bilingue personnalisé" de la formule Premium

## Page FAQ
- [x] Créer la page FAQ (/faq)
- [x] Ajouter questions sur les commissions et tarifs
- [x] Ajouter questions sur le processus d'inscription
- [x] Ajouter questions sur les délais de paiement
- [x] Ajouter questions sur les services inclus
- [x] Ajouter questions sur les options supplémentaires
- [x] Ajouter questions sur la résiliation
- [x] Intégrer un système d'accordéon/collapsible
- [x] Ajouter la FAQ à la navigation
- [x] Optimiser pour le SEO (schema FAQ)

## Intégration Chatbot IA
- [x] Créer le composant Chatbot
- [x] Intégrer les réponses intelligentes basées sur les données
- [x] Ajouter le système de détection de questions
- [x] Positionner le chatbot en coin inférieur droit
- [x] Ajouter animation et transitions
- [x] Tester les réponses du chatbot

## Corrections Navigation Blog/FAQ
- [ ] Vérifier les routes Blog et FAQ dans App.tsx
- [ ] Vérifier que les pages Blog.tsx et FAQ.tsx existent
- [ ] Corriger les problèmes de navigation
- [ ] Tester les liens Blog et FAQ

## Intégration Base de Données + Emails
- [x] Ajouter la fonctionnalité web-db-user au projet
- [x] Créer la table contact_messages dans le schéma
- [x] Implémenter les procédures tRPC pour sauvegarder les messages
- [x] Configurer l'envoi automatique d'emails via notifyOwner()
- [x] Intégrer le formulaire avec les appels tRPC
- [x] Tester l'envoi et la réception des messages
- [x] Vérifier les notifications par email

## Dashboard Propriétaire Sécurisé
- [x] Créer la page /dashboard avec authentification
- [x] Afficher la liste des messages reçus
- [x] Ajouter la fonctionnalité marquer comme lu/répondu
- [x] Créer un système de filtrage et recherche
- [x] Ajouter les statistiques (messages reçus, taux de conversion)
- [x] Créer une page de détail pour chaque message

## Formulaire de Devis Avancé
- [x] Créer la page /devis avec formulaire avancé
- [x] Ajouter les champs spécifiques (type de bien, localisation, formule)
- [x] Implémenter le calcul automatique des revenus
- [x] Ajouter une preview des revenus potentiels
- [x] Créer un système de comparaison des formules
- [x] Intégrer le formulaire avec la base de données

## Amélioration Dashboard - Filtrage et Tri Avancé
- [x] Ajouter le tri par date (croissant/décroissant)
- [x] Ajouter le tri par statut
- [x] Ajouter le tri par type de demande (contact, devis, autre)
- [x] Créer un système de filtres multiples
- [x] Ajouter des options de tri personnalisé
- [ ] Implémenter la persistance des préférences de tri

## Système de Notifications en Temps Ré## Système de Notifications en Temps Réel
- [x] Créer les tables propriétaires et notifications dans la base de données
- [x] Configurer les notifications par email pour nouveaux messages
- [x] Configurer les notifications par email pour demandes de devis
- [x] Ajouter les préférences de notifications au profil propriétaire
- [x] Implémenter les webhooks pour notifications instantanées
- [x] Créer les templates d'emails de notification

## Admin Panel - Gestion des Propriétaires
- [x] Créer la page /admin pour les administrateurs
- [x] Implémenter la liste des propriétaires
- [x] Ajouter la fonctionnalité d'ajout de propriétaire
- [x] Ajouter la fonctionnalité de modification de propriétaire
- [x] Ajouter la fonctionnalité de suppression de propriétaire
- [x] Gérer les accès et permissions des propriétaires
- [x] Ajouter les statistiques globales (messages, devis, taux de conversion)

## Export de Données et Rapports Avancés
- [x] Ajouter la fonctionnalité d'export en CSV
- [x] Ajouter la fonctionnalité d'export en PDF
- [x] Créer une page de rapports d'activité
- [ ] Ajouter des graphiques (Chart.js) pour les statistiques
- [ ] Implémenter les filtres de date pour les rapports
- [ ] Ajouter les tendances mensuelles

## Système de Tags Personnalisés
- [x] Ajouter une table tags dans la base de données
- [x] Créer une interface pour ajouter/modifier les tags
- [x] Implémenter l'association tags-messages
- [x] Ajouter le filtrage par tags
- [x] Créer une gestion des tags dans l'admin panel

## Corrections Urgentes
- [ ] Corriger le problème de navigation entre FAQ/Blog et autres pages
