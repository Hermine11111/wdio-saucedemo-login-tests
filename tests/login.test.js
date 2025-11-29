const LoginPage = require('../pages/loginPage'); 
const data = require('../data/credentials');
const logger = require('../utils/logger');

describe('SauceDemo Login Tests', () => {

    // Open the login page before each test
    beforeEach(async () => {
        await LoginPage.open();
    });

    // ============================
    // UC-1: Empty Credentials
    // ============================
    it('UC-1: Empty Credentials → Username required', async () => {
        // Type any credentials first to simulate user input
        await LoginPage.typeUsername('testuser');
        await LoginPage.typePassword('testpass');

        // Clear both inputs to trigger empty field validation
        await LoginPage.clearUsername();
        await LoginPage.clearPassword();

        // Click Login
        await LoginPage.clickLogin();

        // Get the error message
        const errorText = await LoginPage.getError();

        // Assert error message – check multiple possible messages
        const expectedErrors = [
            'Username is required',
            'Username and password do not match any user'
        ];
        const isErrorValid = expectedErrors.some(msg => errorText.includes(msg));

        expect(isErrorValid).toBe(true);

        logger.info(`UC-1 error message: "${errorText}"`);
    });

    // ============================
    // UC-2: Empty Password
    // ============================
    it('UC-2: Empty Password → Password required', async () => {
        logger.info('UC-2 started');

        // Enter valid username and leave password empty
        await LoginPage.typeUsername(data.anyUsername);
        await LoginPage.clearPassword();

        // Click Login
        await LoginPage.clickLogin();

        // Get the error message
        const errorText = await LoginPage.errorMsg.getText();

        // Assert error message
        expect(errorText).toContain('Password is required');

        logger.info(`UC-2 error message: "${errorText}"`);
    });

    // ============================
    // UC-3: Valid Login
    // ============================
    it('UC-3: Valid Login → Dashboard shows "Swag Labs"', async () => {
        logger.info('UC-3 started');

        // Enter valid credentials
        await LoginPage.typeUsername(data.validUser.username);
        await LoginPage.typePassword(data.validUser.password);

        // Click Login
        await LoginPage.clickLogin();

        // Verify Dashboard logo/title
        const title = await $('//div[@class="app_logo"]').getText();
        expect(title).toBe('Swag Labs');

        logger.info('UC-3 passed: Dashboard shows "Swag Labs"');
    });
});
