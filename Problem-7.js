// Write a function that returns all even numbers from a given array.

function findEvenNumbers(array){
    let even=[];
    for(const number of array){
        if(number % 2 ===0){
            even.push(number)
        }
    }
    return even;
}
console.log(findEvenNumbers([1,2,3,4,5,6,7,8,9,10]));