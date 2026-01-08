// Write a function that calculates the factorial of a number using a loop.
function factorial(n){
    if(n<0){
        return "Invalid input";
    }
    let result=1;
    for(let i=1;i<=n;i++){
        result=result*i;
        
    }
    return result;
   
}
console.log(factorial(3));