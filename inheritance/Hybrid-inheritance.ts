interface Employee {
    id?: number;
    name?: string;
    salary?: number;
    displayDetails(): void;
    CalculateSalary(): void;
}
interface Developer extends Employee {
    writeCode(): void;
    debugCode(): void;
}
interface Test extends Employee {
    manualTesting(): void;
    findBugs(): void;
}
interface SeniorDeveloper extends Developer {
    reviewCode(): void;
    designSystem(): void;
}
interface AutomationTests extends Test {
    writeTestScript(): void;
    executeScript(): void;
}
class ProjectLead implements SeniorDeveloper, AutomationTests {
    id: number;
    name: string;
    salary: number;
    constructor(id: number, name: string, salary: number) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    assignTasks(): void {
        console.log("Tasks will be assigned");
    }
    monitorProject(): void {
        console.log("Tasks will be monitored..");
    }
    generateReport(): void {
        console.log("Reports will be generated...");
    }
    displayDetails(): void {
        console.log(this.id, this.name, this.salary);
        t1.assignTasks()
        t1.debugCode()
        t1.designSystem()
        t1.executeScript()
        t1.findBugs()
        t1.generateReport()
        t1.manualTesting()
        t1.monitorProject()
        t1.reviewCode()
        t1.writeCode()
        t1.writeTestScript()
    }
    CalculateSalary(): number {
        return this.salary * 12;
    }
    writeCode(): void {
        console.log("code will be written");
    }
    debugCode(): void {
        console.log("code will be debugged");
    }
    manualTesting(): void {
        console.log("code will be tested manually");
    }
    findBugs(): void {
        console.log("bugs will be identified");
    }
    reviewCode(): void {
        console.log("code will be reviewed");
    }
    designSystem(): void {
        console.log("system need to be designed");
    }
    writeTestScript(): void {
        console.log("test scirpt will be written");
    }
    executeScript(): void {
        console.log("script will be executed");
    }
}
let t1 = new ProjectLead(101, "uday", 24499);
console.log(t1.CalculateSalary())
t1.displayDetails(); 



