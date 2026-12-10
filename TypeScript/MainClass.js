"use strict";
class MainClass {
    atmPin = null;
    constructor(atmPin) {
        this.atmPin = atmPin;
    }
    static test(name, age) {
        console.log(name);
        console.log(age);
    }
}
let a1 = new MainClass(4714);
console.log(a1.atmPin);
MainClass.test("ramu", 20);
