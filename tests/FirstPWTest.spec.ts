import {test, expect} from "@playwright/test";

test("open myntra",async ({page})=>{
    await page.goto('/');

    // Validating Page URL

    let ActualURL=page.url();
    let ExpectedURL="https://testautomationpractice.blogspot.com/";

    console.log("Actual URL:"+ActualURL);
    console.log("Expected URL:"+ExpectedURL);

    //verifycccURL
    await expect(ActualURL).toBe(ExpectedURL);
    console.log("URL Verified sucessfully")

    //Enter data in input text field by identifying web element
    await page.locator('#name').fill('Shammi');
    await page.waitForTimeout(5000);

    //Advance locator:Locator chaining
    await page.locator('.form-group').getByPlaceholder('Enter Email').fill('abc@gmail.com');
    await page.waitForTimeout(5000);

    //click the webElement
    await page.locator("//button[@name='start']").click();
    await page.waitForTimeout(5000);

    await page.getByRole('button',{name:'stop'}).click();
    await page.waitForTimeout(5000);

    await page.getByText('Simple Alert').click();
    await page.waitForTimeout(5000);

});
