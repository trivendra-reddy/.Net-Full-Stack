class MainClass{
    atmPin:any=null;
    constructor(atmPin:any){
        this.atmPin = atmPin;
    }
    public static test(name:string, age : number):void{
        console.log(name)
        console.log(age)
    }
}

let a1 = new MainClass(4714);
console.log(a1.atmPin);
MainClass.test("ramu",20)