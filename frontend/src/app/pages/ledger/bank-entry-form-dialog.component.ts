import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Overlay } from '@angular/cdk/overlay';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule, MAT_SELECT_SCROLL_STRATEGY } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from '../../services/api.service';
import type { BankEntry, CreateBankEntry } from '../../models/bank-entry';
import { ENTRY_TYPE, PAYMENT_METHOD } from '../../models/bank-entry';

const selectScrollStrategyFactory = (overlay: Overlay) => () => overlay.scrollStrategies.noop();

@Component({
  selector: 'app-bank-entry-form-dialog',
  standalone: true,
  imports: [FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  providers: [
    { provide: MAT_SELECT_SCROLL_STRATEGY, useFactory: selectScrollStrategyFactory, deps: [Overlay] }
  ],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit' : 'Add' }} ledger entry</h2>
    <mat-dialog-content class="form-dialog">
      <div class="form-section-title">Date & type</div>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Date and time</mat-label>
        <input matInput type="datetime-local" [(ngModel)]="model.date" name="date" required>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Type</mat-label>
        <mat-select [(ngModel)]="model.type" name="type" required>
          <mat-option [value]="ENTRY_TYPE.Income">Income</mat-option>
          <mat-option [value]="ENTRY_TYPE.Expense">Expense</mat-option>
        </mat-select>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Payment method</mat-label>
        <mat-select [(ngModel)]="model.paymentMethod" name="paymentMethod" required>
          <mat-option [value]="PAYMENT_METHOD.Cash">Cash</mat-option>
          <mat-option [value]="PAYMENT_METHOD.Bank">Bank</mat-option>
          <mat-option [value]="PAYMENT_METHOD.Other">Other</mat-option>
        </mat-select>
      </mat-form-field>
      <div class="form-section-title">Amount & description</div>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Amount (₹)</mat-label>
        <input matInput type="number" step="0.01" [(ngModel)]="model.amount" name="amount" placeholder="0.00" required>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Description</mat-label>
        <input matInput [(ngModel)]="model.description" name="description" placeholder="e.g. Monthly delivery contracts" required>
        <mat-hint>Brief description of the transaction</mat-hint>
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
export class BankEntryFormDialogComponent {
  ENTRY_TYPE = ENTRY_TYPE;
  PAYMENT_METHOD = PAYMENT_METHOD;
  model: CreateBankEntry;

  constructor(
    private dialogRef: MatDialogRef<BankEntryFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: BankEntry | null,
    private api: ApiService
  ) {
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 16);
    if (data) {
      const d = new Date(data.date);
      const pad = (n: number) => n.toString().padStart(2, '0');
      const dateLocal = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
      this.model = {
        date: dateLocal,
        type: data.type,
        paymentMethod: data.paymentMethod,
        amount: data.amount,
        description: data.description
      };
    } else {
      this.model = { date: dateStr, type: ENTRY_TYPE.Income, paymentMethod: PAYMENT_METHOD.Bank, amount: 0, description: '' };
    }
  }

  save(): void {
    if (!this.model.description?.trim()) return;
    const dto = {
      ...this.model,
      date: new Date(this.model.date).toISOString()
    };
    if (this.data) {
      this.api.updateBankEntry(this.data.id, dto).subscribe(() => this.dialogRef.close(true));
    } else {
      this.api.createBankEntry(dto).subscribe(() => this.dialogRef.close(true));
    }
  }
}
