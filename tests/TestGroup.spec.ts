import {test} from '@playwright/test';

test.describe('Login Module',()=>{
        test('Valid Login',async({page})=>{
   console.log("Valid Login test")
})

test('Invalid Module',async({page})=>{
        console.log("Invalid Login test")
})

//Skipping test

test.skip('Skipping Test',async({page})=>{
        console.log("Skipping test cases");
})
//fail()-mark this test as expected fail
test('expected failure',async({page})=>{
        test.fail();
        console.log("Test Failed");
})

//slow()-Increase the test timeout by executing slow
test('Slow example',async({page})=>{
        test.slow();
        await page.goto('https://example.com');
        console.log("Test slow");

})
})