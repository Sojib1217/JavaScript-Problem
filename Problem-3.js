// Write a function that checks if a string is a palindrome (reads the same forward and backward)
function isSameAfterReversing(str) {
    const strLower = str.toLowerCase();
    const reversedStr = strLower.split('').reverse().join('');
    if(strLower === reversedStr) {
        return true;
    }
    return false;
}
console.log(isSameAfterReversing("madam")); 