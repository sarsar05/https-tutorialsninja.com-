import { Page, Locator } from '@playwright/test';

export class TopSliderPage {
  readonly page: Page;
  readonly nextButton: Locator;
  readonly prevButton: Locator;
  readonly firstBullet: Locator;
  readonly secondBullet: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nextButton = page.locator('.swiper-button-next').first();
    this.prevButton = page.locator('.swiper-button-prev').first();
    this.firstBullet = page.locator('.swiper-pagination-bullet').first();
    this.secondBullet = page.locator('.swiper-pagination > span:nth-child(2)').first();
  }

  async clickNextButton() {
    await this.nextButton.click();
  }

  async clickPrevButton() {
    await this.prevButton.click();
  }

  async clickFirstBullet() {
    await this.firstBullet.click();
  }

  async clickSecondBullet() {
    await this.secondBullet.click();
  }

  // --- Visibility checks (возвращают boolean) ---
  async isIphoneVisible() {
    return await this.page.getByRole('link', { name: 'iPhone' }).nth(1).isVisible();
  }

  async isMacBookAirVisible() {
    return await this.page.getByRole('link', { name: 'MacBookAir' }).nth(1).isVisible();
  }

  async isIphoneImageVisible() {
    return await this.page.getByRole('img', { name: 'iPhone' }).first().isVisible();
  }

  async isMacBookAirImageVisible() {
    return await this.page.getByRole('img', { name: 'MacBookAir' }).first().isVisible();
  }
}