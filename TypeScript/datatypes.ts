let myname = "uday sai kumar";
console.log(myname);

let age : number = true;
console.log(age);
console.log(typeof age);

// object datatype

let obj = {
    name: "uday",
    role: "developer"
};
console.log(obj);

interface Product_types{
    product_name:string,
    price : number,
    brand : string,
    ratings : number,
    description : string
};
// object
let ProductDetails:Product_types={
    product_name:"laptop",
    price:10,
    brand:"lenovo",
    ratings:5,
    description:""
}
console.log( ProductDetails);
// boolean
let isActive : boolean=true;
console.log(isActive);

// arrays

let arr:Array<number> = [2,3,4,5]
console.log(arr);

const arr1:Array<any>=[10,"uday",null]
console.log(arr1);

// null

let a:null = null;
let b:undefined = undefined;
console.log(a,b);
console.log(typeof a);
console.log(typeof b);

class Display{
    public getDetails():Array<number>{
        return [2,3,4,5]
    }
}
let d1:Display = new Display();
console.log(d1.getDetails());

let stdTypes:
    { stdName: string, 
        fees: number, 
        course: string, 
        isActive: boolean 
    } = {stdName:"uday",fees:200,course:"typescript",isActive:true}
interface Whatsapp{
}
class WhatsappReleaseVersion implements Whatsapp{
    send_message():void{
        console.log("Sending...")
    }
    voiceCall():string{
        return "Voice call ringing"
    }
}
let v1:WhatsappReleaseVersion= new WhatsappReleaseVersion();
v1.send_message();
console.log(v1.voiceCall());

type empDetails={
    empName:string,
    role:string,
    skills:string[],
    address:{city:string,zipcode:number,},
    salary:number
}
let emp1 : empDetails;

interface PersonalDetails{
    name:string,
    email:string

}
interface OfficialDetails{
    companyName:string,
    address:string
}
let empDetails:PersonalDetails&OfficialDetails
empDetails={
    name : "uday",
    companyName:"HCL TECH",
    email:"udaysai@gmail.com",
    address:"vijayawada"
}

      