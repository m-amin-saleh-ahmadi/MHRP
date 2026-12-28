const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    window.__masaPublished = [];
    window.MASA_SYSTEM = {
      getSnapshot: () => ({
        study: { payload: { project: 'MHRP integration smoke fixture' } },
        riskChanges: {
          risk: { payload: { annualAverageLoss: 1000000, currency: 'USD', priceYear: 2026, exposedAssetValue: 2500000, exposedPopulation: 420, exposureFraction: 0.4 } },
          exposure: { payload: { assetCount: 20, exposedAssetCount: 8, missingValues: 0 } },
          uncertainty: { payload: { trials: 500, mean: 1000000, sd: 120000, quantiles: { p05: 700000, p50: 980000, p95: 1300000 } } },
          resilience: { payload: { method: 'smoke-fixture' } }
        },
        events: []
      }),
      publish: (...args) => window.__masaPublished.push(args)
    };
  });
  try {
    await page.goto('http://127.0.0.1:4173/future-foresight/', { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: /Probabilistic Futures & Multi-Criteria Risk Reduction Lab/i }).waitFor();
    if (await page.locator('.scenario').count() < 5) throw new Error('Expected five future-scenario cards.');
    if (!(await page.getByText('1,000,000 USD').count())) throw new Error('RiskChanges AAL was not imported from the shared study bus.');
    if (!(await page.getByText('500', { exact: true }).count())) throw new Error('RiskChanges uncertainty metadata was not imported.');
    if (!(await page.getByText(/700,000–1,300,000 USD/).count())) throw new Error('RiskChanges Monte Carlo AAL uncertainty quantiles were not imported.');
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
    const handoff = page.getByRole('button', { name: /Publish decision summary to shared study/i });
    await handoff.click();
    const published = await page.evaluate(() => window.__masaPublished.length);
    if (published !== 1) throw new Error('MHRP decision summary was not published to the shared study bus.');
    if (!(await page.getByText(/Decision summary published to the shared M.A.S.A. study manifest/i).count())) throw new Error('Shared decision hand-off status was not updated.');
    const downloadPromise = page.waitForEvent('download');
    await exportButton.click();
    const download = await downloadPromise;
    if (!download.suggestedFilename().endsWith('.json')) throw new Error('Decision export did not produce a JSON file.');
    if (errors.length) throw new Error('Uncaught browser errors: ' + errors.join('; '));
    console.log('Future foresight smoke passed: scenario cards, RiskChanges AAL/exposure/uncertainty import, prior validation, intervention metrics, shared decision hand-off and JSON export.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
