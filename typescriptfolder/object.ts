//basic object type annotation -using variable property
let a:{empname: string;age: number}=
{
    empname:"swapnali",
    age:31

}
console.log(a.empname);
console.log(a.age);

a.empname="shammi";//reassigning value
a.age=32;
console.log(a.empname);
console.log(a.age);

//variable optional property

let b:{name:string; middlename?:string}=
{
name:"xyx",
middlename:"cvs"
}
console.log(b.name);
console.log(b.middlename);