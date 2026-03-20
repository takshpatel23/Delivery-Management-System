import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from '../../services/api.service';
import type { Route, CreateRoute } from '../../models/route';

@Component({
  selector: 'app-route-form-dialog',
  standalone: true,
  imports: [FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit' : 'Add' }} Route</h2>
    <mat-dialog-content class="form-dialog">
      <div class="form-section-title">Locations</div>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Start location</mat-label>
        <input matInput [(ngModel)]="model.startLocation" name="startLocation" placeholder="e.g. Warehouse A" required>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>End location</mat-label>
        <input matInput [(ngModel)]="model.endLocation" name="endLocation" placeholder="e.g. Downtown" required>
      </mat-form-field>
      <div class="form-section-title">Distance & time</div>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Distance (km)</mat-label>
        <input matInput type="number" [(ngModel)]="model.distance" name="distance" placeholder="0" required>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Estimated time (minutes)</mat-label>
        <input matInput type="number" [(ngModel)]="model.estimatedTime" name="estimatedTime" placeholder="0" required>
        <mat-hint>Approximate duration for the route</mat-hint>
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
export class RouteFormDialogComponent {
  model: CreateRoute;

  constructor(
    private dialogRef: MatDialogRef<RouteFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Route | null,
    private api: ApiService
  ) {
    this.model = data
      ? { startLocation: data.startLocation, endLocation: data.endLocation, distance: data.distance, estimatedTime: data.estimatedTime }
      : { startLocation: '', endLocation: '', distance: 0, estimatedTime: 0 };
  }

  save(): void {
    if (!this.model.startLocation?.trim()) return;
    if (this.data) {
      this.api.updateRoute(this.data.id, this.model).subscribe(() => this.dialogRef.close(true));
    } else {
      this.api.createRoute(this.model).subscribe(() => this.dialogRef.close(true));
    }
  }
}
