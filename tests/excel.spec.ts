import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';

const userDataFile = path.join(__dirname, '../data/UserData.xlsx');


test('Login to application', async ({ page }) => {

    const workbook = XLSX.readFile(userDataFile);
    const worksheet = workbook.Sheets["Sheet1"];
    const jsonData = XLSX.utils.sheet_to_json(worksheet);
    console.log(jsonData);
    //const sheetName = workbook.SheetNames[0];


    await page.goto('https://conduit.bondaracademy.com/');
    await page.getByRole('link', { name: 'Sign in' }).click();
    await page.getByRole('textbox', { name: 'Email' }).fill('${jsonData[1].Email}');
    await page.getByRole('textbox', { name: 'Password' }).fill('${jsonData[1].Password}');
    await page.getByRole('button', { name: 'Sign in' }).click();

})
