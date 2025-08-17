import { browser } from '@wdio/globals';

class CalculatorPage {
    public get number0Button() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_00');
    }

    public get number1Button() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_01');
    }

    public get number2Button() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_02');
    }

    public get number3Button() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_03');
    }

    public get number4Button() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_04');
    }

    public get number5Button() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_05');
    }

    public get number6Button() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_06');
    }

    public get number7Button() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_07');
    }

    public get number8Button() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_08');
    }

    public get number9Button() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_09');
    }

    public get plusButton() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_add');
    }

    public get minusButton() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_sub');
    }

    public get multiplyButton() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_mul');
    }

    public get divideButton() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_div');
    }

    public get equalsButton() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_equal');
    }

    public get resultDisplay() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_edt_formula');
    }

    public get clearButton() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/calc_keypad_btn_clear');
    }

    public async enterNumber(number: number) {
        const numStr = number.toString();
        for (const char of numStr) {
            await browser.$(`~${char}`).click();
        }
    }

    public async add(num1: number, num2: number) {
        await this.enterNumber(num1);
        await this.plusButton.click();
        await this.enterNumber(num2);
        await this.equalsButton.click();
    }

    public async getResult(): Promise<string> {
        const fullText = await this.resultDisplay.getAttribute('text');
        const resultNumber = fullText.split(' ')[0];
        return resultNumber.replace(/,/g, '');
    }

    public async clear() {
        await this.clearButton.click();
    }
    public get cantDivideByZeroMsg() {
        return browser.$('id=com.sec.android.app.popupcalculator:id/snackbar_text');
    }
}

export const calculatorPage: CalculatorPage = new CalculatorPage();
