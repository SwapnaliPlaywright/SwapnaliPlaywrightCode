

//create an object with object literal syntax
const Person:
{
    name:string;
    age:number;
    isStudent:Boolean;
}={
    name:"Shammi",
    age:23,
    isStudent:true


}
//Accessing properties
console.log(Person.name);//shammmi,dot notation
console.log(Person["age"]);//23,(bracket notation)

//modifying property
const name="rahul";
const age=35;
const user={name,age}
console.log(user);

//computed property

const key="email";
const employee={
    name:"Anjali",
    [key]:"Anjali@gmail.com"
}
console.log(employee);
//===============================================
//nestet object

const company:{
    name:string;
    address:{
        street:string;
        city:string;
        zipcode:string;
    }
    employee_id:number;
}=
{
    name:"Test Company",
    address:{
        street:"Test addreee",
        city:"Pune",
        zipcode:"234567",
    },
    employee_id:5
}
//access nested properties
console.log(company.name);
console.log(company.address.city);
console.log(company["address"]["city"]);