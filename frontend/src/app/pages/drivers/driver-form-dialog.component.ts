import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from '../../services/api.service';
import type { Driver, CreateDriver } from '../../models/driver';

@Component({
  selector: 'app-driver-form-dialog',
  standalone: true,
  imports: [FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit' : 'Add' }} Driver</h2>
    <mat-dialog-content class="form-dialog">
      <div class="form-section-title">Personal details</div>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Full name</mat-label>
        <input matInput [(ngModel)]="model.name" name="name" placeholder="e.g. John Smith" required>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Phone</mat-label>
        <input matInput [(ngModel)]="model.phone" name="phone" placeholder="e.g. 9876543210" required>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Email</mat-label>
        <input matInput type="email" [(ngModel)]="model.email" name="email" placeholder="driver@company.com" required>
      </mat-form-field>
      <div class="form-section-title">License</div>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>License number</mat-label>
        <input matInput [(ngModel)]="model.licenseNumber" name="licenseNumber" placeholder="As on driving license" required>
        <mat-hint>Enter as shown on the license document</mat-hint>
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end" class="form-actions-classic">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button color="primary" (click)="save()">Save</button>
    </mat-dialog-actions>
  `,
  styles: [`
    :host ::ng-deep .form-field-classic {
      display: block;
      width: 100%;
      margin-bottom: 20px;
      --mdc-outlined-text-field-container-shape: 12px;
    }
    :host ::ng-deep .form-field-classic:last-of-type { margin-bottom: 0; }
    :host ::ng-deep .form-section-title { color: var(--app-primary); }
  `]
})
export class DriverFormDialogComponent {
  model: CreateDriver;

  constructor(
    private dialogRef: MatDialogRef<DriverFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Driver | null,
    private api: ApiService
  ) {
    this.model = data
      ? { name: data.name, phone: data.phone, email: data.email, licenseNumber: data.licenseNumber }
      : { name: '', phone: '', email: '', licenseNumber: '' };
  }

  save(): void {
    if (!this.model.name?.trim()) return;
    if (this.data) {
      this.api.updateDriver(this.data.id, this.model).subscribe(() => this.dialogRef.close(true));
    } else {
      this.api.createDriver(this.model).subscribe(() => this.dialogRef.close(true));
    }
  }
}
