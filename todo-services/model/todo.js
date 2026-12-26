// II-e : le schéma = la forme d'une tâche dans la collection "todos"
const mongoose = require('mongoose');
const AutoIncrement = require('mongoose-sequence')(mongoose);

const todoSchema = new mongoose.Schema({
  id: { type: Number },                               // rempli tout seul : 1, 2, 3...
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  done: { type: Boolean, default: false },
  creation_date: { type: Date, default: Date.now },
  end_date: { type: Date, required: true }
}, { id: false, versionKey: false });

// mongoose-sequence : id auto-incrémenté
todoSchema.plugin(AutoIncrement, { inc_field: 'id' });

// 3e paramètre : le nom exact de la collection dans MongoDB
module.exports = mongoose.model('Todo', todoSchema, 'todos');
