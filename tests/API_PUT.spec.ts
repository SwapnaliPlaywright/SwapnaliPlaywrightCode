import{test,expect} from '@playwright/test';

test("PUT API TEST",async({request})=>{
        const response=await request.put("https://jsonplaceholder.typicode.com/users/1",
            {
            data:{
                "firstname":"shammi Updated",
                "lastname":"Jha Updated",
                "email":"shammiUpdated@example.com",
                "Mobile":"1234567890"
            }
            }
);



const responseBody=await response.json();
console.log(responseBody);
console.log(response.status());
expect(response.status()).toBe(200);
expect(responseBody.firstname).toBe("shammi Updated");
})