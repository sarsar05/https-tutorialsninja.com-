import { test, expect } from '@playwright/test';
import { mainPage } from '../pages/mainPage';
import { TopSliderPage } from '../pages/topSlider';

test.beforeEach(async ({ page }) => {
  const main = new mainPage(page);
  await main.navigateToHomePage();
});

test.describe('Slider', () => {

  test('Test Next Button', async ({ page }) => {
    const slider = new TopSliderPage(page);

    await slider.firstBullet

    await slider.clickNextButton();

    if (await slider.isIphoneVisible()) {
      console.log('---Visible img iPhone---');

      await slider.clickNextButton();
      expect(await slider.isMacBookAirImageVisible()).toBeTruthy();

    } else if (await slider.isMacBookAirVisible()) {
      console.log('---Visible img MacBookAir---');

      await slider.clickNextButton();
      expect(await slider.isIphoneImageVisible()).toBeTruthy();
    }
  });

  test('Test Prev Button', async ({ page }) => {
    const slider = new TopSliderPage(page);

    await slider.clickPrevButton();

    if (await slider.isIphoneVisible()) {
      await slider.clickPrevButton();
      expect(await slider.isMacBookAirImageVisible()).toBeTruthy();

    } else if (await slider.isMacBookAirVisible()) {
      await slider.clickPrevButton();
      expect(await slider.isIphoneImageVisible()).toBeTruthy();
    }
  });

  test('Indicators', async ({ page }) => {
    const slider = new TopSliderPage(page);

    await slider.clickFirstBullet();
    expect(await slider.isIphoneImageVisible()).toBeTruthy();

    await slider.clickSecondBullet();
    expect(await slider.isMacBookAirImageVisible()).toBeTruthy();
  });

});