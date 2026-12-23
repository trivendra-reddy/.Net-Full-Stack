import { Component } from '@angular/core';
import { RouterOutlet,RouterLink } from '@angular/router';
import { Header } from './header/header'; 
import { StudentDetails } from './student-details/student-details';
import { Footer } from './footer/footer';
import { FormsModule } from '@angular/forms';
import { Student } from './student/student';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,StudentDetails,Footer,FormsModule,Student,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  //below lines for compound communiation (parent to child)

Name:String="Sureshhhhhh";
 Roll:Number=12345;
 Branch:String="Information technology";



  
}
