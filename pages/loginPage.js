class LoginPage {
    get username() { return $('//input[@id="user-name"]'); }
    get password() { return $('//input[@id="password"]'); }
    get loginBtn() { return $('//input[@id="login-button"]'); }
    get errorMsg() { return $('//h3[@data-test="error"]'); }

    async open() {
        await browser.url('/');
    }

    async typeUsername(text) {
        await this.username.setValue(text);
    }

    async typePassword(text) {
        await this.password.setValue(text);
    }

    async clearUsername() {
        await this.username.clearValue();
    }

    async clearPassword() {
        await this.password.clearValue();
    }

    async clickLogin() {
        await this.loginBtn.click();
    }
    async getError() {
        return this.errorMsg.getText();
    }
}

module.exports = new LoginPage();
