//1.first way No parameter with void return type

function amethod()
{
console.log("hello amethod")
}
amethod()  //callingmethod

//2.second way string paramater with void return type
function bmethod(name:string)
{
console.log("Hellow "+name);
}
bmethod("shammi");//callig method

//3.Third way any parameter with void return type

function cmethod(param:any)
{
    console.log("Hellow "+param)
}
cmethod("USA");


console.log("=================================");

//4.Fourth way string parameter with string return type
console.log("+++++++++++++++++++++");
function dmethod(roll:number):string
{
    console.log(roll);
    return "Shammi";
}
dmethod(10);

//5.Calling function with reference variable
let a= amethod();
let b=bmethod("Chicken");
let d=dmethod(5);

console.log(a);// undefined because no return type for amethos
console.log(b);//undefined because no return tupe for bmethod
console.log(d);//Output as "shammi" because return type is strig

//5.Function expression stored in variable
let add= function(a:number,b:number):number
{
return a+b;
}
console.log(add(3,4));

//6.second way named fuction expression

let substract=function sub(c:number,d:number):number
{
    return c-d;
}
console.log (substract(10,7));

//Arrow fuction syntax :(Param)=>expression

let multiply=(f:number,g:number):number=>
{
return f*g;
}
console.log(multiply(2,3));

//shorter syntax
let shortersyntax=(w:number,v:number):number=>w*v;
console.log(shortersyntax(3,4));

//single parameter
let single=(s:number):number=>s*s;
console.log(single(5));



//no parameter
let noparm=():string=>new Date().toISOString();
console.log(noparm);
//
//with array method
const number:number[]=[1,2,3,4,5];
const events=number.filter(n=>n%2===0);
console.log(events);
const double=number.map(n=>n*2);
console.log(double);
