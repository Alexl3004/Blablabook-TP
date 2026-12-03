# 📚 Blablabook

![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18-4169E1?logo=postgresql&logoColor=white)
![Svelte](https://img.shields.io/badge/Svelte-Vite-FF3E00?logo=svelte&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)
![Vercel](https://img.shields.io/badge/Déployé_sur-Vercel-000000?logo=vercel&logoColor=white)

**Blablabook** est une application web de gestion de bibliothèque personnelle et sociale : les lecteurs explorent un catalogue de plus de 25 000 livres, constituent leur collection et suivent l'avancement de leurs lectures.

**Démo en ligne : [blablabook-tp.vercel.app](https://blablabook-tp.vercel.app)**

> Projet réalisé dans le cadre de la formation DWWM chez O'Clock, en équipe de 4 personnes.

## Fonctionnalités

### Catalogue et recherche

- Catalogue paginé, trié par « Plus récents » ou par titre (A-Z / Z-A, ponctuation de tête ignorée)
- Recherche par titre ou auteur avec suggestions pendant la frappe (couverture, auteur, année), utilisable au clavier
- Page de résultats avec le nombre de livres trouvés et des conseils quand rien ne correspond
- Fiche détaillée de chaque livre (couverture, auteur, année, résumé)
- Suggestions de livres renouvelées à chaque visite (carrousel)

### Espace personnel

- Inscription et connexion sécurisées, sans quitter la page en cours
- Collection personnelle avec 5 statuts : à lire, en cours, lu, en pause, abandonné
- Accueil connecté en tableau de bord : compteurs par statut, « Continuer ma lecture » (marquer comme lu en un clic) et « Ma pile à lire » (« Je commence »)
- Collection filtrable par statut, filtre conservé dans l'URL (`/collection?statut=lu`)
- Profil : modification du pseudo, de l'email et du mot de passe (jauge de robustesse), suppression du compte

### Interface et accessibilité

- Design responsive, du mobile au grand écran (grilles en pleine largeur)
- Cartes fantômes pendant les chargements
- Contrastes conformes WCAG 2.2 AA et focus clavier visible
- Bandeau signalant le caractère démonstratif du site

---

## 🛠️ Stack technique

| Couche              | Technologies                         |
| ------------------- | ------------------------------------ |
| **Frontend**        | Svelte, Vite                         |
| **Backend**         | Node.js, Express, Sequelize, API REST |
| **Base de données** | PostgreSQL                           |
| **Infrastructure**  | Docker, Docker Compose               |
| **Déploiement**     | Vercel                               |

---

## 🏗️ Architecture

```
Blablabook-TP/
├── api/                 # API REST (Node.js / PostgreSQL)
├── client/              # Interface utilisateur (Svelte / Vite)
├── docs/                # Conception : design, MCD/MLD, wireframes, user stories
├── .docker.env.exemple  # Modèle des variables d'environnement
└── docker-compose.yml   # Orchestration des services
```

| Service             | Conteneur             | Port   | Image / Runtime                 |
| ------------------- | --------------------- | ------ | ------------------------------- |
| **API**             | `blablabook-api`      | `3000` | Node.js 24-alpine               |
| **Client**          | `blablabook-client`   | `5173` | Node.js 24-alpine (Svelte/Vite) |
| **Base de données** | `blablabook-database` | `5432` | PostgreSQL 18-alpine            |

### Modèle de données

![MCD](docs/MCD/MCD.png)

---

## 🚀 Installation

### Prérequis

- [Docker](https://docs.docker.com/get-docker/) et Docker Compose
- _(Sans Docker)_ Node.js 24+ et PostgreSQL 18+

### Avec Docker (recommandé)

1. **Cloner le dépôt**

   ```bash
   git clone https://github.com/Alexl3004/Blablabook-TP.git
   cd Blablabook-TP
   ```

2. **Configurer l'environnement** : copier le modèle puis renseigner les valeurs

   ```bash
   cp .docker.env.exemple .docker.env
   ```

3. **Lancer les services**

   ```bash
   docker compose up -d
   ```

4. **Accéder à l'application**
   - Client : <http://localhost:5173>
   - API : <http://localhost:3000>

Pour arrêter les services : `docker compose down`

### Sans Docker

```bash
# API
cd api
npm install
npm run dev

# Client (dans un autre terminal)
cd client
npm install
npm run dev
```

### Variables d'environnement

| Variable            | Description             | Exemple      |
| ------------------- | ----------------------- | ------------ |
| `POSTGRES_USER`     | Utilisateur de la base  | `blablabook` |
| `POSTGRES_PASSWORD` | Mot de passe de la base | `changeme`   |
| `POSTGRES_DB`       | Nom de la base          | `blablabook` |

---

## 📡 API

La liste complète des routes est disponible ici : [Liste des routes](docs/Modelisation/Liste%20des%20routes.md).

| Méthode  | Route                  | Description                                                            | Auth |
| -------- | ---------------------- | ---------------------------------------------------------------------- | ---- |
| `POST`   | `/auth/register`       | Créer un compte                                                        | ❌   |
| `POST`   | `/auth/login`          | Se connecter (renvoie un JWT)                                          | ❌   |
| `GET`    | `/book`                | Lister les livres (`page`, `limit`, `order` : `recent`, `A-Z`, `Z-A`)  | ❌   |
| `GET`    | `/book/search`         | Rechercher par titre ou auteur (`q`, `limit` optionnel)                | ❌   |
| `GET`    | `/book/random`         | 20 livres au hasard                                                    | ❌   |
| `GET`    | `/book/:id`            | Détail d'un livre                                                      | ❌   |
| `GET`    | `/collection`          | Ma collection (`status` optionnel)                                     | ✅   |
| `POST`   | `/book/:id/collection` | Ajouter un livre à ma collection                                       | ✅   |
| `PATCH`  | `/book/:id/collection` | Changer le statut d'un livre                                           | ✅   |
| `DELETE` | `/book/:id/collection` | Retirer un livre de ma collection                                      | ✅   |
| `GET`    | `/user/me`             | Mon profil                                                             | ✅   |
| `PATCH`  | `/user/me`             | Modifier mon profil                                                    | ✅   |
| `DELETE` | `/user/me`             | Supprimer mon compte                                                   | ✅   |

---

## 📂 Documentation

Toute la phase de conception est dans le dossier [`docs/`](./docs) :

| Thème               | Contenu                                                                                                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Projet**          | [Présentation du projet](docs/Modelisation/Présentation%20du%20projet.md), [User stories](docs/Modelisation/User_stories.md), [Liste des technologies](docs/Modelisation/Liste%20des%20technologies.md) |
| **Base de données** | [MCD](docs/MCD/mcd.md), [MLD](docs/MLD/MLD.md), [script SQL](docs/MLD/mld.sql), [dictionnaire de données](docs/Modelisation/dictionnaire%20de%20données.md)                                             |
| **API**             | [Liste des routes](docs/Modelisation/Liste%20des%20routes.md)                                                                                                                                           |
| **Design**          | [Charte graphique](docs/Design/charte.md)                                                                                                                                                               |
| **Wireframes**      | [`docs/wireframe/`](docs/wireframe) : accueil, collection, détail d'un livre, inscription/connexion, liste des livres, profil (fichiers `.drawio`)                                                      |
