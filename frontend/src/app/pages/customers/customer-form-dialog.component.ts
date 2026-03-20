import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from '../../services/api.service';
import type { Customer, CreateCustomer } from '../../models/customer';

@Component({
  selector: 'app-customer-form-dialog',
  standalone: true,
  imports: [FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit' : 'Add' }} Customer</h2>
    <mat-dialog-content class="form-dialog">
      <div class="form-section-title">Company & contact</div>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Company / Customer name</mat-label>
        <input matInput [(ngModel)]="model.name" name="name" placeholder="e.g. Acme Corp" required>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Contact person</mat-label>
        <input matInput [(ngModel)]="model.contactPerson" name="contactPerson" placeholder="e.g. Jane Doe">
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Phone</mat-label>
        <input matInput [(ngModel)]="model.phone" name="phone" placeholder="e.g. 555-0100" required>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Email</mat-label>
        <input matInput type="email" [(ngModel)]="model.email" name="email" placeholder="contact@company.com">
      </mat-form-field>
      <div class="form-section-title">Address</div>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Delivery address</mat-label>
        <input matInput [(ngModel)]="model.address" name="address" placeholder="Street, city, postal code" required>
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
export class CustomerFormDialogComponent {
  model: CreateCustomer;

  constructor(
    private dialogRef: MatDialogRef<CustomerFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Customer | null,
    private api: ApiService
  ) {
    this.model = data
      ? {
          name: data.name,
          contactPerson: data.contactPerson,
          phone: data.phone,
          email: data.email,
          address: data.address
        }
      : { name: '', contactPerson: '', phone: '', email: '', address: '' };
  }

  save(): void {
    if (!this.model.name?.trim() || !this.model.address?.trim()) return;
    if (this.data) {
      this.api.updateCustomer(this.data.id, this.model).subscribe(() => this.dialogRef.close(true));
    } else {
      this.api.createCustomer(this.model).subscribe(() => this.dialogRef.close(true));
    }
  }
}
