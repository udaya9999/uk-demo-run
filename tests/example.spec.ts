import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('simple Get Request', async ({ request }) => {

  const response = await request.get('https://conduit-api.bondaracademy.com/api/tags');
  const responseObject = await response.json();

  console.log(responseObject);

  expect(responseObject.tags[0]).toEqual('Test');
  expect(responseObject.tags).toHaveLength(10);

});

test('Get Products', async ({ request }) => {

  const response = await request.get(
    'https://api.practicesoftwaretesting.com/products'
  );
  expect(response.status()).toBe(200);
  const responseObject = await response.json();
  console.log('Is Array:', Array.isArray(responseObject));
  console.log('Response:', JSON.stringify(responseObject, null, 2));
  console.log('Response keys:', Object.keys(responseObject));
});


test('simple Post Request', async ({ request }) => {

  const response = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
    headers: {
      Authorization: 'Token eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoxMDAyMzB9LCJpYXQiOjE3OTc0NDA3MzksImV4cCI6MTgwMjYyNDczOX0.75So0_sluUSPj2nEz1nhOJc5sQiusaw68QPqyKf9MBI'
    },
    data: {
      "article": { "title": "My First Post request", "description": "API testing", "body": "My first API post request", "tagList": [] }
    }
  });
  const responseObject = await response.json();
  console.log(responseObject);
});

test('My API Get Request', async ({ request }) => {

  const response = await request.get('https://conduit-api.bondaracademy.com/api/articles/My-First-Post-request-100230');
  const responseObject = await response.json();

  console.log(responseObject);

});



test('Simple Put Request', async ({ request }) => {
  const response = await request.put('https://conduit-api.bondaracademy.com/api/articles/My-First-Post-request-100230', {
    headers: {
      Authorization: 'Token eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoxMDAyMzB9LCJpYXQiOjE3OTc0NDA3MzksImV4cCI6MTgwMjYyNDczOX0.75So0_sluUSPj2nEz1nhOJc5sQiusaw68QPqyKf9MBI'
    },
    data: {
      "article": { "title": "Updated Post request", "description": "API testing", "body": "My updated API post request", "tagList": [] }
    }
  });
  const responseObject = await response.json();
  expect(responseObject.article.title).toEqual('Updated Post request is failed');
  console.log(responseObject);

});