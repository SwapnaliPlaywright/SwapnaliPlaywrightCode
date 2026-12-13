import{test,expect} from '@playwright/test';

test("GET Respose Headers API Test",async({request})=>{
    const response=await request.get("https://jsonplaceholder.typicode.com/users/1");
    const headers=response.headers();
    console.log(headers)//print all headers
    console.log(headers["content-type"]);//application/json;charset-utf-8 print only content type
    expect(headers["content-type"]).toBe("application/json; charset=utf-8"); //toBE() used for exact validation
    expect(headers["content-type"]).toContain("application/json");
})