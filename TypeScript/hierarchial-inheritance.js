"use strict";
class Person {
    name;
    age;
    email;
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
}
class Student extends Person {
    constructor(name, age, email) {
        super(name, age, email);
    }
    displayDetails() {
        console.log("Name: ", this.name);
        console.log("Age : ", this.age);
        console.log("Email :", this.email);
    }
    study() {
        console.log(`${this.name} studied well...`);
    }
    writeExam() {
        console.log(`${this.name} passed the exam`);
    }
}
let std1 = new Student("uday", 21, "uda@gmail.com");
std1.displayDetails();
std1.study();
std1.writeExam();
