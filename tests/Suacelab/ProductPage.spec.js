import { LoginPage } from '../../POMpages/Saucedemo/LoginPage'
import { ProductPage } from '../../POMpages/Saucedemo/ProductPage'
import { BASE_URL, username, password } from '../../utils/envConfig'
import{test, expect} from '@playwright/test'
import{ProductItems} from '../../test-data/ProductItems'



test.describe('Saucedemo app validation',  () => {

    let loginpagee
    let productpagee

    test.beforeEach('Saucedemo login validation', async ({ page }) => {

        loginpagee = new LoginPage(page)
        productpagee = new ProductPage(page)

        await page.goto(BASE_URL)
        await loginpagee.Login(username, password)
    })

    test('ProductPage validation', async ({ page }) => {

        await productpagee.AboutMethod()
        await page.waitForTimeout(3000)

    })

    test('Product Logout validation', async ({ page }) => {
        await productpagee.LogoutMethod()
        await page.waitForTimeout(3000)
    })

    test.only('Add specific product to cart',async({page})=>{
        await productpagee.AddSpecificProductToCart(ProductItems)
        await page.waitForTimeout(3000)

    })

})