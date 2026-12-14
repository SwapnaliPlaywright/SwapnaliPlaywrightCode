import {test, expect} from '@playwright/test';

test('Browser Event Example',async({page})=>{
    await page.goto('about:blank');
    await page.waitForTimeout(5000);
    const popupPromise=page.waitForEvent('popup');

    await page.evaluate(()=>{
        window.open('https://example.com','_blank');
    });

    await page.waitForTimeout(5000);
    const popup=await popupPromise;

    await expect(popup).toHaveURL('https://example.com');
    console.log("Popup Opened")
    console.log("Test completed successfully");
})