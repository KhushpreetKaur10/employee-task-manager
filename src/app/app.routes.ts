import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { EmployeeList } from './components/employee-list/employee-list';
import { EmployeeForm } from './components/employee-form/employee-form';
import { TaskList } from './components/task-list/task-list';
import { TaskForm } from './components/task-form/task-form';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: Dashboard
  },
  {
    path: 'employees',
    component: EmployeeList
  },
  {
    path: 'employees/add',
    component: EmployeeForm
  },
  {
    path: 'employees/edit/:id',
    component: EmployeeForm
  },
  {
    path: 'tasks',
    component: TaskList
  },
  {
    path: 'tasks/add',
    component: TaskForm
  },
  {
    path: 'tasks/edit/:id',
    component: TaskForm
  }
];