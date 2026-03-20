import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import type { Driver, CreateDriver } from '../models/driver';
import type { Vehicle, CreateVehicle } from '../models/vehicle';
import type { Route, CreateRoute, AssignRoute } from '../models/route';
import type { Task, CreateTask } from '../models/task';
import type { BankEntry, CreateBankEntry } from '../models/bank-entry';
import type { DashboardStats } from '../models/dashboard';
import type { Customer, CreateCustomer } from '../models/customer';

export interface LedgerGroup {
  key: string;
  entries: BankEntry[];
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Dashboard
  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.base}/Dashboard/stats`);
  }

  // Drivers
  getDrivers(): Observable<Driver[]> {
    return this.http.get<Driver[]>(`${this.base}/Drivers`);
  }
  getDriver(id: number): Observable<Driver> {
    return this.http.get<Driver>(`${this.base}/Drivers/${id}`);
  }
  createDriver(dto: CreateDriver): Observable<Driver> {
    return this.http.post<Driver>(`${this.base}/Drivers`, dto);
  }
  updateDriver(id: number, dto: CreateDriver): Observable<void> {
    return this.http.put<void>(`${this.base}/Drivers/${id}`, dto);
  }
  deleteDriver(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/Drivers/${id}`);
  }

  // Vehicles
  getVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(`${this.base}/Vehicles`);
  }
  getVehicle(id: number): Observable<Vehicle> {
    return this.http.get<Vehicle>(`${this.base}/Vehicles/${id}`);
  }
  createVehicle(dto: CreateVehicle): Observable<Vehicle> {
    return this.http.post<Vehicle>(`${this.base}/Vehicles`, dto);
  }
  updateVehicle(id: number, dto: CreateVehicle): Observable<void> {
    return this.http.put<void>(`${this.base}/Vehicles/${id}`, dto);
  }
  deleteVehicle(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/Vehicles/${id}`);
  }

  // Routes
  getRoutes(): Observable<Route[]> {
    return this.http.get<Route[]>(`${this.base}/Routes`);
  }
  getRoute(id: number): Observable<Route> {
    return this.http.get<Route>(`${this.base}/Routes/${id}`);
  }
  createRoute(dto: CreateRoute): Observable<Route> {
    return this.http.post<Route>(`${this.base}/Routes`, dto);
  }
  updateRoute(id: number, dto: CreateRoute): Observable<void> {
    return this.http.put<void>(`${this.base}/Routes/${id}`, dto);
  }
  assignRoute(id: number, dto: AssignRoute): Observable<void> {
    return this.http.put<void>(`${this.base}/Routes/${id}/assign`, dto);
  }
  deleteRoute(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/Routes/${id}`);
  }

  // Tasks
  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.base}/Tasks`);
  }
  getTask(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.base}/Tasks/${id}`);
  }
  createTask(dto: CreateTask): Observable<Task> {
    return this.http.post<Task>(`${this.base}/Tasks`, dto);
  }
  updateTask(id: number, dto: CreateTask): Observable<void> {
    return this.http.put<void>(`${this.base}/Tasks/${id}`, dto);
  }
  updateTaskStatus(id: number, status: number): Observable<void> {
    return this.http.patch<void>(`${this.base}/Tasks/${id}/status`, { status });
  }
  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/Tasks/${id}`);
  }

  // Bank entries
  getBankEntries(params?: { type?: number; fromDate?: string; toDate?: string }): Observable<BankEntry[]> {
    let httpParams = new HttpParams();
    if (params?.type != null) httpParams = httpParams.set('type', params.type);
    if (params?.fromDate) httpParams = httpParams.set('fromDate', params.fromDate);
    if (params?.toDate) httpParams = httpParams.set('toDate', params.toDate);
    return this.http.get<BankEntry[]>(`${this.base}/BankEntries`, { params: httpParams });
  }
  getLedger(groupBy: 'month' | 'type' = 'month'): Observable<LedgerGroup[]> {
    return this.http.get<LedgerGroup[]>(`${this.base}/BankEntries/ledger`, {
      params: { groupBy }
    });
  }
  getBankEntry(id: number): Observable<BankEntry> {
    return this.http.get<BankEntry>(`${this.base}/BankEntries/${id}`);
  }
  createBankEntry(dto: CreateBankEntry): Observable<BankEntry> {
    return this.http.post<BankEntry>(`${this.base}/BankEntries`, dto);
  }
  updateBankEntry(id: number, dto: CreateBankEntry): Observable<void> {
    return this.http.put<void>(`${this.base}/BankEntries/${id}`, dto);
  }
  deleteBankEntry(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/BankEntries/${id}`);
  }

  // Customers
  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.base}/Customers`);
  }
  getCustomer(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.base}/Customers/${id}`);
  }
  createCustomer(dto: CreateCustomer): Observable<Customer> {
    return this.http.post<Customer>(`${this.base}/Customers`, dto);
  }
  updateCustomer(id: number, dto: CreateCustomer): Observable<void> {
    return this.http.put<void>(`${this.base}/Customers/${id}`, dto);
  }
  deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/Customers/${id}`);
  }
}
