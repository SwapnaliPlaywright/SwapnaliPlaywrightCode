import {test, expect} from "@playwright/test";

test ("open application", async ({page})=>{
    await page.goto("https://the-internet.herokuapp.com/dynamic_controls");
     await page.waitForTimeout(5000);


     //====================Auto wait=========================
     await page.getByRole('button',{name:'Remove'}).click();

     //======Playwright automatically wait for add button====
     await page.getByRole('button',{name:'Add'}).click();

     //verify check box visible again
     await expect(page.locator('#checkbox')).toBeVisible();
     console.log("Auto wait is completed");


     //======================Explicit wait=============================

     await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
     await page.getByRole('button',{name:'Start'}).click();

     //======Explicit wait for element to become visible========

     await page.locator('#finish').waitFor({
        state:'visible',
        timeout:1000
     });
     await expect(page.locator('#finish')).toHaveText('Hello World!');
     console.log('Hello world is visible');

});