import {test,expect} from "@playwright/test";

test("Open application",async({page})=>
{
    await page.goto('/');
    await page.waitForTimeout(50000);

    //Mouse actions: Hover,double click, Drag and drop

    //Mouse Hover
    await page.getByText('Point Me').hover();
    await page.waitForTimeout(5000);

    //Double click
    await page.getByText('Copy Text').dblclick();
    await page.waitForTimeout(5000)

    //drag & Drop
    await page.locator('#draggable').first().dragTo(page.locator('#droppable').first());
    await page.waitForTimeout(5000);
    //Right click

    await page.getByText('Copy Text').click({button:'right'});
    await page.waitForTimeout(5000);
})