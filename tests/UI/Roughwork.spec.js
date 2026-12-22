import { test, expect } from '@playwright/test'

test('Roughwork test for saucedemo validation', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click()

    // await page.getByRole('button', { name: 'Open Menu' }).click()
    // await page.getByRole('link', { name: 'About' }).click()
    // await page.goBack()
    // await page.getByRole('button', { name: 'Open Menu' }).click()
    // await page.getByRole('button', { name: 'Logout' }).click()

    await page.locator('.inventory_item').first().waitFor()
    const allprd = await page.locator('.inventory_item').all()
    // console.log(allprd);

    const requireprd= ['Sauce Labs Backpack','Sauce Labs Bike Light','Sauce Labs Bolt T-Shirt']

    for(let i of allprd){
        const text= await i.locator('.inventory_item_name ').innerText()

        if(requireprd.includes(text)){
            await i.getByRole('button',{name:'Add to cart'}).click()
        }


    }

    // await page.waitForTimeout(3000)
    



})