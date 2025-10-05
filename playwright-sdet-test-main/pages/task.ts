import { Page, expect } from "playwright/test";

export async function signUp(page: Page): Promise<void> {
await page.goto('https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC');
  await page.locator("//a[text()='Register']").click();

  await page.locator("//input[@name='customer.firstName']").fill("Dhamodaran");
  await page.locator("//input[@name='customer.lastName']").fill("Sureshbabu");
  await page.locator("//input[@id='customer.address.street']").fill("G-1 Telephone Quarters");
  await page.locator("//input[@id='customer.address.city']").fill("Neyveli");
  await page.locator("//input[@id='customer.address.state']").fill("Tamil Nadu");
  await page.locator("//input[@id='customer.address.zipCode']").fill("607801");
  await page.locator("//input[@id='customer.phoneNumber']").fill("9488529554");
  await page.locator("//input[@id='customer.ssn']").fill("123456789");

  await page.locator("//input[@name='customer.username']").fill("dhamo.sv");
  await page.locator("//input[@name='customer.password']").fill("Suresh@254772");
  await page.locator("//input[@id='repeatedPassword']").fill("Suresh@254772");
  await page.locator("//input[@value='Register']").click();

}

export async function login(page: Page): Promise<void> {

await page.goto('https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC');

  await page.locator("//input[@name='username']").fill("dhamo.sv");
  await page.locator("//input[@name='password']").fill("Suresh@254772");
  await page.locator("//input[@value='Log In']").click();
  await page.waitForTimeout(3000);

  // Wait for "Accounts Overview" section to load
  await page.waitForSelector('text=Accounts Overview');

  // Get the visible text of the whole page
  const pageText = await page.locator('body').innerText();

  // Use regex to extract the Total amount
  const match = pageText.match(/Total\s*\$?([\d,.]+)/i);

  if (match) {
    const totalAmount = `$${match[1]}`;
    console.log('Total Balance :', totalAmount);
    } else {
    throw new Error('Total balance not found on the page.');
  }

}