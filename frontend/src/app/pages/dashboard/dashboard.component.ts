import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { DashboardStats } from '../../models/dashboard';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    RouterLink,
    DatePipe,
    CurrencyPipe
  ],
  template: `
    <div class="dashboard-hero">
      <div class="hero-header">
        <div>
          <h1 class="page-title">Dashboard</h1>
          <p class="page-subtitle">Overview of fleet and finances.</p>
        </div>
        <button mat-flat-button color="primary" class="hero-action" (click)="refresh()">
          <mat-icon>refresh</mat-icon>
          Refresh
        </button>
      </div>

      <div class="hero-grid">
        <mat-card class="hero-card">
          <div class="hero-icon"><mat-icon>people</mat-icon></div>
          <div>
            <div class="hero-label">Drivers</div>
            <div class="hero-value">{{ stats?.totalDrivers ?? 0 }}</div>
          </div>
        </mat-card>
        <mat-card class="hero-card">
          <div class="hero-icon"><mat-icon>local_shipping</mat-icon></div>
          <div>
            <div class="hero-label">Vehicles</div>
            <div class="hero-value">{{ stats?.totalVehicles ?? 0 }}</div>
          </div>
        </mat-card>
        <mat-card class="hero-card">
          <div class="hero-icon"><mat-icon>task_alt</mat-icon></div>
          <div>
            <div class="hero-label">Active Tasks</div>
            <div class="hero-value">{{ stats?.activeTasks ?? 0 }}</div>
          </div>
        </mat-card>
        <mat-card class="hero-card">
          <div class="hero-icon"><mat-icon>account_balance_wallet</mat-icon></div>
          <div>
            <div class="hero-label">Net Balance</div>
            <div class="hero-value" [class.income]="(stats?.netBalance ?? 0) >= 0" [class.expense]="(stats?.netBalance ?? 0) < 0">
              {{ stats?.netBalance ?? 0 | currency:'INR' }}
            </div>
          </div>
        </mat-card>
      </div>
    </div>



    <div class="recent-grid">
      <mat-card class="recent-card">
        <mat-card-header>
          <mat-card-title>Recent Routes</mat-card-title>
          <a mat-button routerLink="/routes">View all</a>
        </mat-card-header>
        <mat-card-content>
          <div class="recent-items">
            <div class="recent-item" *ngFor="let r of recentRoutes">
              <div class="recent-title">{{ r.startLocation }} → {{ r.endLocation }}</div>
              <div class="recent-meta">Driver: {{ r.driverName || '—' }}</div>
            </div>
            <p class="recent-empty" *ngIf="recentRoutes.length === 0">No recent routes</p>
          </div>
        </mat-card-content>
      </mat-card>
      <mat-card class="recent-card">
        <mat-card-header>
          <mat-card-title>Recent Tasks</mat-card-title>
          <a mat-button routerLink="/tasks">View all</a>
        </mat-card-header>
        <mat-card-content>
          <div class="recent-items">
            <div class="recent-item" *ngFor="let t of recentTasks">
              <div class="recent-title">{{ t.description }}</div>
              <div class="recent-meta">Status: {{ t.status }}</div>
            </div>
            <p class="recent-empty" *ngIf="recentTasks.length === 0">No recent tasks</p>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .dashboard-hero {
      border-radius: var(--app-radius-lg);
      padding: 24px;
      background: #ffffff;
      border: 1px solid rgba(29, 78, 216, 0.12);
      box-shadow: 0 4px 24px rgba(29, 78, 216, 0.06);
      margin-bottom: 24px;
    }
    .hero-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 20px;
    }
    .page-title {
      font-size: 1.75rem;
      font-weight: 700;
      color: var(--app-text);
      margin: 0 0 4px 0;
    }
    .page-subtitle { font-size: 0.9rem; color: var(--app-text-muted); margin: 0; }
    .hero-action { border-radius: 10px !important; font-weight: 600 !important; }
    .hero-action mat-icon { margin-right: 6px; }

    .hero-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 16px;
    }
    .hero-card {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 18px;
      border: 1px solid rgba(29, 78, 216, 0.1);
      background: #fff;
      border-radius: var(--app-radius);
      box-shadow: 0 2px 12px rgba(29, 78, 216, 0.04);
    }
    .hero-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: linear-gradient(135deg, var(--app-primary), var(--app-secondary));
      color: #fff;
      display: grid;
      place-items: center;
    }
    .hero-icon mat-icon { font-size: 1.4rem; width: 1.4rem; height: 1.4rem; }
    .hero-label { font-size: 0.8rem; color: var(--app-text-muted); font-weight: 600; text-transform: uppercase; }
    .hero-value { font-size: 1.5rem; font-weight: 700; color: var(--app-text); margin-top: 2px; }
    .hero-value.income { color: var(--app-income); }
    .hero-value.expense { color: var(--app-expense); }

    .charts-grid {
      display: grid;
      grid-template-columns: 1.3fr 1fr;
      gap: 20px;
      margin-bottom: 24px;
    }
    @media (max-width: 900px) { .charts-grid { grid-template-columns: 1fr; } }

    .chart-card {
      border: 1px solid rgba(29, 78, 216, 0.1) !important;
      background: #fff !important;
      border-radius: var(--app-radius-lg) !important;
      box-shadow: 0 4px 20px rgba(29, 78, 216, 0.05) !important;
    }
    .chart-card mat-card-header { padding: 16px 20px 12px; border-bottom: 1px solid #e8f4ff; }
    .chart-card mat-card-title { font-size: 1.1rem !important; font-weight: 600 !important; }
    .chart-card .mat-mdc-card-content { padding: 16px 20px 20px !important; }
    .chart-wrap { height: 260px; position: relative; width: 100%; }

    .recent-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    @media (max-width: 900px) { .recent-grid { grid-template-columns: 1fr; } }

    .recent-card {
      border: 1px solid rgba(29, 78, 216, 0.1) !important;
      background: #fff !important;
      border-radius: var(--app-radius-lg) !important;
      box-shadow: 0 4px 20px rgba(29, 78, 216, 0.05) !important;
    }
    .recent-card mat-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 20px 12px;
      border-bottom: 1px solid #e8f4ff;
    }
    .recent-card mat-card-title { font-size: 1.05rem !important; }
    .recent-card .mat-mdc-card-content { padding: 16px 20px 20px !important; }
    .recent-items { display: flex; flex-direction: column; gap: 10px; }
    .recent-item {
      padding: 12px 14px;
      border-radius: var(--app-radius);
      border: 1px solid #e8f4ff;
      background: #f8fbff;
    }
    .recent-title { font-weight: 600; color: var(--app-text); }
    .recent-meta { font-size: 0.85rem; color: var(--app-text-muted); margin-top: 2px; }
    .recent-empty { margin: 0; padding: 12px 0; color: var(--app-text-muted); font-size: 0.9rem; }
  `]
})
export class DashboardComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('incomeExpenseChart') incomeExpenseRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('tasksChart') tasksChartRef!: ElementRef<HTMLCanvasElement>;

  stats: DashboardStats | null = null;
  recentRoutes: { startLocation: string; endLocation: string; driverName?: string }[] = [];
  recentTasks: { description: string; status: string }[] = [];

  private chart1: Chart | null = null;
  private chart2: Chart | null = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  ngAfterViewInit(): void {
    this.updateCharts();
  }

  refresh(): void {
    this.load();
  }

  private load(): void {
    this.api.getDashboardStats().subscribe({
      next: (s) => {
        this.stats = s;
        this.recentRoutes = s.recentRoutes ?? [];
        this.recentTasks = s.recentTasks ?? [];
        setTimeout(() => this.updateCharts(), 100);
      },
      error: () => {
        this.stats = null;
        this.recentRoutes = [];
        this.recentTasks = [];
      }
    });
  }

  private updateCharts(): void {
    if (!this.stats) return;

    const income = this.stats.totalIncome;
    const expense = this.stats.totalExpense;
    const maxVal = Math.max(income, expense, 1);

    if (this.incomeExpenseRef?.nativeElement) {
      if (!this.chart1) {
        const config: ChartConfiguration = {
          type: 'bar',
          data: {
            labels: ['Income', 'Expense'],
            datasets: [{
              label: 'Amount',
              data: [income, expense],
              backgroundColor: ['#1d4ed8', '#0ea5e9'],
              borderRadius: 8
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { beginAtZero: true, max: Math.ceil((maxVal * 1.2) / 1000) * 1000 }
            }
          }
        };
        this.chart1 = new Chart(this.incomeExpenseRef.nativeElement, config);
      } else {
        this.chart1.data.datasets[0].data = [income, expense];
        this.chart1.update();
      }
    }

    if (this.tasksChartRef?.nativeElement) {
      const active = this.stats.activeTasks;
      const completed = this.stats.completedTasks;
      if (!this.chart2) {
        const config: ChartConfiguration = {
          type: 'doughnut',
          data: {
            labels: ['Active', 'Completed'],
            datasets: [{
              data: [active, completed],
              backgroundColor: ['#1d4ed8', '#0ea5e9']
            }]
          },
          options: { responsive: true, maintainAspectRatio: false }
        };
        this.chart2 = new Chart(this.tasksChartRef.nativeElement, config);
      } else {
        this.chart2.data.datasets[0].data = [active, completed];
        this.chart2.update();
      }
    }
  }

  ngOnDestroy(): void {
    this.chart1?.destroy();
    this.chart2?.destroy();
  }
}
