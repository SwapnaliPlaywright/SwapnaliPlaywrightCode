import {test} from '@playwright/test';

test.beforeAll(async()=>{
    console.log("Before All");

})

test.beforeEach(async()=>{
    console.log("Before Each");
})

test('Test One',async({page})=>{
    console.log("test one executed");
})
test('Test Two',async({page})=>
{
    console.log("test two executed");
})

test.afterAll(async()=>{
    console.log("After all")
})

test.afterEach(async()=>{
    console.log("After each")
})