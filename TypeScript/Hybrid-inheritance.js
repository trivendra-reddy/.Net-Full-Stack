"use strict";
class ProjectLead {
    id;
    name;
    salary;
    constructor(id, name, salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    assignTasks() {
        console.log("Tasks will be assigned");
    }
    monitorProject() {
        console.log("Tasks will be monitored..");
    }
    generateReport() {
        console.log("Reports will be generated...");
    }
    displayDetails() {
        console.log(this.id, this.name, this.salary);
        t1.assignTasks();
        t1.debugCode();
        t1.designSystem();
        t1.executeScript();
        t1.findBugs();
        t1.generateReport();
        t1.manualTesting();
        t1.monitorProject();
        t1.reviewCode();
        t1.writeCode();
        t1.writeTestScript();
    }
    CalculateSalary() {
        return this.salary * 12;
    }
    writeCode() {
        console.log("code will be written");
    }
    debugCode() {
        console.log("code will be debugged");
    }
    manualTesting() {
        console.log("code will be tested manually");
    }
    findBugs() {
        console.log("bugs will be identified");
    }
    reviewCode() {
        console.log("code will be reviewed");
    }
    designSystem() {
        console.log("system need to be designed");
    }
    writeTestScript() {
        console.log("test scirpt will be written");
    }
    executeScript() {
        console.log("script will be executed");
    }
}
let t1 = new ProjectLead(101, "uday", 24499);
console.log(t1.CalculateSalary());
t1.displayDetails();
