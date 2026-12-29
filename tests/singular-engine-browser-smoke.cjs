const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    await page.goto('http://127.0.0.1:4173/singular-risk-engine/', { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: /Physics-informed multi-hazard risk reduction & decision engine/i }).waitFor();
    if (await page.locator('#hazardTable tbody tr').count() !== 9) throw new Error('Expected nine environmental and NaTech hazard branches.');
    if (await page.locator('#optionTable tbody tr').count() < 7) throw new Error('Expected intervention portfolio branches.');
    await page.locator('#updateBayes').click();
    const posterior = await page.locator('#scenarioTable tbody tr td:nth-child(4)').allTextContents();
    const posteriorSum = posterior.reduce((s, v) => s + Number(v.replace('%','')), 0);
    if (Math.abs(posteriorSum - 100) > 0.1) throw new Error('Bayesian scenario posterior does not sum to 100%.');
    await page.locator('#fuse').click();
    if (!(await page.locator('#fusionResult').textContent()).includes('Fused prediction')) throw new Error('Physics/statistical fusion did not return a result.');
    await page.locator('#residual').click();
    if (!(await page.locator('#residualResult').textContent()).includes('Continuity residual')) throw new Error('Physics residual diagnostics did not run.');
    await page.locator('#cascade').click();
    if (!(await page.locator('#cascadeResult').textContent()).includes('natech')) throw new Error('Cascade propagation did not return all nodes.');
    await page.locator('#run').click();
    await page.locator('#resultsTable tbody tr').first().waitFor({ state: 'visible' });
    if (await page.locator('#resultsTable tbody tr').count() < 1) throw new Error('Portfolio rankings were not rendered.');
    if (await page.locator('#export').isDisabled()) throw new Error('Decision record export should be enabled.');
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#export').click();
    const download = await downloadPromise;
    if (!download.suggestedFilename().endsWith('.json')) throw new Error('Decision record export is not JSON.');
    if (errors.length) throw new Error('Uncaught browser errors: ' + errors.join('; '));
    console.log('Singular engine browser smoke passed: 9 hazards, Bayesian update, PINN/ML fusion, PDE residuals, cascade propagation, portfolio Pareto/TOPSIS and JSON export.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
