import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { DatePipe, NgIf } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { Todo } from '../models/todo';
import { TodoService } from '../services/todo.service';

// III-7 : fenêtre "Task details", composant fils de todo-list
@Component({
  imports: [NgIf, DatePipe, FontAwesomeModule],
  selector: 'app-todo-detail',
  styleUrl: './todo-detail.css',
  templateUrl: './todo-detail.html',
})
export class TodoDetail {
  private todoService = inject(TodoService);

  @Input({ required: true }) todo!: Todo;       // reçu du père
  @Output() closed = new EventEmitter<void>();  // "ferme-moi"
  @Output() saved = new EventEmitter<Todo>();   // "voici la tâche modifiée"

  faCheck = faCheck;
  error = signal(false);

  // Clic sur l'icône : done <-> not done
  updateTodo(todo: Todo): void {
    this.todoService.updateTodo({ ...todo, done: !todo.done }).subscribe({
      next: updated => {
        this.error.set(false);
        this.saved.emit(updated);   // le père met à jour la fenêtre et la liste
      },
      error: () => this.error.set(true)
    });
  }
}
