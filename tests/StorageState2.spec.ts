import {test,expect} from "@playwright/test";
test("Open Application", async({page})=>{

test.use({
    storageState:'auth.json'
})
//open application URL
    await page.goto("https://the-internet.herokuapp.com/secure");
    await page.waitForTimeout(5000);

 await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
    console.log('Authetication Verified');
    await page.waitForTimeout(5000);

console.log('Storage state Ran successfully and automatially logged into the applicatio');
});