import { test, expect } from '@playwright/test';
import { login, signUp } from '../pages/task';

test('TC-01 sign up and account creation ', async ({ page }) => {

await  signUp(page);

});

test('TC-02 login', async ({ page }) => {
  
await login(page);

});
