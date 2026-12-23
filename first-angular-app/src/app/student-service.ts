import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class studentService {
Names:string[]=[
  "ramesh",
  "suresh"
  ];

  getStudents(){
 return this.Names;
  }
   
  studentAdd(name:string){
    this.Names.push(name);
    
  }
  studentDelete(index:number){
    this.Names.splice(index,1);
  }

}
