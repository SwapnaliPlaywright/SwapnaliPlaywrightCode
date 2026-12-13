class MethodOverload1{
    a():void;
    a(testdata:number):void;

    a(testdata?:number){
        console.log("a method")
    }
}

let obj=new MethodOverload1();
obj.a();
obj.a(500);


class MethodOverride1
{
    open()
    {
        console.log("Opening browser")
    }
}

class chrome extends MethodOverride1{
    open()
    {
        console.log("opening chrome")
    }
}

let abc=new chrome()
abc.open();