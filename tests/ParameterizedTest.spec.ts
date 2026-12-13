import {test,expect} from '@playwright/test';

const users=[
    {username:'admin',password:'Password'},
    {username:'admin1',password:'Password1'},
    {username:'admin2',password:'Password2'},
];

for(const user of users){
    test(`Login Test:-${user.username}`,async()=>
    { 
        console.log('Username:'+user.username)
        console.log('Username:'+user.password)

        expect(user.username.length).toBeGreaterThan(0);


    });

}