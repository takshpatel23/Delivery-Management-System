import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from '../../services/api.service';
import type { Vehicle, CreateVehicle } from '../../models/vehicle';

@Component({
  selector: 'app-vehicle-form-dialog',
  standalone: true,
  imports: [FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit' : 'Add' }} Vehicle</h2>
    <mat-dialog-content class="form-dialog">
      <div class="form-section-title">Vehicle details</div>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Vehicle number</mat-label>
        <input matInput [(ngModel)]="model.vehicleNumber" name="vehicleNumber" placeholder="e.g. VAN-001" required>
        <mat-hint>Registration or fleet number</mat-hint>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Type</mat-label>
        <input matInput [(ngModel)]="model.type" name="type" placeholder="e.g. Van, Truck" required>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Capacity (kg)</mat-label>
        <input matInput type="number" [(ngModel)]="model.capacity" name="capacity" placeholder="0" required>
        <mat-hint>Maximum load capacity in kilograms</mat-hint>
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end" class="form-actions-classic">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button color="primary" (click)="save()">Save</button>
    </mat-dialog-actions>
  `,
  styles: [`
    :host ::ng-deep .form-field-classic { display: block; width: 100%; margin-bottom: 20px; }
    :host ::ng-deep .form-field-classic:last-of-type { margin-bottom: 0; }
  `]
})
export class VehicleFormDialogComponent {
  model: CreateVehicle;

  constructor(
    private dialogRef: MatDialogRef<VehicleFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Vehicle | null,
    private api: ApiService
  ) {
    this.model = data
      ? { vehicleNumber: data.vehicleNumber, type: data.type, capacity: data.capacity }
      : { vehicleNumber: '', type: '', capacity: 0 };
  }

  save(): void {
    if (!this.model.vehicleNumber?.trim()) return;
    if (this.data) {
      this.api.updateVehicle(this.data.id, this.model).subscribe(() => this.dialogRef.close(true));
    } else {
      this.api.createVehicle(this.model).subscribe(() => this.dialogRef.close(true));
    }
  }
}
