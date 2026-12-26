import { Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { TodoService } from '../services/todo.service';

@Component({
  imports: [NgIf, RouterLink],
  selector: 'app-head-bar',
  styleUrl: './head-bar.css',
  templateUrl: './head-bar.html',
})
export class HeadBar {
  auth = inject(AuthService);
  private todoService = inject(TodoService);
  private router = inject(Router);

  // New : on va sur la liste, puis on ouvre la fenêtre "New task"
  async newTodo(): Promise<void> {
    await this.router.navigate(['/todos']);
    this.todoService.newFormVisible.set(this.auth.isLoggedIn());
  }

  signOut(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
