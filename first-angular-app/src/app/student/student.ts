import { Component,inject } from '@angular/core';
import { studentService } from '../student-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  imports: [FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {
  SD=inject(studentService);
  players:string[]=this.SD.getStudents();
 
  getStudent(){
    this.players=this.SD.getStudents();
      return this.players;
  }
  Name1:string="";
 addStudent(){
  if(this.Name1.trim() != ""){
    this.SD.studentAdd(this.Name1);
    this.Name1="";
  }
 }

 deleteStudent(index:number){
  this.SD.studentDelete(index);
 }
studentCount:number=0;
showCount:boolean=false;
 count(){
  this.studentCount= this.players.length;
  this.showCount=true;
  
 }


}
