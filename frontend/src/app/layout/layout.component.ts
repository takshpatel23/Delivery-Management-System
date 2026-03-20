import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule
  ],
  template: `
    <mat-sidenav-container class="layout">
      <mat-sidenav #drawer mode="side" opened class="sidenav">
        <div class="sidenav-brand">
          <div class="brand-icon">D</div>
          <div class="brand-text">
            <span class="brand-title">Delivery</span>
            <span class="brand-sub">Central</span>
          </div>
        </div>
        <mat-nav-list class="sidenav-list">
          <a mat-list-item routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
            <mat-icon matListItemIcon>dashboard</mat-icon>
            <span matListItemTitle>Dashboard</span>
          </a>
          <a mat-list-item routerLink="/drivers" routerLinkActive="active">
            <mat-icon matListItemIcon>people</mat-icon>
            <span matListItemTitle>Drivers</span>
          </a>
          <a mat-list-item routerLink="/vehicles" routerLinkActive="active">
            <mat-icon matListItemIcon>local_shipping</mat-icon>
            <span matListItemTitle>Vehicles</span>
          </a>
          <a mat-list-item routerLink="/routes" routerLinkActive="active">
            <mat-icon matListItemIcon>route</mat-icon>
            <span matListItemTitle>Routes</span>
          </a>
          <a mat-list-item routerLink="/tasks" routerLinkActive="active">
            <mat-icon matListItemIcon>assignment</mat-icon>
            <span matListItemTitle>Tasks</span>
          </a>
          <a mat-list-item routerLink="/ledger" routerLinkActive="active">
            <mat-icon matListItemIcon>account_balance</mat-icon>
            <span matListItemTitle>Ledger</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>
      <mat-sidenav-content>
        <mat-toolbar class="main-toolbar">
          <button mat-icon-button (click)="drawer.toggle()" class="menu-btn">
            <mat-icon>menu</mat-icon>
          </button>
          <span class="toolbar-title">Delivery Central</span>
          <span class="spacer"></span>
          <button mat-icon-button class="theme-toggle" aria-label="Toggle theme">
            <mat-icon>palette</mat-icon>
          </button>
          <button mat-button class="logout-btn" (click)="logout()">
            <mat-icon>logout</mat-icon>
            <span class="logout-text">Logout</span>
          </button>
        </mat-toolbar>
        <div class="content" [ngClass]="pageClass">
          <router-outlet></router-outlet>
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .layout { height: 100vh; background: var(--app-bg); }

    .sidenav {
      width: 280px;
      background: #ffffff !important;
      border-right: 1px solid rgba(29, 78, 216, 0.15);
      box-shadow: 4px 0 24px rgba(29, 78, 216, 0.06);
    }

    .sidenav-brand {
      display: flex;
      align-items: center;
      padding: 22px 20px;
      gap: 14px;
      border-bottom: 2px solid #e8f4ff;
    }

    .brand-icon {
      width: 44px;
      height: 44px;
      border-radius: 14px;
      display: grid;
      place-items: center;
      background: linear-gradient(135deg, var(--app-primary), var(--app-secondary));
      color: #fff;
      font-weight: 700;
      font-size: 1.2rem;
      box-shadow: 0 8px 20px rgba(29, 78, 216, 0.3);
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .brand-title {
      font-family: var(--app-font-serif);
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: 0.02em;
      color: var(--app-text);
    }

    .brand-sub {
      font-size: 0.85rem;
      letter-spacing: 0.02em;
      color: var(--app-text-muted);
    }

    .sidenav-list { padding: 18px 0; }

    .sidenav-list .mat-mdc-list-item {
      color: var(--app-text);
      border-radius: 0 var(--app-radius) var(--app-radius) 0;
      margin: 0 10px;
      width: calc(100% - 20px);
      font-size: 0.96rem;
      transition: background 180ms ease, color 180ms ease;
    }

    .sidenav-list .mat-mdc-list-item:hover {
      background: #e8f4ff !important;
    }

    .sidenav-list .mat-mdc-list-item mat-icon { color: var(--app-text-muted); }

    .sidenav-list a.active {
      background: #e8f4ff !important;
      color: var(--app-primary) !important;
      font-weight: 600;
      border-left: 4px solid var(--app-primary);
      padding-left: 18px !important;
    }

    .sidenav-list a.active mat-icon { color: var(--app-primary) !important; }

    .main-toolbar {
      display: flex;
      align-items: center;
      background: #ffffff !important;
      color: var(--app-text) !important;
      border-bottom: 2px solid #e8f4ff;
      padding: 0 20px;
      height: 64px;
      box-shadow: 0 4px 16px rgba(29, 78, 216, 0.06);
    }

    .menu-btn { color: var(--app-primary); }

    .toolbar-title {
      font-family: var(--app-font-serif);
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: 0.02em;
    }

    .spacer { flex: 1; }

    .theme-toggle {
      color: var(--app-primary);
      margin-right: 8px;
    }

    .logout-btn {
      color: var(--app-primary) !important;
      border-radius: 999px;
      padding: 6px 12px;
      background: #e8f4ff;
      border: 1px solid rgba(29, 78, 216, 0.2);
    }

    .logout-btn:hover {
      background: var(--app-primary);
      color: #fff !important;
    }

    .logout-text { margin-left: 6px; }

    .content {
      padding: 32px;
      min-height: calc(100vh - 64px);
      overflow: auto;
    }

    @media (max-width: 950px) {
      .sidenav { width: 220px; }
      .main-toolbar { padding: 0 14px; }
    }
  `]
})
export class LayoutComponent {
  pageClass = 'page-dashboard';

  constructor(private auth: AuthService, private router: Router) {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((event) => {
      const nav = event as NavigationEnd;
      const segment = nav.urlAfterRedirects.split('/').filter(Boolean)[0] || 'dashboard';
      this.pageClass = `page-${segment}`;
    });
  }

  logout(): void {
    this.auth.logout();
  }
}
