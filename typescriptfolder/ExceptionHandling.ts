//1.First way try catch block
try{
    throw new Error("Something went wrong")
}catch(error)
{
    console.log("Exception handled-1")
}

//2nd way handling arthmetic exception
function devide(a:number,b:number){
    if(b==0){
        throw new Error("Cannot devide by zero")
}
return a/b;
}
try{
    let result=devide(10,0);
    console.log(result)
}catch(error)
{
    console.log("exception handling-2")
}

//3.try catch finally handling
try{
    throw new Error("Something went wrong-try finally")
}catch(error){
    console.log("Exception handled-3")
}
finally{
    console.log("finally will execute-Exception handled")
}

//4.way try finally block never handled
try{
    throw new Error("Something went wrong -try finally")
}finally{
    console.log("Finally will always execute")
}