import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { BankEntry, CreateBankEntry, ENTRY_TYPE, PAYMENT_METHOD } from '../../models/bank-entry';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { BankEntryFormDialogComponent } from './bank-entry-form-dialog.component';

@Component({
  selector: 'app-ledger',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    FormsModule,
    DatePipe,
    CurrencyPipe
  ],
  template: `
    <div class="page-header">
      <div>
        <h1 class="page-title">Bank Ledger</h1>
        <p class="page-subtitle">Track income and expenses with a clean ledger view.</p>
      </div>
      <button mat-flat-button color="primary" class="action-btn" (click)="openDialog()">
        <mat-icon>add</mat-icon>
        <span>Add Entry</span>
      </button>
    </div>

    <div class="ledger-overview">
      <mat-card class="overview-card">
        <mat-card-title>Total Income</mat-card-title>
        <mat-card-content>
          <div class="big-value income">{{ totalIncome | currency:'INR' }}</div>
        </mat-card-content>
      </mat-card>
      <mat-card class="overview-card">
        <mat-card-title>Total Expense</mat-card-title>
        <mat-card-content>
          <div class="big-value expense">{{ totalExpense | currency:'INR' }}</div>
        </mat-card-content>
      </mat-card>
      <mat-card class="overview-card">
        <mat-card-title>Net Balance</mat-card-title>
        <mat-card-content>
          <div class="big-value" [class.income]="netBalance >= 0" [class.expense]="netBalance < 0">{{ netBalance | currency:'INR' }}</div>
        </mat-card-content>
      </mat-card>
    </div>

    <div class="filters">
      <mat-form-field appearance="outline" class="filter-field">
        <mat-label>Type</mat-label>
        <mat-select [(ngModel)]="filterType" (selectionChange)="load()">
          <mat-option [value]="null">All</mat-option>
          <mat-option [value]="0">Income</mat-option>
          <mat-option [value]="1">Expense</mat-option>
        </mat-select>
      </mat-form-field>
      <mat-form-field appearance="outline" class="filter-field">
        <mat-label>From</mat-label>
        <input matInput type="date" [(ngModel)]="filterFrom" (ngModelChange)="load()">
      </mat-form-field>
      <mat-form-field appearance="outline" class="filter-field">
        <mat-label>To</mat-label>
        <input matInput type="date" [(ngModel)]="filterTo" (ngModelChange)="load()">
      </mat-form-field>
    </div>

    <div class="ledger-grid">
      <mat-card class="ledger-card" *ngFor="let e of dataSource.data">
        <mat-card-header>
          <div>
            <div class="card-title">{{ e.description }}</div>
            <div class="card-meta">{{ e.date | date:'mediumDate' }} · {{ e.paymentMethodName }}</div>
          </div>
          <div class="amount" [class.income]="e.type === 0" [class.expense]="e.type === 1">
            {{ e.type === 0 ? '+' : '-' }}{{ e.amount | currency:'INR' }}
          </div>
        </mat-card-header>
        <mat-card-actions align="end">
          <button mat-icon-button (click)="openDialog(e)"><mat-icon>edit</mat-icon></button>
          <button mat-icon-button color="warn" (click)="delete(e)"><mat-icon>delete</mat-icon></button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 18px;
      flex-wrap: wrap;
    }

    .action-btn {
      border-radius: 12px !important;
      padding: 10px 20px !important;
      text-transform: none !important;
      font-weight: 600 !important;
      box-shadow: 0 4px 14px rgba(29, 78, 216, 0.25);
    }

    .ledger-overview {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
      margin-bottom: 24px;
    }

    .overview-card {
      border: 1px solid rgba(29, 78, 216, 0.12);
      background: #ffffff;
      box-shadow: 0 4px 20px rgba(29, 78, 216, 0.06);
      border-radius: var(--app-radius-lg);
      padding: 22px;
    }

    .big-value {
      font-size: 2.2rem;
      font-weight: 700;
      margin-top: 10px;
    }

    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      margin-bottom: 20px;
    }

    .filter-field { width: 180px; }

    .ledger-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }

    .ledger-card {
      border: 1px solid rgba(29, 78, 216, 0.12);
      background: #ffffff;
      border-radius: var(--app-radius-lg);
      box-shadow: 0 4px 20px rgba(29, 78, 216, 0.06);
    }

    .card-title { font-weight: 700; color: var(--app-text); }
    .card-meta { color: var(--app-text-muted); font-size: 0.9rem; margin-top: 4px; }

    .amount {
      font-weight: 700;
      font-size: 1.3rem;
      white-space: nowrap;
    }

    .income { color: var(--app-income); }
    .expense { color: var(--app-expense); }
  `]
})
export class LedgerComponent implements OnInit {
  dataSource = new MatTableDataSource<BankEntry>([]);
  columns = ['date', 'type', 'paymentMethod', 'amount', 'description', 'actions'];
  filterType: number | null = null;
  filterFrom = '';
  filterTo = '';

  totalIncome = 0;
  totalExpense = 0;
  netBalance = 0;

  constructor(private api: ApiService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    const params: { type?: number; fromDate?: string; toDate?: string } = {};
    if (this.filterType != null) params.type = this.filterType;
    if (this.filterFrom) params.fromDate = this.filterFrom;
    if (this.filterTo) params.toDate = this.filterTo;
    this.api.getBankEntries(params).subscribe(list => {
      this.dataSource.data = list;
      this.totalIncome = list.filter(e => e.type === 0).reduce((sum, e) => sum + e.amount, 0);
      this.totalExpense = list.filter(e => e.type === 1).reduce((sum, e) => sum + e.amount, 0);
      this.netBalance = this.totalIncome - this.totalExpense;
    });
  }

  openDialog(entry?: BankEntry): void {
    const ref = this.dialog.open(BankEntryFormDialogComponent, { width: '450px', data: entry ? { ...entry } : null });
    ref.afterClosed().subscribe(ok => ok && this.load());
  }

  delete(e: BankEntry): void {
    if (confirm('Delete this entry?')) this.api.deleteBankEntry(e.id).subscribe(() => this.load());
  }
}
