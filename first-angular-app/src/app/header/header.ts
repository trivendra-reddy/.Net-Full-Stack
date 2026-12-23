import { Component } from '@angular/core';
import { StudentForm } from '../student-form/student-form';

@Component({
  selector: 'app-header',
  imports: [StudentForm],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  Title:string="Student Management Application";
}
