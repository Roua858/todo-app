// II-d : connexion à la base de données MongoDB "tododb"
const mongoose = require('mongoose');

// 127.0.0.1 = cet ordinateur ; 27017 = le port de MongoDB ; tododb = le nom de la base
const URL = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/tododb';

mongoose.connect(URL)
  .then(() => console.log('Connecté à MongoDB (tododb)'))
  .catch(err => {
    console.error('Connexion à MongoDB impossible. MongoDB est-il démarré ?', err.message);
    process.exit(1);
  });

module.exports = mongoose.connection;
