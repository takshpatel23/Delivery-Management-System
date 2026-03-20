import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Customer } from '../../models/customer';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { CustomerFormDialogComponent } from './customer-form-dialog.component';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  template: `
    <h1 class="page-title">Customers</h1>
    <mat-card>
      <mat-card-header>
        <mat-card-title>All Customers</mat-card-title>
        <button mat-flat-button color="primary" (click)="openDialog()">
          <mat-icon>add</mat-icon> Add Customer
        </button>
      </mat-card-header>
      <mat-card-content>
        <table mat-table [dataSource]="dataSource" class="full-width">
          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef>Name</th>
            <td mat-cell *matCellDef="let c"> {{ c.name }} </td>
          </ng-container>
          <ng-container matColumnDef="contactPerson">
            <th mat-header-cell *matHeaderCellDef>Contact</th>
            <td mat-cell *matCellDef="let c"> {{ c.contactPerson || '—' }} </td>
          </ng-container>
          <ng-container matColumnDef="phone">
            <th mat-header-cell *matHeaderCellDef>Phone</th>
            <td mat-cell *matCellDef="let c"> {{ c.phone }} </td>
          </ng-container>
          <ng-container matColumnDef="email">
            <th mat-header-cell *matHeaderCellDef>Email</th>
            <td mat-cell *matCellDef="let c"> {{ c.email || '—' }} </td>
          </ng-container>
          <ng-container matColumnDef="address">
            <th mat-header-cell *matHeaderCellDef>Address</th>
            <td mat-cell *matCellDef="let c"> {{ c.address }} </td>
          </ng-container>
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let c">
              <button mat-icon-button (click)="openDialog(c)"><mat-icon>edit</mat-icon></button>
              <button mat-icon-button color="warn" (click)="delete(c)"><mat-icon>delete</mat-icon></button>
            </td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="columns"></tr>
          <tr mat-row *matRowDef="let row; columns: columns;"></tr>
        </table>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .page-title { margin-bottom: 28px; border-bottom: 2px solid var(--app-primary); padding-bottom: 10px; }
    mat-card { border: 1px solid rgba(29, 78, 216, 0.12) !important; box-shadow: 0 4px 20px rgba(29, 78, 216, 0.06) !important; }
    mat-card-header { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; border-bottom: 2px solid #e8f4ff !important; }
    .full-width { width: 100%; }
    button[mat-flat-button] { border-radius: 12px !important; text-transform: none !important; font-weight: 600 !important; box-shadow: 0 4px 14px rgba(29, 78, 216, 0.25) !important; }
  `]
})
export class CustomersComponent implements OnInit {
  dataSource = new MatTableDataSource<Customer>([]);
  columns = ['name', 'contactPerson', 'phone', 'email', 'address', 'actions'];

  constructor(private api: ApiService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getCustomers().subscribe(list => (this.dataSource.data = list));
  }

  openDialog(customer?: Customer): void {
    const dialogRef = this.dialog.open(CustomerFormDialogComponent, {
      width: '480px',
      data: customer ? { ...customer } : null
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.load();
    });
  }

  delete(c: Customer): void {
    if (confirm(`Delete customer ${c.name}?`)) {
      this.api.deleteCustomer(c.id).subscribe(() => this.load());
    }
  }
}
