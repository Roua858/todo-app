// II-c : le serveur. C'est la "cuisine" de l'application.

// 1) Import des modules
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connection = require('./db/db');              // II-d : connexion à la base tododb
const todoController = require('./controller/controller');   // II-f : API des tâches
const userController = require('./controller/user.controller'); // 2e partie : connexion d'un utilisateur

// 2) Création de l'application Express
const app = express();
const PORT = 3000;

// 3) Middlewares : du code exécuté pour chaque requête, avant les routes
app.use(cors());              // autorise le front (port 4200) à appeler ce serveur
app.use(bodyParser.json());   // transforme le JSON reçu en objet : req.body

// 4) Les routes
app.use('/api/todos', todoController);
app.use('/api/users', userController);

// 5) Gestion des erreurs : une seule fonction pour toutes les routes
app.use((err, req, res, next) => {
  const badRequest = err.name === 'ValidationError' || err.name === 'CastError' || err.type === 'entity.parse.failed';
  if (!badRequest) console.error(err);
  res.status(badRequest ? 400 : 500).json({ message: badRequest ? err.message : 'Server error' });
});

// 6) Lancement du serveur, une fois la base connectée
connection.once('open', () => {
  app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));
});
