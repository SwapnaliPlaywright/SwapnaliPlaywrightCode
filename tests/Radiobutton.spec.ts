import {test, expect} from "@playwright/test";

test("open Application",async ({page})=>{
    await page.goto('/');
    await page.waitForTimeout(5000);

    //Radio button handling 1st way

    await page.locator("//input[@name='gender']").nth(0).click();//male
    await page.waitForTimeout(5000);

    //Radio button handling-2nd way
    const Radiobuttonlist=page.locator("//input[@name='gender']");
    await page.waitForTimeout(5000);
    const Radiobuttoncount=await Radiobuttonlist.count();
    console.log("Radio button count:"+Radiobuttoncount);
    await page.waitForTimeout(5000);

    //click female radio butto

    await Radiobuttonlist.nth(1).check()//female
    await page.waitForTimeout(5000);

    //Radio button handling using for loop
    const Radiobuttonlist1=page.locator("//input[@name='gender']");
    await page.waitForTimeout(5000);
    const count=await Radiobuttonlist1.count();

    for(let i=0; i<count;i++)
    {
        await Radiobuttonlist1.nth(i).click();
        await page.waitForTimeout(5000);
    }
});
