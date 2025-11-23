let nums = [10, 3, 7, 20, 13, 2];

let squares= nums.map(num=>num*num);
console.log("1.Map:(Squares) ",squares);

function isPrime(num){
    if(num<=1){
        return false;
    }
    for(let i=2;i<=Math.sqrt(num);i++){
        if(num%i===0){
            return false;
        }
    }
    return true;
} 

let primes=nums.filter(isPrime);
console.log("2.Filter:(Primes) ",primes);

let sum=nums.reduce((prev,curr)=>prev+curr,0);
console.log("3.Reduce:(Sum)",sum)

let desc=[...nums].sort((a,b)=>b-a)
console.log("4.Sort(desc): ",desc)
