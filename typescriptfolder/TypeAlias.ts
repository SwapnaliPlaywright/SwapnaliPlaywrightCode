type userName=string;  //string is existing typescript type,type keyword used to create the alias
let user:userName="Shammi";
console.log(user);//shammi

type employee={
    name:string;
    role:string;

}
let emp:employee={
    name:"shammi",
    role:"QA"

};
console.log(emp.name);
console.log(emp.role);