abstract class Person{
    name?:string;
    age?:number;
    email?:string;
   constructor(name:string,age:number,email:string){
        this.name = name;
        this.age = age;
        this.email = email;
    }
}
class Student extends Person{
    constructor(name:string,age:number,email:string){
        super(name, age, email)
    }
    displayDetails():void{
        console.log("Name: ",this.name);
        console.log("Age : ",this.age);
        console.log("Email :", this.email);
    }
    study():void{
        console.log(`${this.name} studied well...`);
    }
    writeExam(): void{
        console.log(`${this.name} passed the exam`);
        }
}
let std1 = new Student("uday",21,"uda@gmail.com");
std1.displayDetails();
std1.study();
std1.writeExam();