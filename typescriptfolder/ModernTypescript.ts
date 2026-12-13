

//destructuring-VeryImportant
//Object destructuring

let employee={

    name:"shammi",
    role:"QA Tester",
    city:"Pune"

};

console.log(employee.name);
console.log(employee.role);
console.log(employee.city);

let{name,role,city}=employee  //object destructuring
console.log(name);
console.log(role);
console.log(city);

//Array destructuring

let browsers=["chrome","firefox","edge"]
let [browser1,browser2,browser3]=browsers;

console.log(browser1)
console.log(browser2);
console.log(browser3);

//Note:Object destructuring uses property names but Array destructuring works by position

console.log("===========================================");
//spread operator with array
//1st way
let browserB=["chrome","edge"]

let allbrowser=[...browserB,"safari","Opera"]
console.log(allbrowser);

//2ndVway-combining array in spread operator;

let group1=["apple","banana"]
let group2=["Mango","Cherry"]

let allgroup=[...group1,...group2]
console.log(allgroup)

//3rd way with spread object

let user={
    username:"admin",
    password:"admin123"
};

let updateduser={
    ...user,
    browser:"chrome"
}

console.log(updateduser)
console.log("=================================")

//optional chaining(?.)

let employee2={
    name:"swapnali",
    address:
    {
        city:"Pune"

    }
};

console.log(employee2.address.city);//pune
console.log(employee2?.address?.city);//pune

console.log("=================================")

//nullish coalesing

let browsername:string|undefined;
console.log(browsername);

let selectedbrowser=browsername?? "chrome";//nullish coalesing
console.log(selectedbrowser);