//19th November 2026 - output done

import {test, expect} from "@playwright/test";
import path from "path";

test("Test to download file and verify it", async({page}) => {

await page.goto("https://www.leafground.com/file.xhtml");

const downloadPromise = page.waitForEvent("download");

//Click basic download
await page.getByRole("button", {name:"Download"}).click();

const download = await downloadPromise;

console.log(download.suggestedFilename());

// Save and verify
const savePath = path.join(__dirname, "downloads", download.suggestedFilename());

expect(download.suggestedFilename()).toBeTruthy();
expect(download.suggestedFilename()).toBe("TestLeaf Logo.png");
});