import{test,expect} from '@playwright/test';

test("DELETE API Test",async({request})=>{
        const response=await request.delete('https://jsonplaceholder.typicode.com/users/1');
        const responseBody=await response.json();
        console.log(responseBody);
        console.log(response.status());
        expect(response.status()).toBe(200);

})