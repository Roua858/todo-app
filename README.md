# TP4 : Todo app (MEAN)

Application full stack de gestion de tâches : **MongoDB, Express, Angular, Node.js**.

- **Page (démo)** : https://roua858.github.io/todo-app/
- **Compte de test** : `mail@gmail.com` / `bingo`

GitHub Pages ne peut pas faire tourner Node.js ni MongoDB. La démo en ligne garde donc les tâches dans le navigateur (`src/app/demo/demo.interceptor.ts`). En local, l'application utilise le vrai back-end.

## Lancer l'application en local

Il faut Node.js et MongoDB (démarré sur le port 27017).

**1. Le back-end** (premier terminal)

```bash
cd todo-services
npm install
npm run seed     # une seule fois : ajoute les tâches et l'utilisateur de départ
npm start        # http://localhost:3000
```

**2. Le front-end** (deuxième terminal, à la racine du projet)

```bash
npm install
npm start        # http://localhost:4200
```

## L'API

| Méthode | Adresse | Rôle |
|---|---|---|
| GET | `/api/todos` | Lire toutes les tâches |
| GET | `/api/todos/:id` | Lire une tâche |
| POST | `/api/todos` | Ajouter une tâche |
| PUT | `/api/todos/:id` | Modifier une tâche |
| DELETE | `/api/todos/:id` | Supprimer une tâche |
| POST | `/api/users/login` | Se connecter et recevoir le token |

## Où trouver quoi

| Partie du TP | Fichiers |
|---|---|
| Back-end | `todo-services/` : `server.js`, `db/db.js`, `model/`, `controller/` |
| Services | `src/app/services/` |
| Composants | `head-bar`, `todo-list`, `todo-detail`, `update-todo`, `todo-template-driven-form`, `todo-reactive-form` |
| Directive (ombre) | `src/app/directives/todo.directive.ts` |
| Pipe (contour rouge) | `src/app/pipes/todo.pipe.ts` |
