import { expect, test } from '@playwright/test';

test('the paper flexes on input and settles immediately when motion is reduced', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.goto('/#olist');
  const stage = page.locator('.receipt-stage');
  const corner = stage.locator('#blue-curl');
  const paper = stage.locator('.receipt');
  const rest = await corner.getAttribute('d');
  await page.evaluate(() => document.fonts.ready);
  await stage.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const origin = (await stage.boundingBox())!.y;
  await page.emulateMedia({ reducedMotion:'no-preference' });
  await expect(stage).toHaveAttribute('data-awake', '');
  // Wait for the chapter's entrance to settle before comparing positions.
  await expect.poll(async () => Math.abs(origin - (await stage.boundingBox())!.y)).toBeLessThan(4);
  const bounds = (await stage.boundingBox())!;
  const x = bounds.x + bounds.width * .8;
  const y = bounds.y + bounds.height * .8;
  if (isMobile) await page.touchscreen.tap(x, y);
  else await page.mouse.move(x, y);
  await expect.poll(() => paper.evaluate(el => getComputedStyle(el).transform)).toContain('matrix3d');
  await expect.poll(() => corner.getAttribute('d')).not.toBe(rest);
  await page.locator('.delay-pick input').first().check();
  await expect(paper.locator('strong')).toHaveText('10.91%');
  await expect(paper.locator('[data-count-value]')).toHaveText('834');
  await page.emulateMedia({ reducedMotion:'reduce' });
  await expect(stage).not.toHaveAttribute('data-awake');
  await expect(corner).toHaveAttribute('d', rest!);
  await expect(paper).toHaveCSS('animation-name','none');
  await page.locator('.delay-pick input').last().check();
  await expect(paper.locator('strong')).toHaveText('97.39%');
  await expect(corner).toHaveAttribute('d', rest!);
});

test('illustrated studies keep their detail and next link with or without motion', async ({ page }) => {
  const routes = ['olist-marketplace-analysis', 'luxury-handbag-pricing-architecture', 'why-some-people-choose-smaller-companies'];
  await page.goto('/work/' + routes[0] + '/');
  for (const [i, study] of ['olist','chanel','inquiry'].entries()) {
    await page.emulateMedia({ reducedMotion:'no-preference' });
    const cover = page.locator('.study-opening');
    await expect(cover).toHaveAttribute('data-painting',study);
    await expect(cover.locator('h1')).toBeVisible();
    await expect(cover.locator('img')).toHaveAttribute('src','/studies/'+study+'.webp');
    await expect(cover).toHaveAttribute('data-in-view','');
    const detail = page.locator('.study-plate');
    await detail.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
    await expect(detail).toHaveAttribute('data-in-view','');
    await expect(detail.locator('img')).toHaveAttribute('src','/studies/'+study+'-detail.webp');
    await page.locator('[data-painting] img').evaluateAll(nodes => Promise.all(nodes.map(n => (n as HTMLImageElement).decode())));
    await expect(cover).not.toHaveAttribute('data-in-view');
    await page.emulateMedia({ reducedMotion:'reduce' });
    await expect(detail.locator('.scene-art')).toHaveCSS('animation-name','none');
    await expect(detail.locator('svg')).toHaveCSS('visibility','hidden');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (study === 'inquiry') {
      const totals = await page.locator('.tally').evaluateAll(rows =>
        rows.map(row => [row.querySelectorAll('.marked').length, row.childElementCount]));
      expect(totals).toEqual([[7,30],[13,60],[40,60]]);
    }
    await page.locator('.next-study').click();
    await expect(page).toHaveURL('/work/' + routes[(i+1)%3] + '/');
  }
});

test('a deep link uses the final visibility sample for the receipt', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.addInitScript(() => {
    const Observer = window.IntersectionObserver;
    window.IntersectionObserver = class extends Observer {
      constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {
        super((entries, observer) => {
          const last = entries[entries.length - 1];
          if (last.target.matches('.receipt-stage') && last.isIntersecting) {
            // A scroll to #olist occurred in the same batch as the initial layout.
            callback([{target:last.target, isIntersecting:false} as IntersectionObserverEntry, last], observer);
          } else callback(entries, observer);
        }, options);
      }
    };
  });
  await page.goto('/#olist');
  await expect(page.locator('.receipt-stage')).toHaveAttribute('data-awake','');
});
