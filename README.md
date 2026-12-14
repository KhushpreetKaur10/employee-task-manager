# Employee Task Manager

A responsive employee and task management web application built with Angular and TypeScript.

The application allows users to manage employees, create and assign tasks, track task status, and view overall statistics from a dashboard.


## Features

### Dashboard

- Total employee count
- Active employee count
- Inactive employee count
- Total task count
- Completed task count
- Pending task count
- Dynamic statistics fetched from the API

### Employee Management

- View all employees
- Add new employees
- Edit employee details
- Delete employees
- Search employees by name or email
- Filter employees by department
- Form validation
- Duplicate email validation
- Active/Inactive employee status

### Task Management

- View all tasks
- Add new tasks
- Edit tasks
- Delete tasks
- Search tasks by title or description
- Filter tasks by employee
- Filter tasks by task status
- Assign tasks to existing employees
- Track Pending and Completed tasks

### UI

- Responsive design
- Modern dashboard layout
- Card-based interface
- Navigation bar
- Loading and error messages
- Empty-state messages
- Form validation messages
- Responsive layouts for desktop, tablet, and mobile

## Tech Stack

- Angular
- TypeScript
- HTML5
- CSS3
- Angular Reactive Forms
- Angular Router
- Angular HttpClient
- RxJS
- JSON Server
- npm

## Angular Concepts Used

This project demonstrates the following Angular concepts:

- Components
- Standalone components
- Angular routing
- Route parameters
- Services
- Dependency Injection
- HTTP API integration
- GET, POST, PUT and DELETE requests
- Reactive Forms
- Form validation
- Two-way data binding
- Event binding
- Property binding
- Conditional rendering
- List rendering
- Component communication through services
- Lifecycle hook (`OnInit`)

## Project Structure
```
src/
└── app/
    ├── components/
    │   ├── navbar/
    │   ├── dashboard/
    │   ├── employee-list/
    │   ├── employee-form/
    │   ├── task-list/
    │   └── task-form/
    │
    ├── models/
    │   ├── employee.ts
    │   └── tasks.ts
    │
    ├── services/
    │   ├── employee.ts
    │   └── task.ts
    │
    ├── app.ts
    ├── app.html
    ├── app.css
    ├── app.routes.ts
    └── app.config.ts

db.json
```
## API

The project uses JSON Server as a simple local REST API.

### Employee Endpoints

GET    /employees
POST   /employees
PUT    /employees/:id
DELETE /employees/:id

### Task Endpoints

GET    /tasks
POST   /tasks
PUT    /tasks/:id
DELETE /tasks/:id

## Getting Started

### 1. Clone the repository

After creating your GitHub repository, replace the placeholder with your actual repository URL:

git clone <your-github-repository-url>

For example:

git clone https://github.com/KhushpreetKaur10/employee-task-manager.git

### 2. Navigate to the project

cd employee-task-manager

### 3. Install dependencies

npm install

### 4. Start JSON Server

Open a terminal and run:

npx json-server db.json

The API will be available at:

http://localhost:3000

### 5. Start Angular

Open another terminal and run:

ng serve

The application will be available at:

http://localhost:4200

## Production Build

To create a production build:

ng build

The production files will be generated inside:

dist/

## Example Data

The application contains employee and task data in `db.json`.

### Employees include

* Name
* Email
* Phone
* Department
* Role
* Status

### Tasks include

* Title
* Description
* Assigned employee
* Status

## Validation

The application includes basic form validation such as:

* Required fields
* Valid email format
* 10-digit phone number validation
* Required department selection
* Required role
* Required task assignment
* Duplicate employee email prevention

## Future Improvements

Possible future improvements include:

* Authentication and authorization
* User roles and permissions
* Pagination
* Advanced reporting
* Notifications
* Real backend API
* Database integration
* Advanced task management features

## Author

**Khushpreet Kaur**

Built as an Angular project to demonstrate practical frontend development, REST API integration, CRUD operations, form handling, and responsive UI development.

