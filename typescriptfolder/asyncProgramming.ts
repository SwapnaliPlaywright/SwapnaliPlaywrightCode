//promise example

let promise=new Promise((resolve)=>{
    setTimeout(()=>{
        resolve("Data Received");
    },2000);
});

console.log(promise)

//asyns 
async function getData()
{
    return "Data Received";

}
console.log(getData());

//awaits-Its waits for promise to settle and gives us result
function getData2():Promise<String>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("Data Recived");
        },2000);
    })
}

async function test()
{
    console.log("Start");
    let result=await getData2();
    console.log(result);
    console.log("End");
}
test();