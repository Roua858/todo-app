import { Routes } from '@angular/router';
import { TodoList } from './todo-list/todo-list';
import { TodoReactiveForm } from './todo-reactive-form/todo-reactive-form';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'todos', pathMatch: 'full' },
  { path: 'todos', component: TodoList, canActivate: [authGuard] },   // accessible seulement avec un token
  { path: 'login', component: TodoReactiveForm },
  { path: '**', redirectTo: 'todos' }
];
