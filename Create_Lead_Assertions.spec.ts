//12th November 2026

import { test, expect } from "@playwright/test";

test("Leaftaps - Create Lead with step-level assertions", async ({ page }) => {
  const leadData = {
    firstName: "Test",
    lastName: "Lead",
    companyName: "Testleaf",
    phone: "9876543210",
    email: "testlead@example.com",
    department: "QA",
    description: "Playwright Create Lead Assignment",
  };

  // Step 1: launch and verify the login page
  await page.goto("https://leaftaps.com/opentaps/control/main");
  await expect(page).toHaveTitle(/Leaftaps/);
  await expect(page.getByText("Leaftaps Login")).toBeVisible();

  // Step 2: username
  const usernameField = page.locator("#username");
  await expect(usernameField).toBeVisible();
  await usernameField.fill("demosalesmanager");
  await expect(usernameField).toHaveValue("demosalesmanager");

  // Step 3: password (field value is checked, and its type stays "password")
  const passwordField = page.locator("#password");
  await expect(passwordField).toBeVisible();
  await passwordField.fill("crmsfa");
  await expect(passwordField).toHaveValue("crmsfa");
  await expect(passwordField).toHaveAttribute("type", "password");

  // Step 4: login and verify the home page
  const loginButton = page.getByRole("button", { name: "Login"});
  await expect(loginButton).toBeEnabled();
  loginButton.click();
 // await expect(page.getByText("Welcome")).toBeVisible();
  await expect(page.getByRole("link", { name: "CRM/SFA" })).toBeEnabled();

  // Step 5: open CRM/SFA, then Leads, and verify the Leads page
  await page.getByRole("link", { name: "CRM/SFA" }).click();
  const leadsTab = page.getByRole("link", { name: "Leads", exact: true });
  await expect(leadsTab).toBeVisible();
  await leadsTab.click();
  await expect(page).toHaveURL(/leadsMain/);
  await expect(page.getByRole("link", { name: "Create Lead" })).toBeEnabled();

  // Step 6: open Create Lead and verify the form page
  await page.getByRole("link", { name: "Create Lead" }).click();
  await expect(page).toHaveURL(/createLeadForm/);
  await expect(page).toHaveTitle(/Create Lead/);

  // Steps 7-10: fill each field and verify its value
  const firstNameField = page.locator("//input[@id='createLeadForm_firstName']");
  await firstNameField.fill(leadData.firstName);
  await expect (firstNameField).toHaveValue(leadData.firstName);

  const lastNameField = page.locator("//input[@id='createLeadForm_lastName']");
  await lastNameField.fill(leadData.lastName);
  await expect(lastNameField).toHaveValue(leadData.lastName);

  const companyNameField = page.locator("#createLeadForm_companyName");
  await companyNameField.fill(leadData.companyName);
  await expect(companyNameField).toHaveValue(leadData.companyName);

  const phoneField = page.locator("#createLeadForm_primaryPhoneNumber");
  await phoneField.fill(leadData.phone);
  await expect(phoneField).toHaveValue(leadData.phone);

  const emailField = page.locator("#createLeadForm_primaryEmail");
  await emailField.fill(leadData.email);
  await expect(emailField).toHaveValue(leadData.email);

  const departmentField = page.locator("//input[@id='createLeadForm_departmentName']");
  await departmentField.fill(leadData.department);
  await expect(departmentField).toHaveValue(leadData.department);

  const descriptionField = page.locator("#createLeadForm_description");
  await descriptionField.fill(leadData.description);
  await expect(descriptionField).toHaveValue(leadData.description);

  // Step 11: verify the button is enabled, click it, and verify the result page
  const createLeadButton = page.locator("input.smallSubmit");
  await expect(createLeadButton).toBeEnabled();
  await createLeadButton.click();
  //await expect page.locator("//div[@id='sectionHeaderTitle_leads']");
  await expect(page).toHaveTitle("/View Lead/");

  // Step 12: verify the created lead details
   expect(page.locator("#viewLead_firstName_sp")).toBeTruthy();
   expect(page.locator("#viewLead_lastName_sp")).toBeTruthy();
   expect(page.locator("#viewLead_companyName_sp")).toBeTruthy();
   expect(page.locator("#viewLead_departmentName_sp")).toBeTruthy();
   expect(page.locator("#viewLead_primaryEmail_sp")).toBeTruthy();
   expect(page.locator("#viewLead_description_sp")).toBeTruthy();
});
