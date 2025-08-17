import { config as sharedConfig } from './wdio.conf.js';
import dotenv from 'dotenv';
dotenv.config();

export const config = {
    ...sharedConfig,
    port: 4723,
    services: ['appium'],
    appium: {
        args: ['--allow-insecure'],
        command: 'appium',
    },
    capabilities: [
        {
            platformName: 'Android',
            'appium:deviceName': 'Samsung Galaxy A31',
            'appium:platformVersion': '12',
            'appium:automationName': 'UiAutomator2',
            'appium:udid': 'RF8N62F18SV',
            'appium:noReset': true,
            'appium:newCommandTimeout': 240,
            'appium:appPackage': 'com.sec.android.app.popupcalculator',
            'appium:appActivity': 'com.sec.android.app.popupcalculator.Calculator',
        },
    ],
};
