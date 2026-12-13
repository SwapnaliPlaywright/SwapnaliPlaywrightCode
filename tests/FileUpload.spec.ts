import {test, expect} from "@playwright/test";

test("open Application",async ({page})=>{
    await page.goto('/');
    await page.waitForTimeout(5000);

    //Single file upload
    await page.locator("//input[@id='singleFileInput']").setInputFiles('C:/Users/Gorakh/Desktop/PlaywrightQuestion.docx');
    await page.waitForTimeout(10000);

    //Multiple file upload
    await page.locator("//input[@id='multipleFilesInput']").setInputFiles(['C:/Users/Gorakh/Desktop/PlaywrightQuestion.docx','D:/Coduent KT Session/300DPI-Documents/300DPI-Documents/TestingPurpose.docx']);
    await page.waitForTimeout(10000);

});