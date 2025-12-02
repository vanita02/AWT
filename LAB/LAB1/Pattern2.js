for(let i=5; i>=1; i--){
    let row = "";
    for(let j=1; j<=5-i; j++){
        row += " ";
    } for(let k=1; k<=i; k++){
        if(i%2==0){
            row += '@ ';
        }else{
            row += '* ';
        }
    }
    console.log(row);
}