import { Page, Locator } from "@playwright/test";

export class loginLocators {

    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {

        this.username = page.locator("//input[@id='username']");

        this.password = page.locator("//input[@id='password']");

        this.loginButton = page.locator("//input[contains (@class,'decorativeSubmit')]");

    }
}

