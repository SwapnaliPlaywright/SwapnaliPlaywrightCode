import {test,expect} from '@playwright/test';

test("Request response Test",async({request})=>{
    const response=await request.get('https://jsonplaceholder.typicode.com/users/1');
    const responseBody=await response.json();
    console.log(responseBody);
    console.log("status Code:",response.status());
    console.log("status Text:",response.statusText());
    console.log("Response URL:",response.url());

    console.log("Headers:",response.headers());
    console.log("success:",response.ok);
 
});