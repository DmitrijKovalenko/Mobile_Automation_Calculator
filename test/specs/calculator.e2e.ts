import { expect, browser } from '@wdio/globals';
import { calculatorPage } from '../pageobjects/calculatorPage.ts';
import { screenPage } from '../pageobjects/screenPage.ts';

describe('Calculator tests', () => {
    afterEach(async () => {
        await calculatorPage.clear();
    });


    it('verify sequential digit input from 1 to 0', async () => {
        await screenPage.openCalculatorApp();
        await calculatorPage.number1Button.click();
        await calculatorPage.number2Button.click();
        await calculatorPage.number3Button.click();
        await calculatorPage.number4Button.click();
        await calculatorPage.number5Button.click();
        await calculatorPage.number6Button.click();
        await calculatorPage.number7Button.click();
        await calculatorPage.number8Button.click();
        await calculatorPage.number9Button.click();
        await calculatorPage.number0Button.click();
        const result = await calculatorPage.getResult();
        const normalizedResult = result.replace(/\./g, '');
        expect(normalizedResult).toBe('1234567890');
    });

    it('verify addition of two numbers', async () => {
        await calculatorPage.add(12, 8);
        const result = await calculatorPage.getResult();
        expect(result).toBe('20');
    });

    it('verify subtraction of two numbers', async () => {
        await calculatorPage.enterNumber(15);
        await calculatorPage.minusButton.click();
        await calculatorPage.enterNumber(5);
        await calculatorPage.equalsButton.click();
        const result = await calculatorPage.getResult();
        expect(result).toBe('10');
    });

    it('verify multiplication of two numbers', async () => {
        await calculatorPage.enterNumber(7);
        await calculatorPage.multiplyButton.click();
        await calculatorPage.enterNumber(6);
        await calculatorPage.equalsButton.click();
        const result = await calculatorPage.getResult();
        expect(result).toBe('42');
    });

    it('verify division of two numbers', async () => {
        await calculatorPage.enterNumber(100);
        await calculatorPage.divideButton.click();
        await calculatorPage.enterNumber(4);
        await calculatorPage.equalsButton.click();
        const result = await calculatorPage.getResult();
        expect(result).toBe('25');
    });

    it('verify clearing of result display', async () => {
        await calculatorPage.add(5, 5);
        await calculatorPage.clear();
        const result = await calculatorPage.getResult();
        expect(result).toBe('');
    });

    it('verify calculation with zero', async () => {
        await calculatorPage.enterNumber(0);
        await calculatorPage.plusButton.click();
        await calculatorPage.enterNumber(99);
        await calculatorPage.equalsButton.click();
        const result = await calculatorPage.getResult();
        expect(result).toBe('99');
    });

    it('verify sequential operations without clearing', async () => {
        await calculatorPage.add(10, 5);
        await calculatorPage.minusButton.click();
        await calculatorPage.enterNumber(3);
        await calculatorPage.equalsButton.click();
        const result = await calculatorPage.getResult();
        expect(result).toBe('12');
    });

    it('verify app stability when dividing by zero', async () => {
        await calculatorPage.enterNumber(42);
        await calculatorPage.divideButton.click();
        await calculatorPage.enterNumber(0);
        await calculatorPage.equalsButton.click();
        await expect(calculatorPage.cantDivideByZeroMsg).toBeDisplayed();
        const text = await calculatorPage.cantDivideByZeroMsg.getText();
        expect(text).toBe('Нельзя делить на ноль.');
    });

    it('verify result after clearing and reusing calculator', async () => {
        await calculatorPage.add(1, 2);
        await calculatorPage.clear();
        await calculatorPage.add(3, 4);
        const result = await calculatorPage.getResult();
        expect(result).toBe('7');
    });
});
