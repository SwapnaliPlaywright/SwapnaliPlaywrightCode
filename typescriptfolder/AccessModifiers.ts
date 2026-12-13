class EmployeeClass
{
    name="shammi";
    public role="QA";
    private city="Pune";
    protected exp="10";

    amethod()
    {
        console.log(this.name);
        console.log(this.role);
        console.log(this.city);
        console.log(this.exp);

    }

    private bmethod()
    {
        console.log(this.name);
        console.log(this.city);
        console.log(this.role);
    }

}
let emp1=new EmployeeClass();
emp1.amethod();
//emp1.bmethod();//error-bmethod' is private and only accessible within class 'EmployeeClass'.