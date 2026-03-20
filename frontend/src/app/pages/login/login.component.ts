import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <div class="login-page">
      <div class="login-panel">
        <div class="login-header">
          <h1 class="login-title">Delivery Management</h1>
          <p class="login-subtitle">Sign in to continue</p>
        </div>
        <mat-card class="login-card">
          <mat-card-content>
            <form (ngSubmit)="onSubmit()" #f="ngForm" class="login-form">
              <div class="form-section-title">Account</div>
              <mat-form-field appearance="outline" class="form-field-classic">
                <mat-label>Email address</mat-label>
                <input matInput name="email" [(ngModel)]="email" type="email" placeholder="e.g. manager@company.com" required>
                <mat-hint>Use your registered email</mat-hint>
              </mat-form-field>
              <mat-form-field appearance="outline" class="form-field-classic">
                <mat-label>Password</mat-label>
                <input matInput name="password" [(ngModel)]="password" type="password" placeholder="Enter password" required>
              </mat-form-field>
              <button mat-flat-button color="primary" type="submit" class="submit-btn" [disabled]="!f.valid">
                Sign In
              </button>
            </form>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(180deg, #ffffff 0%, #f0f7ff 50%, #e8f4ff 100%);
      padding: 24px;
    }
    .login-panel { width: 100%; max-width: 420px; }
    .login-header { text-align: center; margin-bottom: 28px; }
    .login-title {
      font-family: var(--app-font-serif);
      font-size: 1.75rem;
      font-weight: 700;
      color: var(--app-primary);
      margin: 0 0 8px 0;
      letter-spacing: 0.02em;
    }
    .login-subtitle {
      font-size: 0.9375rem;
      color: var(--app-text-muted);
      margin: 0;
    }
    .login-card {
      border: 2px solid rgba(29, 78, 216, 0.15) !important;
      box-shadow: 0 12px 40px rgba(29, 78, 216, 0.1) !important;
      background: #ffffff !important;
    }
    .login-card .mat-mdc-card-content { padding: 32px 28px 36px !important; }
    .login-form .form-section-title { margin-top: 0; color: var(--app-primary); }
    .login-form .form-field-classic { margin-bottom: 20px; }
    .submit-btn {
      width: 100%;
      height: 48px;
      font-size: 1rem;
      font-weight: 600;
      margin-top: 12px;
      letter-spacing: 0.02em;
      border-radius: 12px !important;
      box-shadow: 0 4px 14px rgba(29, 78, 216, 0.3) !important;
    }
  `]
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit(): void {
    if (this.auth.login(this.email, this.password)) {
      this.router.navigate(['/dashboard']);
    }
  }
}
