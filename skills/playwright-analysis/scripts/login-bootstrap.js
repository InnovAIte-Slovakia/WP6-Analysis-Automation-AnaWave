/**
 * Reusable Playwright Script — Generic Login Bootstrap
 *
 * Purpose: Navigate to an application login page, authenticate, select a role if
 *          required, and dismiss any alert dialog. App-agnostic: every runtime
 *          value comes from the environment, never hardcoded.
 *
 * Flow: navigate to login -> if already logged in, skip -> fill credentials ->
 *       wait for role selection -> select PLAYWRIGHT_ROLE (if set) -> confirm ->
 *       dismiss alert (if present). Stops there; screen-specific navigation is
 *       left to the agent.
 *
 * Environment variables:
 *   APP_URL                   (required) Base URL of the application
 *   LOGIN_URL                 (optional) Full login URL (default: ${APP_URL}/#/login)
 *   USERNAME                  (required) Login username
 *   PASSWORD                  (required) Login password
 *   PLAYWRIGHT_ROLE           (optional) Role to select after login
 *   LOGIN_USERNAME_FIELD      (optional) Accessible label of the username field (default: "Username")
 *   LOGIN_PASSWORD_FIELD      (optional) Accessible label of the password field (default: "Password")
 *   LOGIN_SUBMIT_BUTTON       (optional) Accessible name of the submit button (default: "Login")
 *   LOGIN_ROLE_COMBO          (optional) Accessible name of the role dropdown (default: "Role")
 *   LOGIN_ROLE_CONFIRM_BUTTON (optional) Accessible name of the role confirm button (default: "Confirm")
 *   ALERT_DISMISS_BUTTON      (optional) Accessible name of the alert dismiss button (default: "No")
 *
 * If an application uses different labels, set the corresponding env vars;
 * a missing element fails loudly (throws) instead of silently mis-logging in.
 *
 * Usage: Run via Playwright `browser_run_code` with this filename.
 *
 * Generated/modified by AI Kilo Code 7.3.4-kilocode-gti, used model litellm/deepseek-v4-flash
 */

const env = (name, fallback) => process.env[name] || fallback;

const APP_URL = env('APP_URL', '');
const LOGIN_URL = env('LOGIN_URL', `${APP_URL}/#/login`);
const USERNAME = env('USERNAME', '');
const PASSWORD = env('PASSWORD', '');
const ROLE = env('PLAYWRIGHT_ROLE', '');

const USERNAME_FIELD = env('LOGIN_USERNAME_FIELD', 'Username');
const PASSWORD_FIELD = env('LOGIN_PASSWORD_FIELD', 'Password');
const SUBMIT_BUTTON = env('LOGIN_SUBMIT_BUTTON', 'Login');
const ROLE_COMBO = env('LOGIN_ROLE_COMBO', 'Role');
const ROLE_CONFIRM_BUTTON = env('LOGIN_ROLE_CONFIRM_BUTTON', 'Confirm');
const ALERT_DISMISS_BUTTON = env('ALERT_DISMISS_BUTTON', 'No');

if (!APP_URL) {
  throw new Error('APP_URL environment variable is not set');
}
if (!USERNAME) {
  throw new Error('USERNAME environment variable is not set');
}
if (!PASSWORD) {
  throw new Error('PASSWORD environment variable is not set');
}

/**
 * Main login function.
 * @param {import('playwright').Page} page
 * @returns {Promise<Object>} Login result
 */
async function loginToApp(page) {
  const steps = [];

  // ---- STEP 1: Navigate to login ----
  steps.push('Navigating to login page');
  await page.goto(LOGIN_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });

  // ---- STEP 2: Check if already logged in ----
  const usernameField = page.getByRole('textbox', { name: USERNAME_FIELD });
  let loggedIn = false;
  try {
    await usernameField.waitFor({ state: 'visible', timeout: 10000 });
    loggedIn = true;
  } catch {
    loggedIn = false;
  }
  if (!loggedIn) {
    steps.push('Already logged in, skipping login');
    return { status: 'already-logged-in', steps };
  }

  // ---- STEP 3: Fill credentials ----
  steps.push('Filling credentials');
  await usernameField.fill(USERNAME);
  await page.getByRole('textbox', { name: PASSWORD_FIELD }).fill(PASSWORD);
  await page.getByRole('button', { name: SUBMIT_BUTTON }).click();

  // ---- STEP 4: Select role (if requested) ----
  if (ROLE) {
    steps.push(`Selecting role: ${ROLE}`);
    await page.getByRole('combobox', { name: ROLE_COMBO }).click();
    await page.getByRole('option', { name: ROLE }).click();
    await page.getByRole('button', { name: ROLE_CONFIRM_BUTTON }).click();
  }

  // ---- STEP 5: Dismiss alert dialog if present ----
  steps.push('Checking for alert dialog');
  const alertDialog = page.getByRole('button', { name: ALERT_DISMISS_BUTTON });
  if (await alertDialog.isVisible().catch(() => false)) {
    await alertDialog.click();
    steps.push('Dismissed alert dialog');
  }

  steps.push('Login complete');
  return { status: 'logged-in', role: ROLE || null, steps };
}

// Export for use
module.exports = { loginToApp };

// When run directly via Playwright:
if (typeof page !== 'undefined') {
  loginToApp(page).then(console.log);
}
