import {test,expect} from '@playwright/test';
test("Set request Header API Test",async({request})=>{
    const response=await request.get("https://jsonplaceholder.typicode.com/users/1",{
        headers:{
            "Accept":"application/json"
        }
    });
    const responseBody=await response.json();
    console.log(responseBody);
    expect(response.status()).toBe(200);
})