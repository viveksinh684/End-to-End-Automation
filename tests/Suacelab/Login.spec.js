import{test,expect} from '@playwright/test'
import{LoginPage} from '../../POMpages/Saucedemo/LoginPage'
import{BASE_URL, username,password} from '../../utils/envConfig'

test('Login validation of saucedemo', async ({page})=>{

    const logins= new LoginPage(page)

    await page.goto(BASE_URL)
    await logins.Login(username,password)

    await page.waitForTimeout(3000)



})