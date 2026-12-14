import { Component } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { EmployeeService } from '../../services/employee';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm {

  employeeForm;

  isEditMode = false;
  employeeId: number | null = null;

  duplicateEmailError = '';

  // Stores the employee's existing status while editing
  employeeStatus = 'Active';

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
  ) {

    this.employeeForm = this.fb.group({
      name: ['', Validators.required],

      email: [
        '',
        [Validators.required, Validators.email]
      ],

      phone: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]{10}$')
        ]
      ],

      department: ['', Validators.required],

      role: ['', Validators.required]
    });

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.employeeId = Number(id);

      this.loadEmployee(this.employeeId);
    }
  }


  loadEmployee(id: number): void {

    this.employeeService.getEmployees().subscribe({

      next: (employees) => {

        const employee = employees.find(
          employee => Number(employee.id) === Number(id)
        );

        if (employee) {

          // Keep the employee's existing status
          this.employeeStatus = employee.status;

          this.employeeForm.patchValue({
            name: employee.name,
            email: employee.email,
            phone: employee.phone,
            department: employee.department,
            role: employee.role
          });

        }
      },

      error: (error) => {
        console.error('Error loading employee:', error);
      }

    });
  }


  onSubmit(): void {

    if (this.employeeForm.invalid) {

      this.employeeForm.markAllAsTouched();

      return;
    }

    // Clear previous duplicate error
    this.duplicateEmailError = '';

    const email =
      this.employeeForm.value.email
        ?.trim()
        .toLowerCase() ?? '';


    // Get all existing employees
    this.employeeService.getEmployees().subscribe({

      next: (employees) => {

        // Check whether the email already exists
        const duplicate = employees.find(employee => {

          const existingEmail =
            employee.email.trim().toLowerCase();

          return (
            existingEmail === email &&
            Number(employee.id) !== this.employeeId
          );

        });


        // If duplicate exists, stop here
        if (duplicate) {

          this.duplicateEmailError =
            'An employee with this email already exists.';

          return;
        }


        // No duplicate → save employee
        this.saveEmployee();
      },


      error: (error) => {

        console.error(
          'Error checking employee email:',
          error
        );

      }

    });
  }


  saveEmployee(): void {

    // EDIT EMPLOYEE
    if (this.isEditMode && this.employeeId !== null) {

      const updatedEmployee: Employee = {

        id: this.employeeId,

        name:
          this.employeeForm.value.name ?? '',

        email:
          this.employeeForm.value.email ?? '',

        phone:
          this.employeeForm.value.phone ?? '',

        department:
          this.employeeForm.value.department ?? '',

        role:
          this.employeeForm.value.role ?? '',

        // Keep the existing status
        status: this.employeeStatus
      };


      this.employeeService
        .updateEmployee(updatedEmployee)
        .subscribe({

          next: (response) => {

            console.log(
              'Employee updated through API:',
              response
            );

            this.router.navigate(['/employees']);
          },

          error: (error) => {

            console.error(
              'Error updating employee:',
              error
            );

          }

        });

    }


    // ADD EMPLOYEE
    else {

      const newEmployee: Employee = {

        id: Date.now(),

        name:
          this.employeeForm.value.name ?? '',

        email:
          this.employeeForm.value.email ?? '',

        phone:
          this.employeeForm.value.phone ?? '',

        department:
          this.employeeForm.value.department ?? '',

        role:
          this.employeeForm.value.role ?? '',

        status: 'Active'
      };


      this.employeeService
        .addEmployee(newEmployee)
        .subscribe({

          next: (response) => {

            console.log(
              'Employee added through API:',
              response
            );

            this.router.navigate(['/employees']);
          },

          error: (error) => {

            console.error(
              'Error adding employee:',
              error
            );

          }

        });
    }
  }
}