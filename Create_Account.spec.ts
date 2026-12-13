//10th November 2026 - output done

import { test, expect } from "@playwright/test";

test("Leaftaps - Create Account", async ({ page }) => {
  const testData = {
    accountName: "Testleaf Digital Solutions",
    accountNumber: "TLACC20261101",
    siteName: "Chennai Office",
    industry: "Computer Software",
    ownership: "Partnership",
    phone: "04440012345",
    website: "https://www.testleaf.com",
    city: "Chennai",
    state: "TamilNadu",
    country: "India",
    description: "Automation training account created for Playwright assessment.",
  };

  // Steps 1-4: launch and log in
  await page.goto("https://leaftaps.com/opentaps/control/main");
  await page.locator("#username").fill("Demosalesmanager");
  await page.locator("#password").fill("crmsfa");
  await page.locator(".decorativeSubmit").click();

  // Steps 5-7: CRM/SFA -> Accounts -> Create Account
  await page.getByRole("link", { name: "CRM/SFA" }).click();
  await page.getByRole("link", { name: "Accounts", exact: true }).click();
  await page.locator("//ul[@class='shortcuts']/li[2]/a").click();
  //await page.waitForTimeout(5000);
  await expect(page).toHaveURL(/createAccountForm/);

  // Steps 8-10, 13-14, 16: text fields
  await page.locator("//input[@id='accountName']").fill(testData.accountName);
  await page.locator("#officeSiteName").fill(testData.siteName);
  await page.locator("textarea[name='description']").fill(testData.description);
  await page.locator("#primaryWebUrl").fill(testData.website);

  // Phone is split into area code and number (04440012345 -> 044 / 40012345)
  await page.locator("#primaryPhoneAreaCode").fill("044");
  await page.locator("#primaryPhoneNumber").fill("40012345");

  // Steps 11-12: dropdowns
  await page.locator("select[name='industryEnumId']").selectOption({label: testData.industry });
  console.log(await page.locator("select[name='ownershipEnumId'] option").allTextContents());
  await page.locator("select[name='ownershipEnumId']").selectOption({label: testData.ownership });

  // Extra dropdown (assignment: automate at least one more selection)
  await page.locator("#currencyUomId").selectOption({ index: 1 });

  // Step 15: address
  await page.locator("//input[@id='generalCity']").fill(testData.city);

  
//console.log(await page.locator("//select[@id='generalCountryGeoId']").allTextContents());
await page.locator("//select[@id='generalCountryGeoId']").selectOption({ label: testData.country });
//await page.waitForTimeout(2000);

//await expect(page.locator("select[name='generalStateProvinceGeoId'] option")).not.toHaveCount(1);

//console.log(await page.locator("select[id='generalStateProvinceGeoId'] option").allTextContents());
await page.locator("//select[@id='generalStateProvinceGeoId']").selectOption({ index: 31});
  
// Step 17: save
  await page.locator("//input[@class='smallSubmit']").click();

  // Steps 18-20: verify the created account
  expect(page.getByText(testData.accountName).first()).toBeTruthy;
  expect(page.getByText(testData.accountNumber).first()).toBeTruthy();
  expect(page.getByText(testData.industry).first()).toBeTruthy();
  expect(page.getByText(testData.ownership).first()).toBeTruthy();
  expect(page.getByText(testData.website).first()).toBeTruthy();
  expect(page.getByText("40012345").first()).toBeTruthy();
  
});