
import {test, expect} from "@playwright/test";

import { LoginPage } from "../pages/LoginPage";

import testData from "../testData/loginData.json";

test ("Test to login", async({page}) => {

    const loginpage = new LoginPage(page);

    await loginpage.login();

    await expect(page).toHaveURL(new RegExp(testData.afterLoginURL));

});

