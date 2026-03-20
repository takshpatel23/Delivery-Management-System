import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Route, CreateRoute } from '../../models/route';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouteFormDialogComponent } from './route-form-dialog.component';
import { AssignRouteDialogComponent } from './assign-route-dialog.component';

@Component({
  selector: 'app-routes',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule, MatTooltipModule],
  template: `
    <div class="page-header">
      <div>
        <h1 class="page-title">Routes</h1>
        <p class="page-subtitle">Define and assign routes with driver + vehicle pairings.</p>
      </div>
      <button mat-flat-button color="primary" class="action-btn" (click)="openDialog()">
        <mat-icon>add</mat-icon>
        <span>Add Route</span>
      </button>
    </div>

    <div class="card-grid">
      <mat-card class="entity-card" *ngFor="let r of dataSource.data">
        <mat-card-header>
          <div mat-card-avatar class="avatar">R</div>
          <mat-card-title>{{ r.startLocation }} → {{ r.endLocation }}</mat-card-title>
          <mat-card-subtitle>{{ r.distance }} km</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <div class="row">
            <span class="label">Driver</span>
            <span class="value">{{ r.assignedDriverName || 'Unassigned' }}</span>
          </div>
          <div class="row">
            <span class="label">Vehicle</span>
            <span class="value">{{ r.assignedVehicleNumber || 'Unassigned' }}</span>
          </div>
        </mat-card-content>
        <mat-card-actions align="end">
          <button mat-icon-button matTooltip="Assign" (click)="assign(r)" aria-label="Assign driver & vehicle">
            <mat-icon>assignment_ind</mat-icon>
          </button>
          <button mat-icon-button (click)="openDialog(r)" aria-label="Edit route">
            <mat-icon>edit</mat-icon>
          </button>
          <button mat-icon-button color="warn" (click)="delete(r)" aria-label="Delete route">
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
      box-shadow: 0 4px 12px rgba(29, 78, 216, 0.3);
      border-radius: 12px;
      display: grid;
      place-items: center;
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
export class RoutesComponent implements OnInit {
  dataSource = new MatTableDataSource<Route>([]);
  columns = ['route', 'distance', 'driver', 'vehicle', 'actions'];

  constructor(private api: ApiService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getRoutes().subscribe(list => this.dataSource.data = list);
  }

  openDialog(route?: Route): void {
    const ref = this.dialog.open(RouteFormDialogComponent, { width: '450px', data: route ? { ...route } : null });
    ref.afterClosed().subscribe(ok => ok && this.load());
  }

  assign(route: Route): void {
    const ref = this.dialog.open(AssignRouteDialogComponent, { width: '400px', data: { route } });
    ref.afterClosed().subscribe(ok => ok && this.load());
  }

  delete(r: Route): void {
    if (confirm(`Delete route ${r.startLocation} → ${r.endLocation}?`)) this.api.deleteRoute(r.id).subscribe(() => this.load());
  }
}
