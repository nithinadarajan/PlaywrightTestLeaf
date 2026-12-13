// 11th November 2026

import { test } from "@playwright/test";

test("Edit Lead using XPath", async ({ page }) => {
  // Test data kept in variables for reuse
  const searchFirstName = "Test"; // an existing lead (for example, the one from the Create Lead assignment)
  const updatedLead = {
    firstName: "TestUpdated",
    lastName: "LeadUpdated",
    companyName: "TestleafUpdated",
    phone: "9123456780",
  };

  // Step 1: launch the application
  await page.goto("https://leaftaps.com/opentaps/control/main");

  // Step 2: login
  await page.locator("//input[@id='username']").fill("demosalesmanager");
  await page.locator("//input[@id='password']").fill("crmsfa");
  await page.locator("//input[@class='decorativeSubmit']").click();

  // Step 3: CRM/SFA -> Leads
  await page.locator("//a[contains(text(),'CRM/SFA')]").click();
  await page.locator("//a[text()='Leads']").click();

  // Step 4: open the Find Leads page
  await page.locator("//a[text()='Find Leads']").click();

  // Step 5: search for an existing lead by first name
  // The page has several hidden "firstName" inputs (one per tab), so pick the last one
  await page.locator("(//input[@name='firstName'])[last()]").fill(searchFirstName);
  await page.locator("//button[text()='Find Leads']").click();

  // Step 6: open the first lead in the results (auto-waits for the results to load)
  await page.locator("(//div[contains(@class,'x-grid3-col-partyId')]//a)[1]").click();

  // Step 7: open the Edit Lead page
  await page.locator("//a[text()='Edit']").click();

  // Steps 8-9: edit the fields, clearing the existing value first
  const firstNameField = page.locator("//input[@id='updateLeadForm_firstName']");
  await firstNameField.fill(updatedLead.firstName);

  const lastNameField = page.locator("//input[@id='updateLeadForm_lastName']");
  await lastNameField.fill(updatedLead.lastName);

  const companyNameField = page.locator("//input[@id='updateLeadForm_companyName']");
  await companyNameField.fill(updatedLead.companyName);

  const phoneField = page.locator("//input[@id='updateLeadForm_primaryPhoneNumber']");
  await phoneField.fill(updatedLead.phone);

  // Deliverable 4: take the "before saving" screenshot here
  await page.screenshot({ path: "edit-lead-before-save.png" });

  // Step 10: save the changes
  await page.locator("//input[@value='Update']").click();

  // Deliverable 5: final state after saving
  await page.screenshot({ path: "edit-lead-after-save.png" });
});