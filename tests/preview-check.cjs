const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const path = process.env.CHROMIUM_PATH;
  const browser = await chromium.launch(path ? {executablePath:path,args:['--no-sandbox']} : {});
  try {
    const page = await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
    const errors = [];
    page.on('pageerror', error => errors.push(String(error)));
    await page.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:8769/');
    assert.equal(await page.locator('#result').innerText(),'16 / 16 dự án');
    for(const width of [1440,1024,768,390,375,320]) {
      await page.setViewportSize({width,height:900});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Horizontal overflow '+width);
      console.log('Width '+width+' OK');
      if(process.env.OUTPUT_DIR && [1440,390].includes(width)) await page.screenshot({path:process.env.OUTPUT_DIR+'/'+width+'.png'});
    }
    await page.setViewportSize({width:1440,height:900});
    await page.locator('#search').fill('thiep tet');
    assert.equal(await page.locator('#result').innerText(),'1 / 16 dự án');
    await page.locator('.card:not([hidden]) .quick').click();
    assert.equal(await page.locator('#preview-title').innerText(),'Thiệp Tết in tên 2027');
    await page.keyboard.press('Escape');
    assert(await page.locator('#preview').isHidden());
    await page.locator('#search').fill('zzzzzz');
    assert(await page.locator('#empty').isVisible());
    await page.locator('#empty button').click();
    assert.equal(await page.locator('#result').innerText(),'16 / 16 dự án');
    await page.locator('#search').fill('cv studio');
    await page.locator('.card:not([hidden]) a').click();
    assert(page.url().includes('/cv-studio/'));
    await page.locator('header nav a').first().click();
    assert.equal(await page.locator('#search').inputValue(),'cv studio');
    assert.equal(await page.locator('#result').innerText(),'1 / 16 dự án');
    await page.setViewportSize({width:390,height:844});
    await page.locator('#menu').click();
    assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'true');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'false');
    assert.equal(errors.length,0,errors.join('\n'));
    console.log('PASS: filter, search, quick modal, Escape, return context, mobile nav; no JS errors.');
  } finally { await browser.close(); }
})().catch(error => {console.error(error); process.exit(1);});
