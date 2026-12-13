import data from "./TestJSON.json" with {type: "json"};

console.log(data);
console.log(data.Username);
console.log(data.User.Username);
console.log(data.User.Password);
console.log(data.broswer);
console.log(data.broswer[2]);

//using for loop
for(let testbrowser of data.broswer)
{

}
