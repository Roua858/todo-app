// II-f : l'API REST des tâches. Toutes les adresses commencent par /api/todos (voir server.js)
const express = require('express');
const Todo = require('../model/todo');

const router = express.Router();

// On garde seulement les champs que l'utilisateur a le droit d'envoyer (pas l'id)
function readTodo(body = {}) {
  const { name, description, done, end_date } = body;
  return { name, description, done, end_date };
}

// READ : GET /api/todos -> toutes les tâches, de la plus urgente à la moins urgente
router.get('/', async (req, res) => {
  const todos = await Todo.find({}, { _id: 0 }).sort({ end_date: 1 });
  res.json(todos);
});

// READ : GET /api/todos/3 -> la tâche dont l'id est 3
router.get('/:id', async (req, res) => {
  const todo = await Todo.findOne({ id: req.params.id }, { _id: 0 });
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.json(todo);
});

// CREATE : POST /api/todos -> ajoute la tâche reçue dans req.body
router.post('/', async (req, res) => {
  const todo = await new Todo(readTodo(req.body)).save();
  res.status(201).json(todo);
});

// UPDATE : PUT /api/todos/3 -> modifie la tâche 3
router.put('/:id', async (req, res) => {
  const todo = await Todo.findOneAndUpdate(
    { id: req.params.id },
    readTodo(req.body),
    { returnDocument: 'after', runValidators: true }  // 'after' : renvoie la nouvelle version
  );
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.json(todo);
});

// DELETE : DELETE /api/todos/3 -> supprime la tâche 3
router.delete('/:id', async (req, res) => {
  const todo = await Todo.findOneAndDelete({ id: req.params.id });
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.json({ message: 'Todo deleted' });
});

module.exports = router;
