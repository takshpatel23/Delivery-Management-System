import { Component, Inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Overlay } from '@angular/cdk/overlay';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule, MAT_SELECT_SCROLL_STRATEGY } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from '../../services/api.service';
import type { Route } from '../../models/route';
import type { Driver } from '../../models/driver';
import type { Vehicle } from '../../models/vehicle';

const selectScrollStrategyFactory = (overlay: Overlay) => () => overlay.scrollStrategies.noop();

@Component({
  selector: 'app-assign-route-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatFormFieldModule, MatSelectModule, MatButtonModule],
  providers: [
    { provide: MAT_SELECT_SCROLL_STRATEGY, useFactory: selectScrollStrategyFactory, deps: [Overlay] }
  ],
  template: `
    <h2 mat-dialog-title>Assign driver & vehicle</h2>
    <mat-dialog-content class="form-dialog">
      <p class="route-info">{{ data.route.startLocation }} → {{ data.route.endLocation }}</p>
      <div class="form-section-title">Assignment</div>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Driver</mat-label>
        <mat-select [(ngModel)]="driverId" name="driverId" required>
          <mat-option *ngFor="let d of drivers" [value]="d.id">{{ d.name }}</mat-option>
        </mat-select>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Vehicle</mat-label>
        <mat-select [(ngModel)]="vehicleId" name="vehicleId" required>
          <mat-option *ngFor="let v of vehicles" [value]="v.id">{{ v.vehicleNumber }} ({{ v.type }})</mat-option>
        </mat-select>
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end" class="form-actions-classic">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button color="primary" (click)="save()">Assign</button>
    </mat-dialog-actions>
  `,
  styles: [`
    .route-info {
      font-size: 0.9375rem;
      color: var(--app-text-muted);
      margin: 0 0 20px 0;
      padding: 12px 16px;
      background: #faf9f7;
      border: 1px solid var(--app-card-border);
      border-radius: var(--app-radius);
    }
    :host ::ng-deep .form-field-classic { display: block; width: 100%; margin-bottom: 20px; }
    :host ::ng-deep .form-field-classic:last-of-type { margin-bottom: 0; }
  `]
})
export class AssignRouteDialogComponent implements OnInit {
  drivers: Driver[] = [];
  vehicles: Vehicle[] = [];
  driverId: number | null = null;
  vehicleId: number | null = null;

  constructor(
    private dialogRef: MatDialogRef<AssignRouteDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { route: Route },
    private api: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.api.getDrivers().subscribe(d => {
      this.drivers = d;
      if (this.data.route.assignedDriverId) this.driverId = this.data.route.assignedDriverId;
      else if (d.length) this.driverId = d[0].id;
      this.cdr.detectChanges();
    });
    this.api.getVehicles().subscribe(v => {
      this.vehicles = v;
      if (this.data.route.assignedVehicleId) this.vehicleId = this.data.route.assignedVehicleId;
      else if (v.length) this.vehicleId = v[0].id;
      this.cdr.detectChanges();
    });
  }

  save(): void {
    if (this.driverId == null || this.vehicleId == null) return;
    this.api.assignRoute(this.data.route.id, { driverId: this.driverId, vehicleId: this.vehicleId }).subscribe(() => this.dialogRef.close(true));
  }
}
