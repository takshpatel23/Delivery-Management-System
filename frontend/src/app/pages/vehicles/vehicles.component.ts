import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Vehicle, CreateVehicle } from '../../models/vehicle';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { VehicleFormDialogComponent } from './vehicle-form-dialog.component';

@Component({
  selector: 'app-vehicles',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule],
  template: `
    <div class="page-header">
      <div>
        <h1 class="page-title">Vehicles</h1>
        <p class="page-subtitle">A quick view of your fleet and capacities.</p>
      </div>
      <button mat-flat-button color="primary" class="action-btn" (click)="openDialog()">
        <mat-icon>add</mat-icon>
        <span>Add Vehicle</span>
      </button>
    </div>

    <div class="card-grid">
      <mat-card class="entity-card" *ngFor="let v of dataSource.data">
        <mat-card-header>
          <div mat-card-avatar class="avatar">{{ v.vehicleNumber.split('-')[0] }}</div>
          <mat-card-title>{{ v.vehicleNumber }}</mat-card-title>
          <mat-card-subtitle>{{ v.type }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <div class="row">
            <span class="label">Capacity</span>
            <span class="value">{{ v.capacity | number }} kg</span>
          </div>
        </mat-card-content>
        <mat-card-actions align="end">
          <button mat-icon-button (click)="openDialog(v)" aria-label="Edit vehicle">
            <mat-icon>edit</mat-icon>
          </button>
          <button mat-icon-button color="warn" (click)="delete(v)" aria-label="Delete vehicle">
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
export class VehiclesComponent implements OnInit {
  dataSource = new MatTableDataSource<Vehicle>([]);
  columns = ['vehicleNumber', 'type', 'capacity', 'actions'];

  constructor(private api: ApiService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getVehicles().subscribe(list => this.dataSource.data = list);
  }

  openDialog(vehicle?: Vehicle): void {
    const ref = this.dialog.open(VehicleFormDialogComponent, { width: '400px', data: vehicle ? { ...vehicle } : null });
    ref.afterClosed().subscribe(ok => ok && this.load());
  }

  delete(v: Vehicle): void {
    if (confirm(`Delete vehicle ${v.vehicleNumber}?`)) this.api.deleteVehicle(v.id).subscribe(() => this.load());
  }
}
