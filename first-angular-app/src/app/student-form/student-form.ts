import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentForm {

  StudentForm=new FormGroup({
    StudentName:new FormControl(
      '',[Validators.required,Validators.minLength(3)]
    ),
    RollNo:new FormControl(
      '',[Validators.required],
    
    ),
    Branch:new FormControl(
      '',[Validators.required]
    ),
    Email:new FormControl(
      '',[Validators.email]
    )

  });
  values:any=null;
 getSubmit(){
  if(this.StudentForm.valid){
 this.values=this.StudentForm.value;
  }
    
  }
 }

