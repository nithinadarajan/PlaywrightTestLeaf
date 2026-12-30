//Import the expect and test functions from the Playwright Test package - Output done


import { expect, test } from '@playwright/test';

//Create an asunchronous test case to learn and practice Playwright assertions
test ("Test to verify assertion", async({page})=> {

    //Navigate to the LEafTaps application URL
    await page.goto("https://leaftaps.com/opentaps/control/main");

    
    await expect(page).toHaveURL(/opentaps/);

    //username  field assertion
    const usernameField = page.getByRole("textbox",{name:"Username"});
    await expect(usernameField).toBeVisible();

    const usernameLabel = page.locator("//label[text()='Username']");
    await expect(usernameLabel).toHaveText("Username");

    await usernameField.fill("Demosalesmanager");
    await expect (usernameField).toHaveValue("Demosalesmanager");

    //password field assertion
    const passwordField = page.locator("#password");    
    await expect(passwordField).toBeVisible();
    await expect(passwordField).toBeEditable();

    const passwordLabel = page.locator("//label[text()='Password']");
    await expect(passwordLabel).toHaveText("Password");

    await passwordField.fill("crmsfa");
    await expect (passwordField).toHaveValue("crmsfa");

    //login button field assertion
    const loginButton = page.getByRole("button", {name: "Login"});
    await expect(loginButton).toBeVisible();
    await loginButton.click();

    await page.getByText("CRM/SFA").click();

})