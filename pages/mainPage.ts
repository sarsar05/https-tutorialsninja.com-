import { Page, Locator, expect } from '@playwright/test';

export class mainPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToHomePage() {
        await this.page.goto('https://tutorialsninja.com/demo/index.php?route=common/home');
        await expect(this.page).toHaveURL('https://tutorialsninja.com/demo/index.php?route=common/home');
        
    }
    
}