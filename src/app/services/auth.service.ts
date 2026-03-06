import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    // Load user from localStorage on init
    const stored = localStorage.getItem('currentUser');
    if (stored) {
      this.currentUserSubject.next(JSON.parse(stored));
    }
  }

  isLoggedIn(): boolean {
    return this.currentUserSubject.value !== null;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  login(email: string, password: string): Observable<boolean> {
    return new Observable(observer => {
      // Mock authentication
      if (email && password) {
        const user: User = {
          id: 'user_' + Date.now(),
          name: email.split('@')[0],
          email,
          phone: '',
          createdAt: new Date().toISOString()
        };
        this.currentUserSubject.next(user);
        localStorage.setItem('currentUser', JSON.stringify(user));
        observer.next(true);
      } else {
        observer.next(false);
      }
      observer.complete();
    });
  }

  logout(): void {
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
  }

  register(user: Omit<User, 'id' | 'createdAt'>): Observable<User> {
    return new Observable(observer => {
      const newUser: User = {
        ...user,
        id: 'user_' + Date.now(),
        createdAt: new Date().toISOString()
      };
      this.currentUserSubject.next(newUser);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      observer.next(newUser);
      observer.complete();
    });
  }
}
