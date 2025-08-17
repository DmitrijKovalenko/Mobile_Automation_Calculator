# E2E Tests for Calculator App

End-to-end testing setup for a mobile calculator app Android using WebdriverIO v8 and Appium v2.

Features
WebdriverIO v8 + Appium v2
Android
Page Object Pattern
Allure reporting
Prettier

# Setup Instructions

Clone and Install
git clone https://github.com/DmitrijKovalenko/Mobile_Automation_Calculator.git
cd calculator-e2e-tests
npm install

# Prerequisites

Node.js ≥ 16.17
TypeScript ≥ 5.0
Appium v2
Appium Inspector

# Install Required Tools

npm install -g appium
appium driver install uiautomator2
appium driver install xcuitest
Download Appium Inspector: https://github.com/appium/appium-inspector/releases

# Running Android Tests Locally

Connect an Android device via USB and enable USB Debugging
Verify device connection:

adb devices
Update config/wdio.conf.android.ts with:

platformVersion

deviceName

app path to your .apk file

Start Appium server:
appium

Run tests:
npm run test:android

# Test Structure

All tests are located in the ./tests folder

We use the Page Object Pattern: WebdriverIO Docs → Page Objects

Example structure:

Код
tests/
└── calculator/
├── pages/
│ └── CalculatorPage.ts
└── specs/
└── calculator.spec.ts

# Allure Reports

Generate and view test reports:

npm run allure:generate
npm run allure:serve

# Available Scripts

Script Description
npm run test:android Run Android tests locally
npm run allure:serve Open Allure report UI
