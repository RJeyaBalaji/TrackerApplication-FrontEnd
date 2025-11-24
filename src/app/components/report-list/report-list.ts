import { Component, ChangeDetectionStrategy, ViewChild, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Report, Employee, DailyReport } from '../../services/report';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-report-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatChipsModule,
    MatTooltipModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './report-list.html',
  styleUrls: ['./report-list.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReportList implements OnInit {
  employee: string = '';
  startDate: string = '';
  endDate: string = '';
  employees: Employee[] = [];
  dataSource = new MatTableDataSource<DailyReport>([]);
  displayedColumns: string[] = [
    'employeeName', 'reportDate', 'sprintNo', 'parentPc', 'ticketNo',
    'workPlanned', 'estimation', 'status', 'actualTime', 'reasonForDelay', 'comments'
  ];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private reportService: Report) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.reportService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        console.log('Employees loaded:', data); // Optional debug
      },
      error: (err) => {
        console.error('Error loading employees:', err);
      }
    });
  }

  onSubmit(): void {
  const formattedStart = this.startDate ? new Date(this.startDate).toISOString().split('T')[0] : '';
  const formattedEnd = this.endDate ? new Date(this.endDate).toISOString().split('T')[0] : '';

  this.reportService.getReports(this.employee, formattedStart, formattedEnd).subscribe({
    next: (data) => {
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
    },
    error: (err) => {
      console.error('Error loading reports:', err);
    }
  });
}


  onReset(): void {
    this.employee = '';
    this.startDate = '';
    this.endDate = '';
    this.dataSource.data = [];
  }

  getStatusColor(status: string): string {
    switch (status.toLowerCase()) {
      case 'completed': return 'green';
      case 'in progress': return 'orange';
      case 'failed': return 'red';
      default: return 'gray';
    }
  }
}
