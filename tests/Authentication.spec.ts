import {test,expect} from "@playwright/test";

test("Open Application", async({page})=>{
//open application URL
    await page.goto("https://the-internet.herokuapp.com/login");
    await page.waitForTimeout(5000);

    await page.locator('#username').fill('tomsmith');
    await page.waitForTimeout(5000);
    await page.locator('#password').fill('SuperSecretPassword!');
    await page.waitForTimeout(5000);

    await page.locator("//button[@type='submit']").click();
    await page.waitForTimeout(5000);
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
    console.log('Authetication Verified');
    await page.waitForTimeout(5000);

    //add cookie
    await page.context().addCookies([
        {
            name:'theme',
            value:'dark',
            url:'https://the-internet.herokuapp.com/secure'
        }
    ])
    //read cookie-cookies()return an array of cookie objects,including cookies already created by application
    const cookies=await page.context().cookies();
    console.log("Reading cookies:",cookies);

    //print only cookie we added
    const themecookie=cookies.find(cookies=>cookies.name==='theme');
    console.log("Cookie name:",themecookie?.name);
    console.log("cookie value:",themecookie?.value);

    //clear cookie
    await page.context().clearCookies();
    console.log("========Cookie cleared====");

    //read cookies-cookies()return an empty array of cookie object , because we cleared cookies
    const cookie2=await page.context().cookies();
    console.log("Reading cookies:",cookie2);

});