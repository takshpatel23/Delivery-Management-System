export interface DashboardStats {
  totalDrivers: number;
  totalVehicles: number;
  activeTasks: number;
  completedTasks: number;
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
  recentRoutes: RouteSummary[];
  recentTasks: TaskSummary[];
}

export interface RouteSummary {
  id: number;
  startLocation: string;
  endLocation: string;
  driverName?: string;
}

export interface TaskSummary {
  id: number;
  description: string;
  status: string;
  assignedDate: string;
}
