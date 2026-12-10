class Demo {
    title: string = "Demo Super class";
    display(): void {
        console.log("This is Displsy function present in Demo class");
    }
}
//  Single Level Inheritance
class Test extends Demo {
    testMethod(): void {
        console.log("This is Test method present in the subclass");
    }
}
// Multi Level Inheritance
class Project extends Test {
    projectProperties(): void {
        this.display();
        this.testMethod();
        let t3 = new Project();
        t3.display();
        t3.testMethod();

        console.log("This is Project properties method present in subclass of test class");
    }
}

// let t1 = new Test();
let t2 = new Project();
t2.projectProperties();
console.log(t2.title);    







