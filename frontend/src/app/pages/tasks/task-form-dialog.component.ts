import { Component, Inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Overlay } from '@angular/cdk/overlay';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule, MAT_SELECT_SCROLL_STRATEGY } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from '../../services/api.service';
import type { Task, CreateTask } from '../../models/task';
import type { Route } from '../../models/route';
import { TASK_STATUS } from '../../models/task';

const selectScrollStrategyFactory = (overlay: Overlay) => () => overlay.scrollStrategies.noop();

@Component({
  selector: 'app-task-form-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  providers: [
    { provide: MAT_SELECT_SCROLL_STRATEGY, useFactory: selectScrollStrategyFactory, deps: [Overlay] }
  ],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit' : 'Add' }} Task</h2>
    <mat-dialog-content class="form-dialog">
      <div class="form-section-title">Task details</div>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Route</mat-label>
        <mat-select [(ngModel)]="model.routeId" name="routeId" required>
          <mat-option *ngFor="let r of routes" [value]="r.id">{{ r.startLocation }} → {{ r.endLocation }}</mat-option>
        </mat-select>
        <mat-hint>Select the route for this task</mat-hint>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Description</mat-label>
        <input matInput [(ngModel)]="model.description" name="description" placeholder="e.g. Deliver packages to client" required>
      </mat-form-field>
      <mat-form-field appearance="outline" class="form-field-classic">
        <mat-label>Status</mat-label>
        <mat-select [(ngModel)]="model.status" name="status">
          <mat-option [value]="TASK_STATUS.Pending">Pending</mat-option>
          <mat-option [value]="TASK_STATUS.InProgress">In progress</mat-option>
          <mat-option [value]="TASK_STATUS.Completed">Completed</mat-option>
        </mat-select>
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
export class TaskFormDialogComponent implements OnInit {
  TASK_STATUS = TASK_STATUS;
  routes: Route[] = [];
  model: CreateTask;

  constructor(
    private dialogRef: MatDialogRef<TaskFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Task | null,
    private api: ApiService,
    private cdr: ChangeDetectorRef
  ) {
    this.model = data
      ? { routeId: data.routeId, description: data.description, status: data.status }
      : { routeId: 0, description: '', status: TASK_STATUS.Pending };
  }

  ngOnInit(): void {
    this.api.getRoutes().subscribe(r => {
      this.routes = r;
      if (!this.data && r.length && !this.model.routeId) this.model.routeId = r[0].id;
      this.cdr.detectChanges();
    });
  }

  save(): void {
    if (!this.model.description?.trim() || !this.model.routeId) return;
    if (this.data) {
      this.api.updateTask(this.data.id, this.model).subscribe(() => this.dialogRef.close(true));
    } else {
      this.api.createTask(this.model).subscribe(() => this.dialogRef.close(true));
    }
  }
}
