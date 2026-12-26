// 2e partie : le schéma d'un utilisateur dans la collection "users"
const mongoose = require('mongoose');

// Comme dans l'énoncé, le mot de passe et le token sont enregistrés tels quels.
// Dans une vraie application, le mot de passe serait haché (bcrypt) et le token généré à chaque connexion.
const userSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  login: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  token: { type: String, required: true }
}, { id: false, versionKey: false });

module.exports = mongoose.model('User', userSchema, 'users');
