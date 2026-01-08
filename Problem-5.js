// Write a function that removes all duplicate numbers from an array.
function removeDuplicates(array){
    let uniqueArray=[];
    for(const number of array){
        if(!uniqueArray.includes(number)){
            uniqueArray.push(number)
        }
    }
    return uniqueArray;
}
console.log(removeDuplicates([1,2,2,3,4,4,5,6,6,7]));