import { Component,Input,inject } from '@angular/core';
import { NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe,CurrencyPipe,PercentPipe,TitleCasePipe } from '@angular/common';
import { studentService } from '../student-service';



@Component({
  selector: 'app-student-details',
  imports: [NgStyle,FormsModule,UpperCasePipe,CurrencyPipe,PercentPipe,TitleCasePipe],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css',
})
export class StudentDetails {
  //this lines for compound communication(parent -to- child) atual values are in main.ts
  @Input() name:String="";
  @Input() roll:Number=0;
  @Input() branch:String=""; 

//this lines for loops using @loop
  students=[
  {name:"ravi",marks:80},
  {name:"suresh",marks:30},
  {name:"nani",marks:90}
];

//this lines for automatic input display when user enter input.most used for [(ngModel)] from FormsModule.
name1:string="";
num1:number=0;
num2:number=0;








}
