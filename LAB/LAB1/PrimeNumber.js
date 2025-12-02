function isPrime(n){
    // let n = prompt("enter a number : ",n);
    if(n==0){
        return 0;
    }
    for(let i=2; i<n; i++){
        if(n%i==0){
            return false;
        }
        return true;
    }

}

isPrime(11) ? console.log("true") : console.log("false");