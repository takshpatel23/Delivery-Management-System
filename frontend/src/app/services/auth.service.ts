import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly KEY = 'delivery_logged_in';

  constructor(private router: Router) {}

  login(_email: string, _password: string): boolean {
    // Dummy login - no validation
    localStorage.setItem(this.KEY, 'true');
    return true;
  }

  logout(): void {
    localStorage.removeItem(this.KEY);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.KEY) === 'true';
  }
}
