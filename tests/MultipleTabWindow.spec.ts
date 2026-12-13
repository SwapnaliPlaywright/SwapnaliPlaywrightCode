import {test,expect} from "@playwright/test";

test("Open Application", async({page})=>{
//open application URL
    await page.goto("https://the-internet.herokuapp.com/windows");
    await page.waitForTimeout(5000);

    const newPagePromise=page.waitForEvent('popup');
    await page.locator("//a[@href='/windows/new']").click();
    await page.waitForTimeout(8000);
    const newPage=await newPagePromise;
    console.log("Parent page:",await page.title());
    console.log('child page:',await newPage.title());
    await page.waitForTimeout(5000);
    await newPage.close();
    await page.waitForTimeout(5000);

});
