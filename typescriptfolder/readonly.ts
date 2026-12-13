class readonly{
    name="Shammi";
    readonly company="XYZ";
}

let r1=new readonly();
r1.name="Peter;"
console.log(r1.name);
console.log(r1.company);
//r1.company="xcv";//Cannot assign to 'company' because it is a read-only property.ts(2540)