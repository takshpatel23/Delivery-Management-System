import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Driver, CreateDriver } from '../../models/driver';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DriverFormDialogComponent } from './driver-form-dialog.component';

@Component({
  selector: 'app-drivers',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule
  ],
  template: `
    <div class="page-header">
      <div>
        <h1 class="page-title">Drivers</h1>
        <p class="page-subtitle">Manage your fleet’s driver roster and contact details.</p>
      </div>
      <button mat-flat-button color="primary" class="action-btn" (click)="openDialog()">
        <mat-icon>add</mat-icon>
        <span>Add Driver</span>
      </button>
    </div>

    <div class="card-grid">
      <mat-card class="entity-card" *ngFor="let d of dataSource.data">
        <mat-card-header>
          <div mat-card-avatar class="avatar">{{ d.name.charAt(0) }}</div>
          <mat-card-title>{{ d.name }}</mat-card-title>
          <mat-card-subtitle>{{ d.email }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <div class="row">
            <span class="label">Phone</span>
            <span class="value">{{ d.phone }}</span>
          </div>
          <div class="row">
            <span class="label">License</span>
            <span class="value">{{ d.licenseNumber }}</span>
          </div>
        </mat-card-content>
        <mat-card-actions align="end">
          <button mat-icon-button (click)="openDialog(d)" aria-label="Edit driver">
            <mat-icon>edit</mat-icon>
          </button>
          <button mat-icon-button color="warn" (click)="delete(d)" aria-label="Delete driver">
            <mat-icon>delete</mat-icon>
          </button>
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

    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 20px;
    }

    .entity-card {
      border: 1px solid rgba(29, 78, 216, 0.12) !important;
      background: #ffffff !important;
      box-shadow: 0 4px 20px rgba(29, 78, 216, 0.06) !important;
      overflow: hidden;
      transition: box-shadow 0.2s ease, border-color 0.2s ease;
    }

    .entity-card:hover {
      box-shadow: 0 8px 28px rgba(29, 78, 216, 0.1) !important;
      border-color: rgba(29, 78, 216, 0.2) !important;
    }

    .avatar {
      background: linear-gradient(135deg, var(--app-primary), var(--app-secondary));
      color: #fff;
      font-weight: 700;
      border-radius: 12px;
      display: grid;
      place-items: center;
      box-shadow: 0 4px 12px rgba(29, 78, 216, 0.3);
    }

    .row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
      font-size: 0.92rem;
    }

    .label { color: var(--app-text-muted); }
    .value { font-weight: 600; color: var(--app-text); }

    mat-card-actions { padding: 14px 16px 16px; border-top: 1px solid #e8f4ff; }
  `]
})
export class DriversComponent implements OnInit {
  dataSource = new MatTableDataSource<Driver>([]);
  columns = ['name', 'phone', 'email', 'licenseNumber', 'actions'];

  constructor(private api: ApiService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getDrivers().subscribe(list => this.dataSource.data = list);
  }

  openDialog(driver?: Driver): void {
    const dialogRef = this.dialog.open(DriverFormDialogComponent, {
      width: '400px',
      data: driver ? { ...driver } : null
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.load();
    });
  }

  delete(d: Driver): void {
    if (confirm(`Delete driver ${d.name}?`)) {
      this.api.deleteDriver(d.id).subscribe(() => this.load());
    }
  }
}
