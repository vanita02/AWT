function greeting(some){
    console.log("good morning!!!!!!!!!!!!!!");
}

function grt(msg,callBack){
    console.log(msg);
    callBack(msg);
}

grt("hello everyone",greeting);