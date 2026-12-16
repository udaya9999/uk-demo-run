import { test, expect, APIRequestContext } from '@playwright/test';

const authToken = 'Token eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoxMDAyMzB9LCJpYXQiOjE3OTc0NDA3MzksImV4cCI6MTgwMjYyNDczOX0.75So0_sluUSPj2nEz1nhOJc5sQiusaw68QPqyKf9MBI';

async function createArticle(request: APIRequestContext, title: string) {
  const response = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
    headers: { Authorization: authToken },
    data: {
      article: {
        title,
        description: 'API testing',
        body: 'Article created for a Playwright API test',
        tagList: [],
      },
    },
  });

  expect(response.status()).toBe(201);
  const responseObject = await response.json();
  return responseObject.article;
}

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
  const uniqueTitle = `Post request ${Date.now()}-${Math.random()}`;
  const article = await createArticle(request, uniqueTitle);

  expect(article.title).toBe(uniqueTitle);
  console.log(article);
});

test('My API Get Request', async ({ request }) => {
  const article = await createArticle(request, `Get request ${Date.now()}-${Math.random()}`);
  const response = await request.get(`https://conduit-api.bondaracademy.com/api/articles/${article.slug}`);
  expect(response.status()).toBe(200);
  const responseObject = await response.json();

  expect(responseObject.article.slug).toBe(article.slug);
  console.log(responseObject);

});



test('Simple Put Request', async ({ request }) => {
  const article = await createArticle(request, `Put request ${Date.now()}-${Math.random()}`);
  const updatedTitle = `My Updated Post request ${Date.now()}-${Math.random()}`;
  const response = await request.put(`https://conduit-api.bondaracademy.com/api/articles/${article.slug}`, {
    headers: { Authorization: authToken },
    data: {
      article: { title: updatedTitle, description: 'API testing', body: 'My updated API post request', tagList: [] },
    },
  });
  expect(response.status()).toBe(200);
  const responseObject = await response.json();
  expect(responseObject.article.title).toBe(updatedTitle);
  console.log(responseObject);

});