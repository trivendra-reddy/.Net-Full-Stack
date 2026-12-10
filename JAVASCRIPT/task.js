let OriginalPrices = [450,20,45,30,65];
let updatedPrices = OriginalPrices.map(add);
console.log(updatedPrices);
function add(element){
    return element+150;
}
let filter = updatedPrices.filter(filteredPrices);
console.log(filter);
function filteredPrices(element){
    return element > 50 & element < 450
}
let total = filter.reduce(sum);
console.log(total);
function sum(prv,next){
    return prv+next;
}