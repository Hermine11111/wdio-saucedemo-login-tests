# WDIO SauceDemo Login Tests

This project tests the login page of https://www.saucedemo.com/

## Technologies
- WebdriverIO
- Mocha
- Page Object Model
- Chrome + Firefox
- Logging
- Data Provider
- Parallel testing

## Use Cases
- UC-1: Empty Credentials → "Username is required"
- UC-2: Empty Password → "Password is required"
- UC-3: Valid Login → Dashboard title "Swag Labs"

## Run Tests
Install dependencies:
npm install

Run tests:
npm test
