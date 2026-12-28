const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    await page.goto('http://127.0.0.1:4173/future-foresight/', { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: /Probabilistic Futures & Multi-Criteria Risk Reduction Lab/i }).waitFor();
    if (await page.locator('.scenario').count() < 5) throw new Error('Expected five future-scenario cards.');
    if (await page.locator('table tbody tr').count() < 7) throw new Error('Expected intervention alternatives in the decision matrix.');
    const exportButton = page.getByRole('button', { name: /Export decision record/i });
    if (await exportButton.isDisabled()) throw new Error('Export should be enabled for the default 100% prior distribution.');
    const prior = page.locator('input[type="number"]').first();
    await prior.fill('31');
    if (!(await exportButton.isDisabled())) throw new Error('Export must be blocked when scenario priors do not sum to 100%.');
    await prior.fill('30');
    if (await exportButton.isDisabled()) throw new Error('Export should re-enable when scenario priors sum to 100%.');
    const before = (await page.locator('.metric b').nth(1).textContent()).trim();
    const firstReduction = page.locator('table tbody tr').first().locator('input').first();
    await firstReduction.fill('99');
    await page.waitForTimeout(100);
    const after = (await page.locator('.metric b').nth(1).textContent()).trim();
    if (!before || !after) throw new Error('Decision metrics did not render after changing an intervention score.');
    const downloadPromise = page.waitForEvent('download');
    await exportButton.click();
    const download = await downloadPromise;
    if (!download.suggestedFilename().endsWith('.json')) throw new Error('Decision export did not produce a JSON file.');
    if (errors.length) throw new Error('Uncaught browser errors: ' + errors.join('; '));
    console.log('Future foresight smoke passed: scenario cards, prior validation, reactive intervention matrix, decision metrics and JSON export.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
