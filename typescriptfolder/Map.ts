
//
let browsers=new Map<any,any>();
browsers.set("browser1","chrome")
browsers.set("browser2","Edge");
browsers.set("browser3","safari");
browsers.set("Browser4","Internet Explorer");
console.log(browsers);

let employee=new Map<any,any>();
employee.set("name","Aarya");
employee.set("role","QA");
employee.set("EXP","10");
console.log(employee);

//get method return value of key
console.log(browsers.get("browser1"));

console.log(employee.get("role"))

//has() method check wheather key exist or not
console.log(browsers.has("browser1"));
console.log(employee.has("name"));

//size-property return number of entries

console.log(browsers.size);

//update existing value
employee.set("role","Automation Tester");
console.log(employee.get("role"));

//delete()-method remove particular entry

employee.delete("name");
console.log("employee");


//another way to create map
let food=new Map<string,string>([
    ["food1","Chiken"],
    ["food2","Mutton"],
    ["food3","Biryani"],
])

console.log(food);

//loop through map using key and value
for(let[key,value] of food){
    console.log("using key and value:"+key,value);
}

//loop through map using only key

for(let key of food.keys())
{
    console.log("using only key:"+key);

}

//loop through map using only values

for(let value of food.values()){
    console.log("Using only values:"+value);
}
//foreach() loop with map
browsers.forEach((value,key)=>{
    console.log("Key:"+key);
    console.log("Value:"+value);

});

//clear-

browsers.clear();
console.log(browsers);
console.log(browsers.size);
