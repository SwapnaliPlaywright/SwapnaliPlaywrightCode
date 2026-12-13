interface browser{
    open():void;
}

class chrome implements browser{
    open():void{
        console.log("chrome browser is opening")
    }
}

class firefox implements browser{
    open():void{
        console.log("Firefox is opening")
    }
}

let browser=new chrome()
browser.open();
let browser2=new firefox()
browser2.open();
