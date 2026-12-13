import {test, expect} from "@playwright/test";

test("open Application",async ({page})=>{
    await page.goto('/');
    await page.waitForTimeout(5000);

    //Drop down handling-By visible text
    await page.locator('#country').selectOption('United Kingdom');
    await page.waitForTimeout(1000);

    //drop down handling-By visible label
    await page.locator('#country').selectOption({label:'Canada'});
    await page.waitForTimeout(1000);

    //drop down handling-By Index
    await page.locator("#country").selectOption({index:6})
    await page.waitForTimeout(1000);


});