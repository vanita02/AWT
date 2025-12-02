for(let i=1; i<=5; i++){
    let row = "";
    for(let j=5-i; j>=1; j--){
        row += " ";
    } for(let k=5; k>=5-i+1; k--){
        row += k + " ";
    }
    console.log(row);
}