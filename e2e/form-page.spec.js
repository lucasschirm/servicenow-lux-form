import {expect, test} from '@playwright/test';

import {openSignedIn, requireEnv} from '../test/helpers/e2e.js';

test('the form page shows the packaged form for an existing incident', async ({
  page
}) => {
  const sysId = requireEnv('LUXFORM_INCIDENT_SYS_ID');

  await openSignedIn(page, `/aiux/luxform/form?table=incident&sys_id=${sysId}`);

  const form = page.locator('aiux-record-form');
  await expect(form.getByLabel('Number', {exact: true})).toHaveValue(/^INC\d+$/);
  await expect(form.getByLabel('Short description')).toBeVisible();
});
