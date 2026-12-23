
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {

  employees: Employee[] = [
    {
      id: 101,
      name: 'Rahul Kumar',
      email: 'rahul@gmail.com',
      department: 'IT',
      designation: 'Developer',
      salary: 35000
    },
    {
      id: 102,
      name: 'Priya Sharma',
      email: 'priya@gmail.com',
      department: 'HR',
      designation: 'HR Executive',
      salary: 30000
    },
    {
      id: 103,
      name: 'Arjun Reddy',
      email: 'arjun@gmail.com',
      department: 'IT',
      designation: 'Software Engineer',
      salary: 45000
    },
    {
      id: 104,
      name: 'Sneha Patel',
      email: 'sneha@gmail.com',
      department: 'Finance',
      designation: 'Accountant',
      salary: 32000
    },
    {
      id: 105,
      name: 'Kiran Kumar',
      email: 'kiran@gmail.com',
      department: 'Marketing',
      designation: 'Marketing Executive',
      salary: 28000
    }
  ];

  deleteEmployee(id: number): void {
    this.employees = this.employees.filter(
      employee => employee.id !== id
    );
  }

  editEmployee(employee: Employee): void {
    alert('Edit employee: ' + employee.name);
  }

  addEmployee(): void {
    alert('Add Employee functionality can be implemented here.');
  }
}
