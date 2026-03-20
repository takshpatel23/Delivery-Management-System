export interface Route {
  id: number;
  startLocation: string;
  endLocation: string;
  distance: number;
  estimatedTime: number;
  assignedDriverId?: number;
  assignedVehicleId?: number;
  assignedDriverName?: string;
  assignedVehicleNumber?: string;
}

export interface CreateRoute {
  startLocation: string;
  endLocation: string;
  distance: number;
  estimatedTime: number;
}

export interface AssignRoute {
  driverId: number;
  vehicleId: number;
}
