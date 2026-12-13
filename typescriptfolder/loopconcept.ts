
//it is used when iteration fixed

for(let i=0; i<5; i++)
{
    console.log(i);
}

console.log("=========================================")
//Reverse loop
for(let i=5; i>=0; i--)
{
    console.log(i);
}

//loop through array with idex

let name:string[]=["Shammi","Mummy","Apple"]
for(let i=0; i<name.length;i++)
{
    console.log(name[i]);
}

//while loop-It is used when condition is checked before each iteration

let count=0;
while(count<5)
{
    console.log(count);
    count++;
}
console.log("__________________________________________")

//do while-it will execute at least onces then condition checked
let d=2;
do{
    //this block always run at least onces
    console.log(d);
    d++

}while(d<3)