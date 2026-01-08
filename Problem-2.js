// Write a function that takes a string input and count the number of vowels have is the string.
function countVowels(str) {
    let vowels = 'aeiou';
    let count=0;
    for(let character of str.toLowerCase()){
        if(vowels.includes(character)){
            count++;
        }
    }
    return count;
}
console.log(countVowels("programming"));