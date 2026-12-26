import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { DatePipe, NgFor, NgIf } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCheck, faList, faPenToSquare, faTrash, faX } from '@fortawesome/free-solid-svg-icons';
import { Todo } from '../models/todo';
import { TodoService } from '../services/todo.service';
import { TodoPipe } from '../pipes/todo.pipe';
import { TodoDirective } from '../directives/todo.directive';
import { TodoDetail } from '../todo-detail/todo-detail';
import { UpdateTodo } from '../update-todo/update-todo';
import { TodoTemplateDrivenForm } from '../todo-template-driven-form/todo-template-driven-form';

// III-6 : le composant père. Il charge les tâches et ouvre les fenêtres (ses composants fils).
@Component({
  imports: [NgIf, NgFor, DatePipe, FontAwesomeModule, TodoPipe, TodoDirective, TodoDetail, UpdateTodo, TodoTemplateDrivenForm],
  selector: 'app-todo-list',
  styleUrl: './todo-list.css',
  templateUrl: './todo-list.html',
})
export class TodoList implements OnInit, OnDestroy {
  todoService = inject(TodoService);

  // Les icônes
  faList = faList;
  faPenToSquare = faPenToSquare;
  faTrash = faTrash;
  faCheck = faCheck;
  faX = faX;

  // signal : quand la valeur change, Angular met l'écran à jour
  todos = signal<Todo[]>([]);
  message = signal('Loading tasks...');
  selectedTodo = signal<Todo | null>(null);   // tâche affichée dans todo-detail
  todoToUpdate = signal<Todo | null>(null);   // tâche affichée dans update-todo

  ngOnInit(): void {
    this.loadTodos();
  }

  ngOnDestroy(): void {
    this.todoService.newFormVisible.set(false);
  }

  loadTodos(): void {
    this.todoService.getTodos().subscribe({
      next: todos => {
        this.todos.set(todos);
        this.message.set('No task yet. Click New to add one.');
      },
      error: () => this.showError('Tasks could not be loaded. Check that the back end and MongoDB are running.')
    });
  }

  showDetail(todo: Todo): void {
    this.selectedTodo.set(todo);
  }

  showUpdate(todo: Todo): void {
    this.todoToUpdate.set(todo);
  }

  deleteTodo(todo: Todo): void {
    if (!confirm(`Delete "${todo.name}"?`)) return;
    this.todoService.deleteTodo(todo).subscribe({
      next: () => this.loadTodos(),
      error: () => this.showError('The task could not be deleted.')
    });
  }

  private showError(text: string): void {
    this.todos.set([]);
    this.message.set(text);
  }
}
