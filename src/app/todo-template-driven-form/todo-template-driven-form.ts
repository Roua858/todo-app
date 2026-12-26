import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoForm } from '../models/todo';
import { TodoService } from '../services/todo.service';

// III-8 : fenêtre "New task", avec un formulaire orienté template (ngModel dans le HTML)
@Component({
  imports: [NgIf, FormsModule],
  selector: 'app-todo-template-driven-form',
  styleUrl: './todo-template-driven-form.css',
  templateUrl: './todo-template-driven-form.html',
})
export class TodoTemplateDrivenForm {
  private todoService = inject(TodoService);

  @Output() closed = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  // Relié aux champs du formulaire avec [(ngModel)]
  todo: TodoForm = { name: '', description: '', end_date: '', done: false };
  error = signal(false);

  addTodo(): void {
    this.todoService.addTodo(this.todo).subscribe({
      next: () => {
        this.saved.emit();
        this.closed.emit();
      },
      error: () => this.error.set(true)
    });
  }
}
