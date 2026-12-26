// 2e partie : authentification. Adresse : /api/users
const express = require('express');
const User = require('../model/user');

const router = express.Router();

// POST /api/users/login -> vérifie le login et le mot de passe, puis renvoie le token
router.post('/login', async (req, res) => {
  const { login, password } = req.body || {};
  const user = await User.findOne({ login: String(login) });
  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'Wrong login or password' });   // 401 = non autorisé
  }
  res.json({ token: user.token });   // on ne renvoie jamais le mot de passe
});

module.exports = router;
