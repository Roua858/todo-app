import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { User } from '../models/user';

// 2e partie : le service d'authentification
@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  // Au démarrage, on relit le token gardé par le navigateur
  private token = signal(localStorage.getItem('token'));
  isLoggedIn = computed(() => this.token() !== null);

  // Le back vérifie le login et le mot de passe, puis renvoie le token
  login(credentials: Pick<User, 'login' | 'password'>): Observable<Pick<User, 'token'>> {
    return this.http.post<Pick<User, 'token'>>('/api/users/login', credentials).pipe(
      tap(user => {
        localStorage.setItem('token', user.token);
        this.token.set(user.token);
      })
    );
  }

  // Déconnexion : on détruit le token
  logout(): void {
    localStorage.removeItem('token');
    this.token.set(null);
  }
}
