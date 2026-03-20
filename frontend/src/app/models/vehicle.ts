export interface Vehicle {
  id: number;
  vehicleNumber: string;
  type: string;
  capacity: number;
}

export interface CreateVehicle {
  vehicleNumber: string;
  type: string;
  capacity: number;
}
