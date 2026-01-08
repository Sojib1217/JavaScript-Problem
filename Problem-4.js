// Write a function that takes an array of numbers and returns the largest number.
function findBiggestNumber(array){
    let bigNumber =array[0];
    for(let num of array){
        if(num>bigNumber){
            bigNumber=num;
        }
    }
    return bigNumber;
}
console.log(findBiggestNumber([3,5,7,2,9]));
