import {test,expect} from "@playwright/test";

test("Open Application", async({page})=>{
//open application URL
    await page.goto("https://the-internet.herokuapp.com/frames");
    await page.waitForTimeout(5000);

    //click iframe link
    await page.locator("//a[@href='/iframe']").click();
    await page.waitForTimeout(8000);

    //handle iframe
    const frameBox=page.frameLocator('#mce_0_ifr');//Switching to the frame
    await frameBox.locator('#tinymce').fill('welcome to playwright');
    await page.waitForTimeout(5000);
    console.log("Test completed successfully");

});