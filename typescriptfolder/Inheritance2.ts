import {super1} from "./Inheritance1";

class super2 extends super1
{
 b()
 {
    console.log("Hellow b")
 }
}

let s2=new super2();

s2.a();//inherited from super1
s2.b();//belongs to super2
