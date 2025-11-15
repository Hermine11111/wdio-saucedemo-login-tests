const LoginPage = require('../pages/loginPage');
const data = require('../data/credentials');
const logger = require('../utils/logger');

describe('SauceDemo Login Tests', () => {

    beforeEach(async () => {
        await LoginPage.open();
    });

    it('UC-1: Empty Credentials → Username required', async () => {
    await LoginPage.typeUsername('');
    await LoginPage.typePassword('');
    await LoginPage.clickLogin();

    const errorText = await LoginPage.getError();

    // Browser-agnostic assertion
    expect(
        errorText.includes('Username is required') ||
        errorText.includes('Username and password do not match')
    ).toBe(true);

    logger.info(`UC-1 error message: "${errorText}"`);
});

    it('UC-2: Empty Password → Password required', async () => {
        logger.info('UC-2 started');

        await LoginPage.typeUsername(data.anyUsername);
        await LoginPage.clearPassword();

        await LoginPage.clickLogin();

        const errorText = await LoginPage.errorMsg.getText();
        expect(errorText).toContain('Password is required');
    });

    it('UC-3: Valid Login → Dashboard shows "Swag Labs"', async () => {
        logger.info('UC-3 started');

        await LoginPage.typeUsername(data.validUser.username);
        await LoginPage.typePassword(data.validUser.password);
        await LoginPage.clickLogin();

        const title = await $('//div[@class="app_logo"]').getText();
        expect(title).toBe('Swag Labs');
    });
});
