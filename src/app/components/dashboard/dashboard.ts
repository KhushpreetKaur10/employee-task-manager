import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee';

import { Task } from '../../models/tasks';
import { TaskService } from '../../services/task';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {

  employees: Employee[] = [];
  tasks: Task[] = [];

  totalEmployees = 0;
  activeEmployees = 0;
  inactiveEmployees = 0;

  totalTasks = 0;
  completedTasks = 0;
  pendingTasks = 0;

  constructor(
    private employeeService: EmployeeService,
    private taskService: TaskService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {

    // Load employees
    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;

        this.totalEmployees = data.length;

        this.activeEmployees = data.filter(
          employee => employee.status === 'Active'
        ).length;

        this.inactiveEmployees = data.filter(
          employee => employee.status === 'Inactive'
        ).length;

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Employee API Error:', error);
      }
    });

    // Load tasks
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data;

        this.totalTasks = data.length;

        this.completedTasks = data.filter(
          task => task.status === 'Completed'
        ).length;

        this.pendingTasks = data.filter(
          task => task.status === 'Pending'
        ).length;

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Task API Error:', error);
      }
    });
  }
}