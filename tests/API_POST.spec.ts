import {test,expect} from "@playwright/test";

test("POST API Test", async({request})=>
{
    const response=await request.post("https://jsonplaceholder.typicode.com/users",{
        data:{
            "firstname":"shammi",
            "lastName":"jha",
            "email":"shammi@example.com",
            "mobile":"8234567890"
        }
    }
);
const responseBody=await response.json();
console.log(responseBody);
console.log(response.status());
expect(response.status()).toBe(201);
})