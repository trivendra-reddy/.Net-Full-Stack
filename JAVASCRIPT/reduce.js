let numbers = [10,20,30,40,50,0]
let sum = numbers.reduce(total);
console.log(sum);
function total(prevoius,next){
    return    prevoius+next;
}
let max = numbers.reduce(Max);
console.log(max);
function Max(temp,element){
    return Math.max(temp,element);
}
