import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Task, CreateTask, TASK_STATUS } from '../../models/task';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { TaskFormDialogComponent } from './task-form-dialog.component';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSelectModule,
    FormsModule,
    DatePipe
  ],
  template: `
    <div class="page-header">
      <div>
        <h1 class="page-title">Tasks</h1>
        <p class="page-subtitle">Track progress and update task status quickly.</p>
      </div>
      <button mat-flat-button color="primary" class="action-btn" (click)="openDialog()">
        <mat-icon>add</mat-icon>
        <span>Add Task</span>
      </button>
    </div>

    <div class="card-grid">
      <mat-card class="entity-card" *ngFor="let t of dataSource.data">
        <mat-card-header>
          <div mat-card-avatar class="avatar">T</div>
          <mat-card-title>{{ t.description }}</mat-card-title>
          <mat-card-subtitle>{{ t.routeSummary || 'No route assigned' }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <div class="row">
            <span class="label">Status</span>
            <span class="value status" [ngClass]="{'status-pending': t.status === 0, 'status-progress': t.status === 1, 'status-completed': t.status === 2}">
              {{ t.status === 0 ? 'Pending' : t.status === 1 ? 'In Progress' : 'Completed' }}
            </span>
          </div>
          <div class="row">
            <span class="label">Assigned</span>
            <span class="value">{{ t.assignedDate | date:'mediumDate' }}</span>
          </div>
        </mat-card-content>
        <mat-card-actions align="end">
          <button mat-icon-button (click)="openDialog(t)" aria-label="Edit task">
            <mat-icon>edit</mat-icon>
          </button>
          <button mat-icon-button color="warn" (click)="delete(t)" aria-label="Delete task">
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

    .status { font-weight: 700; padding: 2px 10px; border-radius: 999px; }
    .status-pending { background: #fef3c7; color: #b45309; }
    .status-progress { background: #dbeafe; color: var(--app-primary); }
    .status-completed { background: #d1fae5; color: #047857; }

    mat-card-actions { padding: 14px 16px 16px; border-top: 1px solid #e8f4ff; }
  `]
})
export class TasksComponent implements OnInit {
  dataSource = new MatTableDataSource<Task>([]);
  columns = ['description', 'route', 'status', 'assignedDate', 'actions'];

  constructor(private api: ApiService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getTasks().subscribe(list => this.dataSource.data = list);
  }

  openDialog(task?: Task): void {
    const ref = this.dialog.open(TaskFormDialogComponent, { width: '450px', data: task ? { ...task } : null });
    ref.afterClosed().subscribe(ok => ok && this.load());
  }

  changeStatus(t: Task, status: number): void {
    this.api.updateTaskStatus(t.id, status).subscribe(() => this.load());
  }

  delete(t: Task): void {
    if (confirm('Delete this task?')) this.api.deleteTask(t.id).subscribe(() => this.load());
  }
}
