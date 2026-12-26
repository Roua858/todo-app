import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { Todo } from '../models/todo';

// Utilisé SEULEMENT pour la page GitHub Pages, qui ne peut pas faire tourner Node.js ni MongoDB.
// Il répond à la place du back et garde les tâches dans le navigateur (localStorage).
// En local (npm start), environment.demo vaut false : tout passe par le vrai back.
const KEY = 'demo-todos';

function inDays(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
}

function load(): Todo[] {
  const saved = localStorage.getItem(KEY);
  if (saved) return JSON.parse(saved);
  const now = inDays(0);
  return [
    { id: 1, name: 'code review', description: 'review new API implementation', done: false, creation_date: now, end_date: inDays(1) },
    { id: 2, name: 'prepare presentation', description: "create slides for Monday's meeting", done: true, creation_date: now, end_date: inDays(4) },
    { id: 3, name: 'update documentation', description: 'update user guide and deployment instructions', done: false, creation_date: now, end_date: inDays(9) },
    { id: 4, name: 'finish module', description: 'complete the finance module for students', done: false, creation_date: now, end_date: inDays(16) }
  ];
}

export const demoInterceptor: HttpInterceptorFn = (req, next) => {
  if (!environment.demo || !req.url.startsWith('/api/')) return next(req);

  const ok = (body: unknown) => of(new HttpResponse({ status: 200, body }));
  const error = (status: number) => throwError(() => new HttpErrorResponse({ status, url: req.url }));

  if (req.url === '/api/users/login') {
    const { login, password } = req.body as { login: string; password: string };
    return login === 'mail@gmail.com' && password === 'bingo' ? ok({ token: 'ffo33dde' }) : error(401);
  }

  let todos = load();
  const id = Number(req.url.split('/')[3]);
  const current = todos.find(t => t.id === id);
  let result: unknown = todos;

  if (req.method === 'POST') {
    const newId = Math.max(0, ...todos.map(t => t.id)) + 1;
    const todo = { ...(req.body as Todo), id: newId, creation_date: inDays(0) };
    todos = [...todos, todo];
    result = todo;
  } else if (id) {
    if (!current) return error(404);
    result = current;
    if (req.method === 'PUT') {
      result = { ...current, ...(req.body as Todo) };
      todos = todos.map(t => (t.id === id ? (result as Todo) : t));
    }
    if (req.method === 'DELETE') todos = todos.filter(t => t.id !== id);
  } else {
    result = [...todos].sort((a, b) => new Date(a.end_date).getTime() - new Date(b.end_date).getTime());
  }

  localStorage.setItem(KEY, JSON.stringify(todos));
  return ok(result);
};
