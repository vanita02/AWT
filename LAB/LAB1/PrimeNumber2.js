let n1 = 2
let n2 = 10

for(let i=n1; i<=n2; i++){
    let isPrime = true;
    for(let j=2; j<i; j++){
        if(i%j==0){
            isPrime = false;
            break;
        } 
    }
    if(isPrime){
        console.log(i);
    }
}



