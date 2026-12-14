import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Task } from '../../models/tasks';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-list',
  imports: [RouterLink, FormsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList implements OnInit {

  tasks: Task[] = [];
  filteredTasks: Task[] = [];

  searchText = '';
  selectedEmployee = '';
  selectedStatus = '';

  isLoading = false;
  errorMessage = '';

  constructor(
    private taskService: TaskService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.taskService.getTasks().subscribe({
      next: (data) => {
        console.log('Tasks:', data);

        this.tasks = data;
        this.filteredTasks = data;

        this.isLoading = false;

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Task API Error:', error);

        this.isLoading = false;
        this.errorMessage = 'Unable to load tasks. Please try again.';

        this.cdr.detectChanges();
      }
    });
  }

  applyFilters(): void {
    const search = this.searchText.toLowerCase().trim();

    this.filteredTasks = this.tasks.filter(task => {

      const matchesSearch =
        task.title.toLowerCase().includes(search) ||
        task.description.toLowerCase().includes(search);

      const matchesEmployee =
        this.selectedEmployee === '' ||
        task.assignedTo === this.selectedEmployee;

      const matchesStatus =
        this.selectedStatus === '' ||
        task.status === this.selectedStatus;

      return (
        matchesSearch &&
        matchesEmployee &&
        matchesStatus
      );
    });

    this.cdr.detectChanges();
  }

  clearFilters(): void {
    this.searchText = '';
    this.selectedEmployee = '';
    this.selectedStatus = '';

    this.filteredTasks = this.tasks;

    this.cdr.detectChanges();
  }

  deleteTask(id: string): void {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?'
    );

    if (!confirmed) {
      return;
    }

    this.taskService.deleteTask(id).subscribe({
      next: () => {
        console.log('Task deleted through API:', id);

        this.tasks = this.tasks.filter(
          task => task.id !== id
        );

        this.applyFilters();
      },

      error: (error) => {
        console.error('Error deleting task:', error);
      }
    });
  }
}