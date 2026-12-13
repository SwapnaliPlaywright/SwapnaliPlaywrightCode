import {chromium} from "playwright";

async function openBrowser() {
    //lauch chromium browser
    const browser=await chromium.launch({
        headless:false
    })

    const context1=await browser.newContext();
    //open a new pagecdhttps://www.myntra.com/men-tshirts
    const page =await context1.newPage()

    await page.goto("https://www.myntra.com/men-tshirts");
    console.log("Application lauched");
    await browser.close();
}
openBrowser();