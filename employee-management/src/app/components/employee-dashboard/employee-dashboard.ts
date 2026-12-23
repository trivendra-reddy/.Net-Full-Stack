
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboard {

  constructor(public auth: Auth) {}

  employee = {
    id: 101,
    name: 'Rahul Kumar',
    email: 'employee@gmail.com',
    department: 'Information Technology',
    designation: 'Software Developer',
    salary: 35000
  };

  tasks = [
    {
      id: 1,
      title: 'Complete Angular Training',
      description: 'Learn Angular components and routing.',
      status: 'Completed'
    },
    {
      id: 2,
      title: 'Develop Login Page',
      description: 'Create a responsive login page.',
      status: 'In Progress'
    },
    {
      id: 3,
      title: 'Implement Authentication',
      description: 'Implement authentication and route guards.',
      status: 'Pending'
    },
    {
      id: 4,
      title: 'Create Employee Dashboard',
      description: 'Display employee information and tasks.',
      status: 'Pending'
    }
  ];

}
