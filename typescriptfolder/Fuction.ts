


// 1. No parameter with void return type
function amethod(): void {
    console.log("hello amethod");
}

amethod();


// 2. String parameter with void return type
function bmethod(name: string): void {
    console.log("Hello " + name);
}

bmethod("shammi");


// 3. Any parameter with void return type
function cmethod(param: any): void {
    console.log("Hello " + param);
}

cmethod("USA");


console.log("=================================");


// 4. Number parameter with string return type
console.log("+++++++++++++++++++++");

function dmethod(roll: number): string {
    console.log(roll);
    return "Shammi";
}

dmethod(10);


// 5. Calling function and storing return value in variable
let a = amethod();
let b = bmethod("Chicken");
let d = dmethod(5);

console.log(a); // undefined
console.log(b); // undefined
console.log(d); // Shammi


// 6. Function expression stored in variable
let add = function (a: number, b: number): number {
    return a + b;
};

console.log(add(3, 4));


// 7. Named function expression
let subtract = function sub(c: number, d: number): number {
    return c - d;
};

console.log(subtract(10, 7));


// 8. Arrow function
let multiply = (f: number, g: number): number => {
    return f * g;
};

console.log(multiply(2, 3));


// 9. Shorter arrow function
let shortersyntax = (w: number, v: number): number => w * v;

console.log(shortersyntax(3, 4));


// 10. Single parameter arrow function
let single = (s: number): number => s * s;

console.log(single(5));


// 11. No parameter arrow function
let noparm = (): string => new Date().toISOString();

console.log(noparm());


// 12. Array filter method
const numbers: number[] = [1, 2, 3, 4, 5];

const evenNumbers = numbers.filter(n => n % 2 === 0);

console.log(evenNumbers);


// 13. Array map method
const double = numbers.map(n => n * 2);

console.log(double);
