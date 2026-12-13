import {test, expect} from '@playwright/test';

test("GET API Test", async({request})=>{
    const response=await request.get("https://jsonplaceholder.typicode.com/users/1");
    const responseBody=await response.json();
    console.log(responseBody);
    console.log(response.status());
    expect(response.status()).toBe(200);
})