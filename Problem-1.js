
// Write a function that takes a string as input and returns the string reversed.
function reverseString(str){
  let reverse=str.split('').reverse().join('');
return reverse;

}
console.log(reverseString("hello"));