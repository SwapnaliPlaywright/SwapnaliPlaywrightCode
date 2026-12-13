class add{

    constructor()
    {
      console.log("This is add class")
    }

}

class sub extends add{
    constructor(){

    
          super();
       console.log("This is sub class")

    }
}

let s2=new sub();