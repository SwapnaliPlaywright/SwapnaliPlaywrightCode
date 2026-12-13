//create a set
let input=new Set<any>();
input.add("shami");
input.add("radha");
input.add(35);
input.add("shami");//duplicates are not allowed
console.log(input);




//another wy to write set
let browser=new Set<any>(["chrome","Firefox","Edge","safari","Opera"]);
console.log(browser);

//Set has function-always return boolean value
console.log(browser.has("safari"));//true
console.log(browser.has("MicrosoftEdge"));//false

//delete funtion always delete particular Value
browser.delete("chrome");
console.log(browser);
//console.log(browser.delete("chrome"));

//size property return number of element
console.log(browser.size);

//loop using set
let browser2=new Set<any>(["chrome","Firefox","Edge","safari","Opera"]);
for(let browsers of browser2)
{
console.log(browsers);
}

//clear()-method removes everythong


browser2.clear();
console.log(browser2);
console.log(browser2.size);