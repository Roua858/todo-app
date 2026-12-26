import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Todo, TodoForm } from '../models/todo';

// III-5 : le service todo. C'est le seul endroit qui appelle l'API des tâches.
@Injectable({ providedIn: 'root' })
export class TodoService {
  private http = inject(HttpClient);
  private url = '/api/todos';   // le proxy envoie /api vers http://localhost:3000

  // Vrai quand la fenêtre "New task" est ouverte (bouton New du head-bar)
  newFormVisible = signal(false);

  getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(this.url);
  }

  getTodoById(id: number): Observable<Todo> {
    return this.http.get<Todo>(`${this.url}/${id}`);
  }

  // Convention REST : POST = ajouter, PUT = modifier
  addTodo(todo: TodoForm): Observable<Todo> {
    return this.http.post<Todo>(this.url, todo);
  }

  updateTodo(todo: Todo): Observable<Todo> {
    return this.http.put<Todo>(`${this.url}/${todo.id}`, todo);
  }

  deleteTodo(todo: Todo): Observable<unknown> {
    return this.http.delete(`${this.url}/${todo.id}`);
  }
}
