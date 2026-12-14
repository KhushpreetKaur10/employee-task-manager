import { Component } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { TaskService } from '../../services/task';
import { Task } from '../../models/tasks';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {

  taskForm;

  isEditMode = false;
  taskId: string | null = null;

  employees: Employee[] = [];

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      assignedTo: ['', Validators.required],
      status: ['Pending', Validators.required]
    });

    this.loadEmployees();

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.taskId = id;

      this.loadTask(id);
    }
  }

  loadEmployees(): void {
    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
      },

      error: (error) => {
        console.error('Error loading employees:', error);
      }
    });
  }

  loadTask(id: string): void {
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        const task = tasks.find(
          task => String(task.id) === String(id)
        );

        if (task) {
          this.taskForm.patchValue({
            title: task.title,
            description: task.description,
            assignedTo: task.assignedTo,
            status: task.status
          });
        }
      },

      error: (error) => {
        console.error('Error loading task:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    if (this.isEditMode && this.taskId !== null) {

      const updatedTask: Task = {
        id: this.taskId,
        title: this.taskForm.value.title ?? '',
        description: this.taskForm.value.description ?? '',
        assignedTo: this.taskForm.value.assignedTo ?? '',
        status: this.taskForm.value.status ?? 'Pending'
      };

      this.taskService.updateTask(updatedTask).subscribe({
        next: (response) => {
          console.log('Task updated through API:', response);

          this.router.navigate(['/tasks']);
        },

        error: (error) => {
          console.error('Error updating task:', error);
        }
      });

    } else {

      const newTask: Task = {
        id: Date.now().toString(),
        title: this.taskForm.value.title ?? '',
        description: this.taskForm.value.description ?? '',
        assignedTo: this.taskForm.value.assignedTo ?? '',
        status: this.taskForm.value.status ?? 'Pending'
      };

      this.taskService.addTask(newTask).subscribe({
        next: (response) => {
          console.log('Task added through API:', response);

          this.router.navigate(['/tasks']);
        },

        error: (error) => {
          console.error('Error adding task:', error);
        }
      });
    }
  }
}