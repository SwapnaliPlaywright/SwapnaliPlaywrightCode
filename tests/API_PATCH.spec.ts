import {test,expect} from '@playwright/test';

test("PATCH API Test",async({request})=>{
    const response=await request.patch('https://jsonplaceholder.typicode.com/users/1',{
        data:{
            "mobile":"0987654321"
        }
    });
    const responseBody=await response.json();
    console.log(responseBody);
    console.log(response.status());
    expect(response.status()).toBe(200);
    expect(responseBody.mobile).toBe("0987654321");
})