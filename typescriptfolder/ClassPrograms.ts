class employee{

    name="shammi";//It is class property
    role="QA";

    amethod()
    {
        console.log(this.name);//it can be used for current object prpperty
        console.log(this.role)
        let city="Bangalore";//local variable
        console.log(city);
    }
}
let emp1=new employee()
emp1.amethod();