import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';


//define custom fixtures for Playwright tests
//here we are extending the base test with a custom fixture 'loginPage' which provides an instance of LoginPage class
type MyFixtures = {
    loginPage: LoginPage;
};

//extend the base test with custom fixtures defined in MyFixtures type
//this allows us to use 'loginPage' fixture in our tests without manually creating an instance of LoginPage for each test
//the 'use' function is provided by Playwright to pass the fixture instance to the test context
//this ensures that the fixture is properly initialized and available for the test to use
//we can now access 'loginPage' in any test by simply including it as a parameter in the test function

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {

        //initialize the loginpage object
        const loginPage = new LoginPage(page);

        //make the object available to the test using the 'use' function
        await use(loginPage);
    },
});


//export expect for assertions
export { expect };

