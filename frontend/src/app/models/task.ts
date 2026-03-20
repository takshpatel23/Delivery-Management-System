export interface Task {
  id: number;
  routeId: number;
  routeSummary?: string;
  description: string;
  status: number;
  statusName: string;
  assignedDate: string;
}

export interface CreateTask {
  routeId: number;
  description: string;
  status: number;
}

export const TASK_STATUS = { Pending: 0, InProgress: 1, Completed: 2 };
