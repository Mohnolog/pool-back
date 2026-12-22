# Déploiement du backend

Ce document décrit deux options simples pour déployer l'API Node.js du repository.

Prérequis
- Compte GitHub (repo connecté à GitHub)
- Compte Render (https://render.com) ou Railway (https://railway.app)
- (Optionnel) compte Docker Hub ou usage de GitHub Container Registry (GHCR)

Variables d'environnement requises
- MONGODB_URI
- PORT (Render/Railway injecte souvent un `PORT` automatiquement)
- CLOUDINARY_NAME
- CLOUDINARY_API_KEY
- CLOUDINARY_API_SECRET
- ADMIN_SECRET_KEY (clé exigée pour s'inscrire comme Admin ; sans elle, l'inscription Admin est refusée)

Option 1 — Déploiement direct via Render (recommandé pour simplicité)
1. Aller sur Render et créer un nouveau service Web.
2. Connecter votre dépôt GitHub `Mohnolog/pool-back`.
3. Choisir "Docker" ou "Node". Si Dockerfile présent, Render utilisera Dockerfile.
4. Définir la commande de démarrage : `npm start` (ou laisser Render détecter).
5. Ajouter les variables d'environnement (MONGODB_URI, CLOUDINARY_*) dans l'interface Render.
6. Déployer et vérifier les logs.

Option 2 — Déploiement via Railway
1. Se connecter à Railway et créer un nouveau projet.
2. Linker le repo GitHub `Mohnolog/pool-back`.
3. Railway détecte automatiquement le build (ou utilisez Dockerfile).
4. Définir les variables d'environnement dans le dashboard Railway.
5. Déployer et vérifier les logs.

Option 3 — Construire une image Docker et la publier (CI)
1. Ajouter un workflow GitHub Actions pour builder et push sur GHCR ou Docker Hub.
2. Configurer un secret `CR_PAT` (si Docker Hub) ou utiliser `GITHUB_TOKEN` pour GHCR.
3. Déployer ensuite l'image sur votre service d'hébergement en utilisant l'image publiée.

Notes de sécurité
- Ne pas committer votre `.env` (il est déjà dans `.gitignore`).
- Stocker les variables sensibles dans les secrets du service cloud.

Si vous voulez, je peux :
- créer un workflow GitHub Actions pour builder/publier l'image Docker sur GHCR, ou
- préparer un `render.yaml` pour déploiement infra-as-code sur Render.
