class staticexample
{
 name="Shammi";
 static role="QA";


static add()
{
    let a=5;
    let b=5
    let c=a+b;
    console.log(c);

}
}


let s1=new staticexample();
console.log(s1.name);
console.log(staticexample.role);
staticexample.add();

