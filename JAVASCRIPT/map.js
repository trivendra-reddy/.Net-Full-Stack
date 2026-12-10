let numbers = [10,20,30,40]
let output = numbers.map(squares)
let cubes_outputs = numbers.map(cubes)
console.log(output);
console.log(cubes_outputs);

function squares(element){
    return element**2;
}
function cubes(element){
    return element**3;
}