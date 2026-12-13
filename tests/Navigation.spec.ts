import {test, expect} from "@playwright/test";

test("open myntra",async ({page})=>{
    await page.goto('/');
    await page.waitForTimeout(5000);
    await page.goto('/p/playwrightpractice.html')
    await page.waitForTimeout(5000);

    //refresh the page
    await page.reload();
    await page.waitForTimeout(5000);

    //navigate back in history
    await page.goBack();
    await page.waitForTimeout(5000);

    //get current page title and current URL
    console.log(await page.title());//get current page title
    await page.waitForTimeout(5000);

    console.log(await page.url());
    await page.waitForTimeout(5000);

    //Navigate to forward in history
    await page.goForward();
    await page.waitForTimeout(5000);

    //get current page title and current url
    console.log(await page.title());// Get current page title
    await page.waitForTimeout(5000);
    console.log(await page.url());//Get current Page URL
    await page.waitForTimeout(5000);

    //click Actions
    await page.locator("//button[@name='start']").click();
    await page.waitForTimeout(5000);

    await page.getByRole('button',{name:'stop'}).click();
    await page.waitForTimeout(5000);

    await page.getByText('Simple Alert').click({force:true});
    await page.waitForTimeout(5000);

    //navigate to bakword in history
    await page.goBack();
    await page.waitForTimeout(5000);
    
    //keyboard Actions-Enter data in input text field by idetifyig web element
    await page.locator('#name').fill('Shammi');
    await page.waitForTimeout(5000);
    await page.keyboard.press('Tab');
    await page.waitForTimeout(5000);
    await page.keyboard.type('abc@gmail.com');
    await page.waitForTimeout(5000);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(5000);

})