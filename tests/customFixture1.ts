import {test as base} from '@playwright/test';

type myFixture={
    username:string;
};

export const test=base.extend<myFixture>({
    username: async({ },use)=>{
        await use('Shammi');
    }
})


