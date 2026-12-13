let a1=1;
console.log(a1);
let a2=2;
console.log(a2);
let a3=3;
console.log(a3);
let a4=4;
console.log(a4);

//syntax 1:type[]

let x: number[] =[1,2,3,4,5];
let y: string[]=["shammi","a","s","x"];

//Syntax 2:Array<type>
let a:Array<number>=[4,5,6,7];
let b:Array<string>=["z","x","v","b"];
console.log("====================================");

console.log("length of string: "+a.length);//4
console.log(x[0]);
console.log(x[1]);
console.log(x[2]);
console.log(x[3]);
console.log(x[4]);
console.log(x[5]);

console.log(b[0]);
console.log(b[1]);
console.log(b[2]);
console.log(b[3]);
console.log(b[4]);
console.log(b[5]);

//define an array so can store any value
let data:any[]=[1,"Shammi",3,"jha"];
console.log(data[0]);
console.log(data[1]);
console.log(data[2]);
console.log(data[3]);

data[0]=10;//reassigning value
console.log(data[0]);

//Increase or discrease size of array
data.push(6);//add value at end
console.log(data[4]);//6

data.pop();//remove value from end
console.log(data[3]);//jha
data.unshift("ravi");//add value at begins
console.log(data);
data.shift();//remove value from begins
console.log(data);

//include and indexof
let fruits:String[]=["apple","banana","Mango","strawberry"];
console.log(fruits.includes("apple"));
console.log(fruits.indexOf("banana"));


