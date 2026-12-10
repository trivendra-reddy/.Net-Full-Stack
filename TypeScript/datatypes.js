"use strict";
let myname = "uday sai kumar";
console.log(myname);
let age = true;
console.log(age);
console.log(typeof age);
// object datatype
let obj = {
    name: "uday",
    role: "developer"
};
console.log(obj);
;
// object
let ProductDetails = {
    product_name: "laptop",
    price: 10,
    brand: "lenovo",
    ratings: 5,
    description: ""
};
console.log(ProductDetails);
// boolean
let isActive = true;
console.log(isActive);
// arrays
let arr = [2, 3, 4, 5];
console.log(arr);
const arr1 = [10, "uday", null];
console.log(arr1);
// null
let a = null;
let b = undefined;
console.log(a, b);
console.log(typeof a);
console.log(typeof b);
class Display {
    getDetails() {
        return [2, 3, 4, 5];
    }
}
let d1 = new Display();
console.log(d1.getDetails());
let stdTypes = { stdName: "uday", fees: 200, course: "typescript", isActive: true };
class WhatsappReleaseVersion {
    send_message() {
        console.log("Sending...");
    }
    voiceCall() {
        return "Voice call ringing";
    }
}
let v1 = new WhatsappReleaseVersion();
v1.send_message();
console.log(v1.voiceCall());
let emp1;
