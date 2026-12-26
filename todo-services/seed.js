// Remplit la base avec les données de départ : npm run seed
// Ne fait rien si les collections contiennent déjà des données.
const connection = require('./db/db');
const Todo = require('./model/todo');
const User = require('./model/user');
const todos = require('./data/todos.json');

connection.once('open', async () => {
  if (await Todo.countDocuments() === 0) {
    // Une par une, pour que les id se suivent : 1, 2, 3...
    for (const todo of todos) await new Todo(todo).save();
    console.log(`${todos.length} tâches ajoutées`);
  } else {
    console.log('La collection todos contient déjà des tâches');
  }

  if (await User.countDocuments() === 0) {
    await User.create({ id: 1, login: 'mail@gmail.com', password: 'bingo', token: 'ffo33dde' });
    console.log('Utilisateur ajouté : mail@gmail.com / bingo');
  }
  await connection.close();
});
