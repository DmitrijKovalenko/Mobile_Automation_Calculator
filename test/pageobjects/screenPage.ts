import { browser } from '@wdio/globals';

class ScreenPage {
    public get calculatorAppIcon() {
        return browser.$('~Калькулятор');
    }
    public async openCalculatorApp() {
        await this.calculatorAppIcon.click();
        await browser.pause(1000);
    }
}

export const screenPage: ScreenPage = new ScreenPage();
