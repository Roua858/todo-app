import { Component, inject, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { environment } from '../../environments/environment';

// 2e partie, 11 : la connexion, avec un Reactive Form (le formulaire est décrit ici, dans la classe)
@Component({
  imports: [NgIf, ReactiveFormsModule],
  selector: 'app-todo-reactive-form',
  styleUrl: './todo-reactive-form.css',
  templateUrl: './todo-reactive-form.html',
})
export class TodoReactiveForm {
  private auth = inject(AuthService);
  private router = inject(Router);

  demo = environment.demo;
  error = signal('');

  loginForm = new FormGroup({
    login: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  onSubmit(): void {
    this.auth.login(this.loginForm.getRawValue()).subscribe({
      next: () => this.router.navigate(['/todos']),
      error: (err: HttpErrorResponse) => this.error.set(
        err.status === 401
          ? 'Wrong login or password.'
          : 'Sign in failed. Check that the back end and MongoDB are running.'
      )
    });
  }
}
