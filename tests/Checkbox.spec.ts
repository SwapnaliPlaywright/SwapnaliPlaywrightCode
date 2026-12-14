import {test, expect} from "@playwright/test";

test("open Application",async ({page})=>{
    await page.goto('/');
    await page.waitForTimeout(5000);

    //Check box handling-1st way

    await page.locator("//input[contains(@id,'day')]").nth(0).click();
    await page.waitForTimeout(5000);

    //checkbox handling -2nd way
    //creating a list of checkbox
   const checkboxlist=page.locator("//input[contains(@id,'day')]");
   await page.waitForTimeout(5000);

   //get total number of checkbox
   const count=await checkboxlist.count();
   console.log("Check box count:"+count)

   //deselecting first check box
   await checkboxlist.nth(0).click();//uncheck check box
   await page.waitForTimeout(5000);

   //click 2nd check box
   await checkboxlist.nth(1).check();//Monday
   await page.waitForTimeout(5000);

   //uncheck monday
   await checkboxlist.nth(1).check();//uncheck monday
   await page.waitForTimeout(5000);

   //checkbox handling by using for loop
   const checkboxlist1=page.locator("//input[contains(@id,'day')]");
   await page.waitForTimeout(5000);
   const checkboxcount=await checkboxlist1.count();

   for(let i=0; i < checkboxcount; i++)
   {
    await checkboxlist1.nth(i).click();
    await page.waitForTimeout(5000);


   }
console.log("Test completed successfully");
});