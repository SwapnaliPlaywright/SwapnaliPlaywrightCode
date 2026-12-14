import {test,expect} from "@playwright/test";

test("Open Application", async({page})=>{
//open application URL
await page.goto('/');
await page.waitForTimeout(5000);
//Get number of rows

const rows=page.locator("//table[@id='taskTable']/tbody/tr")
console.log(await rows.count());

const cpu=await page.locator("//table[@id='taskTable']/tbody/tr[1]/td[2]").textContent();
console.log(cpu);

//Date picker

await page.locator("//input[@id='start-date']").fill('2026-11-09');//alyways use yyyy-mm-dd format
await page.waitForTimeout(5000);

//Alert hangling-Accept alert
page.once('dialog', async dialog=>{
    console.log(dialog.message());
    await dialog.accept()
    
});
await page.waitForTimeout(5000);
    await page.locator('#confirmBtn').click();
    await page.waitForTimeout(5000);

    //Alert handling-dismiss alert
    page.once('dialog',async dialog=>{
        console.log(dialog.message());
        await dialog.dismiss()

    });
    await page.waitForTimeout(5000);
    await page.locator('#confirmBtn').click();
    await page.waitForTimeout(5000);

    console.log("Test completed successfully");
});