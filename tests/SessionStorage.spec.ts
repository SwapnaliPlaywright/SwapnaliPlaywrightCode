import {test,expect} from "@playwright/test";

test("Open Application", async({page})=>{
//open application URL
    await page.goto("https://the-internet.herokuapp.com/login");
    await page.waitForTimeout(5000);

    await page.evaluate(()=>{
        sessionStorage.setItem('username','shammi');//setItem()-store data

    })

    const fetchusername=await page.evaluate(()=>{
        return sessionStorage.getItem('username');//getItem()-retrives data
    })
    console.log(fetchusername);
});