import { test, expect } from '@playwright/test';

// Замість цього шляху вкажіть шлях до вашого тестового сертифікату
const CERT_PATH = './example-certificate.pem';

// URL тестової сторінки
const PAGE_URL = 'https://js-qvfsmdwp.stackblitz.io/';

test('E2E: Завантаження та перевірка сертифікату', async ({ page }) => {
  // 1. Відкрити сторінку
  await page.goto(PAGE_URL);

  // 2. Завантажити сертифікат (знайти input[type=file] і завантажити файл)
  const fileInput = await page.locator('input[type="file"]');
  await fileInput.setInputFiles(CERT_PATH);

  // 3. Перевірити, що сертифікат з'явився у списку сертифікатів
  const certList = page.locator('.cert-list, .certificate-list'); // адаптуйте селектор під DOM
  await expect(certList).toContainText('example-certificate'); // адаптуйте під назву сертифікату

  // 4. Перевірити деталі сертифікату у таблиці
  const certDetails = page.locator('.cert-details, .certificate-details, table'); // адаптуйте селектор
  await expect(certDetails).toContainText('example-certificate'); // адаптуйте під очікувані дані
});

// Інструкція:
// 1. Встановіть Playwright: npm install -D @playwright/test
// 2. Покладіть тестовий сертифікат у корінь каталогу або змініть шлях CERT_PATH
// 3. Запустіть тест: npx playwright test
