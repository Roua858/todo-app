import { Component, EventEmitter, inject, Input, OnInit, Output, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from '../models/todo';
import { TodoService } from '../services/todo.service';

// III-9 : fenêtre "Update task", même formulaire que "New task" mais déjà rempli
@Component({
  imports: [NgIf, FormsModule],
  selector: 'app-update-todo',
  styleUrl: './update-todo.css',
  templateUrl: './update-todo.html',
})
export class UpdateTodo implements OnInit {
  private todoService = inject(TodoService);

  @Input({ required: true }) todo!: Todo;   // la tâche choisie, reçue du père
  @Output() closed = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  form!: Todo;
  error = signal(false);

  ngOnInit(): void {
    // On travaille sur une copie : si on ferme sans enregistrer, la liste ne change pas.
    // Le champ date veut le format 2026-12-31, donc les 10 premiers caractères.
    this.form = { ...this.todo, end_date: String(this.todo.end_date).slice(0, 10) };
  }

  updateTodo(): void {
    this.todoService.updateTodo(this.form).subscribe({
      next: () => {
        this.saved.emit();
        this.closed.emit();
      },
      error: () => this.error.set(true)
    });
  }
}
