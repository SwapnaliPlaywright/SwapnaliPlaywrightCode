import {test} from '@playwright/test';

test('Test one @smoke',async({page})=>{
    await page.goto('https://example.com');
    await page.waitForTimeout(5000);

})


test('Test two @regression',async({page})=>
{
    await page.goto('https://example.com');
    await page.waitForTimeout(5000)
})