import {test,expect} from "@playwright/test";
test("set Bearer Token in Headers API Test", async({request})=>{
    const requestHeaders={
        "Accept":"application/json",
        "Authorization":"ryJhbGciOiJIUzI1NiIsInR5cCI6IkpxvcJ9"//Dummy Bearer Token
    };
    const response=await request.get("https://jsonplaceholder.typicode.com/users/1",{
        headers:requestHeaders
    });
    //fetch configured request headers
    console.log("Request Headers:",requestHeaders);

    //fetch individual request headers
    console.log("Bearer Token:",requestHeaders["Authorization"]);

    //fetch response headers
    console.log("Response Headers:",response.headers());
    expect(response.status()).toBe(200);
})


