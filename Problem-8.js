// Write a function that capitalizes the first letter of each word in a string.
function makeCapital(str){
    const words=str.split(' ');
    const capitalizedWords=[];
    for(const word of words){
        if(word.length>0){

            capitalizedWords.push(word[0].toUpperCase()+word.slice(1));
        }
        else{capitalizedWords.push(word);}
    }
    return capitalizedWords.join(' ');
}
console.log(makeCapital("hello world"));