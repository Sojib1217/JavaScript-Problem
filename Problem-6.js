// Write a function that returns the sum of all numbers in an array.
function sumOfArray(array){
    let sum=0;
    for(const number of array){
        sum=sum+number;
    }
    return sum
}
console.log(sumOfArray([1,2,3,4,]));