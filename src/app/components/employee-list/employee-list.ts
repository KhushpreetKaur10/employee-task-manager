import { ChangeDetectorRef, Component, OnInit } from '@angular/core';import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink, FormsModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  isLoading = false;
errorMessage = '';

searchText = '';
selectedDepartment = '';

  constructor(
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef
  ) {
  }

  ngOnInit(): void {
    this.loadEmployees();
  }
  
  loadEmployees(): void {
  this.isLoading = true;
  this.errorMessage = '';

  this.employeeService.getEmployees().subscribe({
    next: (data) => {
      this.employees = data;
      this.applyFilters();

      this.isLoading = false;

      this.cdr.detectChanges();
    },

    error: (error) => {
      console.error('API Error:', error);

      this.isLoading = false;
      this.errorMessage = 'Unable to load employees. Please try again.';

      this.cdr.detectChanges();
    }
  });
}

  deleteEmployee(id: number): void {

  const confirmed = window.confirm(
    'Are you sure you want to delete this employee?'
  );

  if (!confirmed) {
    return;
  }

  this.employeeService.deleteEmployee(id).subscribe({
    next: () => {
      console.log('Employee deleted through API:', id);

      this.employees = this.employees.filter(
        employee => employee.id !== id
      );

      this.applyFilters();
    },

    error: (error) => {
      console.error('Error deleting employee:', error);
    }
  });
}

  applyFilters(): void {
    this.filteredEmployees = this.employees.filter(employee => {
      const search = this.searchText.toLowerCase();

      const matchesSearch =
        employee.name.toLowerCase().includes(search) ||
        employee.email.toLowerCase().includes(search);

      const matchesDepartment =
        this.selectedDepartment === '' ||
        employee.department === this.selectedDepartment;

      return matchesSearch && matchesDepartment;
    });
  }

  clearFilters(): void {
    this.searchText = '';
    this.selectedDepartment = '';
    this.applyFilters();
  }
}