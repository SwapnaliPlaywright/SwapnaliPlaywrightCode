import {test,expect} from '@playwright/test';
//Path Parameter
test("Path Parameter API Test", async({request})=>{
    const userID=1;

    //1st way -Path Parameter Passing
    const response=await request.get("https://jsonplaceholder.typicode.com/users/"+userID);
    const responseBody=await response.json();
    console.log(responseBody);
    expect(response.status()).toBe(200);
    console.log("=============================================");

    //2nd way-path Parameter Passing

    const response2=await request.get(`https://jsonplaceholder.typicode.com/users/${userID}`);
    const responseBody2=await response2.json();
    console.log(responseBody2);
    expect(response2.status()).toBe(200);
})

//Note:Query Parameter can not show as Dummy API request URL does not support it
//query Parameter syntax will be as below
test("Query Parameter API Test",async({request})=>{
    const response=await request.get("https://jsonplaceholder.typicode.com/users/1",{
        params:{
            userName:"shammi",
            userRole:"Test Lead"
        }

    });
    const responseBody=await response.json();
    console.log(responseBody);
    console.log(response.status());
    expect (response.status()).toBe(200);
})