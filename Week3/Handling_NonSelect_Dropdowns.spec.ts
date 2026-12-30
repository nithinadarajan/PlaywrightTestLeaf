//output done

import { test } from "@playwright/test";

test("Handle non-select dropdown using XPath", async ({ page }) => {
  // Step 1: open the LeafGround Select Components page
  await page.goto("https://leafground.com/select.xhtml");

  // Steps 3-4: locate and click the Country dropdown 
  const countryDropdown = page.locator("//label[text()='Select Country']");
  await countryDropdown.click();

  // Steps 6-7: locate and click India in the list that opens
  // click() auto-waits until the list is visible, so no fixed wait is needed
  const indiaOption = page.locator("//li[text()='India']");
  await indiaOption.click();
});