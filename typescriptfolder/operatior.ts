let a=15;
let b=7;
//1.Arthmetic operator
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);

//2.Unary operator
let c=0;
console.log(c++);//0,1
console.log(c);//1

console.log(++c);//2,2
//console.log(--c);//1,1
console.log(c--);//2,1
console.log(c);//1

console.log(c++ + c--);//1,2+2,1=3
//console.log(c);//Plus with first value of both conditions(1+2)=3

//3.Assignment operator
let x=10;
console.log(x+=5);//15
console.log(x-=5);//10
console.log(x*=5);//50
console.log(x/=5);//10


//4.comparison operator
let g=3;


let j=6;
console.log(g==j);//false
console.log(g!=j);//True
console.log(g<j);//True
console.log(g>j);//False
console.log(g<=j);//True
console.log(g>=j);//Fasle

//5.Logical operator
console.log(3<5 && 6>5);//True
console.log(3<5||6>8);//True