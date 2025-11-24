import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DailyReport {
  historyId: number;
  employeeName: string;
  reportDate: string;
  sprintNo?: string;
  ticketNo?: string;
  parentPc?: string;
  workPlanned?: string;
  estimation?: number;
  status?: string;
  actualTime?: number;
  reasonForDelay?: string;
  comments?: string;
  versionTimestamp?: string;
}

export interface Employee {
  employeeId: number;
  resourceName: string;
}

@Injectable({
  providedIn: 'root'
})
export class Report {
  private baseUrl = 'http://localhost:9090/api/report';

  constructor(private http: HttpClient) {}

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.baseUrl}/employees`);
  }

  getReports(employee?: string, startDate?: string, endDate?: string): Observable<DailyReport[]> {
    let params = new HttpParams();
    if (employee) params = params.set('employee', employee);
    if (startDate) params = params.set('startDate', startDate);
    if (endDate) params = params.set('endDate', endDate);

    return this.http.get<DailyReport[]>(`${this.baseUrl}/list`, { params });
  }
}
