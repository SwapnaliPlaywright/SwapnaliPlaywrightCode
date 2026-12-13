import{test,expect} from '@playwright/test';
test('Browser Permission Example',async({context,page})=>{
    await context.grantPermissions(['geolocation']);
    await context.setGeolocation({
        latitude:18.2345,
        longitude:34.44
    })

    await page.goto('https://example.com');
    console.log('Geolocation Permission Granted')
})