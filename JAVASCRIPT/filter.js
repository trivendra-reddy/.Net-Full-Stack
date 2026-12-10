let numbers = [1,2,3,4,5];
let even = numbers.filter(isEven);
let odd = numbers.filter(isOdd);
console.log(odd)
console.log(even);
function isEven(element){
    return element%2==0;
}
function isOdd(element){
    return element%2!=0;
}


let ages = [16,20,25,18,17,22]
adults = ages.filter(isAdult);
console.log(adults);
function isAdult(element){
    return element>=18;
}