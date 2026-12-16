import { test, expect } from '@playwright/test';

test('Create and retrieve loan application', async ({ request }) => {

    // Test data
    const loanData = {
        businessName: 'ABC Small Business',
        ownerName: 'John Smith',
        email: 'owner@example.com',
        loanAmount: 50000
    };

    // POST request
    const postResponse = await request.post(
        '/api/loan-applications',
        {
            data: loanData
        }
    );

    // Validate status code
    expect(postResponse.status()).toBe(201);

    // Capture response body
    const postBody = await postResponse.json();

    // Validate application ID
    expect(postBody.applicationId).toBeTruthy();

    expect(postBody.status).toBe('SUBMITTED');

    // Dynamic application ID
    const applicationId = postBody.applicationId;

    console.log('Application ID:', applicationId);

    // GET request
    const getResponse = await request.get(
        `/api/loan-applications/${applicationId}`
    );

    // Validate GET response
    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();

    // Validate business details
    expect(getBody.applicationId).toBe(applicationId);

    expect(getBody.businessName).toBe(loanData.businessName);

    expect(getBody.ownerName).toBe(loanData.ownerName);

    expect(getBody.loanAmount).toBe(loanData.loanAmount);

    expect(getBody.status).toBe('SUBMITTED');

});