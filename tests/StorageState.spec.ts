import {test,expect} from "@playwright/test";

test("Open Application", async({page})=>{
//open application URL
    await page.goto("https://the-internet.herokuapp.com/login");
    await page.waitForTimeout(5000);

    await page.locator('#username').fill('tomsmith');
    await page.waitForTimeout(5000);
    await page.locator('#password').fill('SuperSecretPassword!');
    await page.waitForTimeout(5000);

    await page.locator("//button[@type='submit']").click();
    await page.waitForTimeout(5000);
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
    console.log('Authetication Verified');
    await page.waitForTimeout(5000);

    //save browser storage state
    await page.context().storageState({
        path:'auth.json'
    });
    console.log("Storage state saved successfully");
});