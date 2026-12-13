let firstname:String="shammi";

let city:string="Mumbai";
console.log(firstname)
console.log(city)

//string Indexing
console.log(firstname[0]);//s
console.log(firstname[1]);//h
console.log(firstname[2]);//a

//string length method
console.log(firstname.length);

//different string method

let message:string="Hellow Typescript"
console.log(message.toUpperCase());
console.log(message.toLowerCase());
console.log(message.includes("hellow"));//false
console.log(message.startsWith("Hellow"));//true
console.log(message.endsWith("Typescript"));//true
console.log(message.substring(0,4));
console.log(message.replace("Hellow","Hi"));
console.log(message.indexOf("Typescript"));
console.log(message.charAt(1));


//trim function-It removes spaces form beginning and end of string-not middle spaces
let username:string="shammi   j";
console.log(username);
console.log(username.trim());
console.log(username.trimStart());//removes spaces only from start of the string
console.log(username.trimEnd());

//split function
let technologies:string="Java,playwright,selenium,php";
//console.log(technologies.split(","));
let result=technologies.split(",");//split converts string to array
console.log(result);

//string concatenation
let fullname=firstname+" "+ city;
console.log(fullname);

//modern appoach
let a: string="swapali";
let b: number=23;
console.log(`my name is ${a} my age is ${b}`);//` is called bakticks