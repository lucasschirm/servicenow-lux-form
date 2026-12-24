/**
 * Helpers for the browser tests that run against `pnpm dev`. The address and
 * the login come from the environment and are never committed.
 */

export function requireEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Set the ${name} environment variable`);
  return value;
}

/**
 * Opens a path of the app. Local preview sends a visitor without a session to
 * the instance's login page, which this fills in before returning to the path.
 *
 * @param {import('@playwright/test').Page} page
 * @param {string} path
 */
export async function openSignedIn(page, path) {
  await page.goto(path);
  const userName = page.getByRole('textbox', {name: /user ?name/i});
  await userName.or(page.locator('aiux-record-form')).first().waitFor();
  if (!(await userName.isVisible())) return;

  await userName.fill(requireEnv('LUXFORM_USERNAME'));
  // The login page asks for the password on a second step on some instances.
  const next = page.getByRole('button', {name: 'Next', exact: true});
  if (await next.isVisible()) await next.click();
  await page.getByLabel(/^password/i).fill(requireEnv('LUXFORM_PASSWORD'));
  await page.getByRole('button', {name: /log ?in/i}).click();
  await page.locator('aiux-record-form').waitFor();
}
