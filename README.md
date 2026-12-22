# BagPool – API de calcul des excédents bagages (back-end)

API REST de l'application BagPool, qui calcule l'excédent de poids et le prix à facturer pour un passager voyageant avec plusieurs bagages en soute. Projet né à l'escale Air France de Paris-CDG et présenté au service Vente d'Air France en mars 2025.

**Front-end :** [Mohnolog/front-pool](https://github.com/Mohnolog/front-pool) · **Démo :** https://front-pool.netlify.app/

## Logique métier

1. Le poids de chaque bagage est saisi (jusqu'à 10 bagages par catégorie).
2. Un middleware applique la tolérance : un bagage de 24 kg est compté comme 23 kg.
3. La franchise totale dépend du nombre de bagages et de leur catégorie (23 kg par bagage YBag, 32 kg par bagage JBag) ; la franchise non utilisée d'un JBag compense le reste.
4. L'excédent est converti en prix par tranches de poids.
5. Le résultat est enregistré comme un ticket rattaché à l'utilisateur.

Un bagage de plus de 32 kg est refusé, sans calcul. Un seul bagage YBag est gratuit : la franchise groupée couvre au moins deux bagages (2 × 23 kg), soit plus que les 32 kg maximum.

## Stack

- Node.js, Express
- MongoDB, Mongoose
- Cloudinary (photos de profil), express-fileupload
- Authentification par token (Bearer), mots de passe salés et hachés
- Rôles Admin / Utilisateur via un middleware dédié
- Dockerfile et workflow GitHub Actions de build d'image ; déploiement sur Render

## Routes principales

| Méthode | Route | Rôle |
| --- | --- | --- |
| POST | `/user/signup` | Créer un compte |
| POST | `/user/login` | Se connecter |
| POST | `/user/demo` | Se connecter au compte de démonstration (tickets remis à zéro) |
| GET | `/getAllUsers` | Lister les utilisateurs (Admin) |
| GET | `/user/:userId` | Consulter un utilisateur |
| DELETE | `/user/delete/:userId` | Supprimer un utilisateur et ses tickets |
| POST | `/excess/create` | Calculer et enregistrer un excédent |
| PUT | `/excess/update/:id` | Modifier un calcul |
| GET | `/collection/:id` | Consulter un ticket |
| GET | `/collections` | Lister tous les tickets (Admin) ou les siens |
| GET | `/user/collections` | Lister ses propres tickets |
| DELETE | `/excess/delete/:id` | Supprimer un ticket |

## Lancer le projet en local

```bash
git clone https://github.com/Mohnolog/pool-back.git
cd pool-back
npm i
cp .env.example .env   # puis renseigner les valeurs
npx nodemon index.js
```

En production, le serveur démarre avec `npm start`.

Variables d'environnement : `MONGODB_URI`, `PORT`, `CLOUDINARY_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`. Le déploiement est détaillé dans [DEPLOY.md](DEPLOY.md).

## Auteur

**Mohamed Zaoui**, développeur full stack JavaScript et agent d'escale à Paris-CDG
[LinkedIn](https://www.linkedin.com/in/mohamed-z-10336a174/) · [GitHub](https://github.com/Mohnolog)
