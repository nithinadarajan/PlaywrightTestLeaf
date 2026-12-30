
import {Page} from "@playwright/test";

import { loginLocators } from "../Locators/loginLocators";

import loginData from "../testData/loginData.json";

export class LoginPage {

    readonly page : Page;
    readonly locators : loginLocators;

    constructor(page: Page){
        this.page = page;

        this.locators = new loginLocators(page);
    }
async login(){

    await this.page.goto(loginData.baseURL,{ waitUntil: "domcontentloaded"});

    await this.locators.username.fill(loginData.username);

    await this.locators.password.fill(loginData.password);

    await this.locators.loginButton.click();
}
}
