class employeeconstructor{
name:string;
role:string;
exp:number;

constructor(a:string,b:string,c:number)
{
    this.name=a;
    this.role=b;
    this.exp=c;

}
}
let emp1=new employeeconstructor("Shammi","QA Autoamtion",10);
let emp2=new employeeconstructor("amit","Lead",15);

console.log(emp1);
console.log(emp1.name);
console.log(emp2.name);