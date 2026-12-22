import { test, expect} from '@playwright/test'

test('End to end testing', async ({page})=>{

    await page.goto('https://automationpracticehubapp.netlify.app/')
    await page.getByRole('textbox', {name:'username'}).fill('Admin')
    await page.getByPlaceholder('Hello@123').fill('Hello@123')
    await page.getByRole('button',{name:'Show password'}).click()
    await page.getByText('Sign In',{exact:true}).click()
    await page.getByText('Basic Elements',{exact:true}).first().waitFor()
    await page.locator('#nav-basic-elements').click()

    await page.getByRole('textbox',{name:'First Name'}).fill('agadam bagadam')
    await page.getByRole('textbox', {name:'Last Name'}).fill('jamiya miliya')

    await page.getByRole('button', {name:'Submit',exact:true}).click()
    await expect(page.locator('#button-alert')).toHaveText('Form submitted successfully!')

    // await page.getByRole('radio',{name:'Male',exact:true}).check()

    const radio = page.getByRole('radio',{name:'Male',exact:true})
    if(await radio.isChecked()){
        console.log('male radio is already checked');
    }
    else{
        await radio.check()
    }
    await expect(page.locator('#radio-selection')).toContainText('Selected: male')

    const checkbox= ['Terms and Conditions','Newsletter Subscription','Product Updates']

    for (const i of checkbox){
        await page.getByRole('checkbox',{name:i}).check()
    }

    const allcntry = await page.locator('#country-dropdown option').allTextContents()
    // console.log(allcntry);

    if(allcntry.includes('India')){
        await page.getByTestId('country-dropdown').selectOption({label:'India'})
        // console.log('India is selected');       
    }
    await expect(page.getByTestId('country-dropdown')).toHaveValue('india')

    await page.getByText('Select skills...').click()

    const skills = ['JavaScript','TypeScript','Playwright','Selenium','Cypress']

    for(const i of skills){
        await page.getByRole('option',{name:i}).click()
    }
    for(const a of skills){
        await expect(page.getByRole('option',{name:a})).toHaveAttribute('aria-selected','true')
    }

    await page.getByRole('textbox',{name:'Search Framework'}).fill('react')

   await page.getByRole('listbox',{name:'Framework options'}).getByRole('option').first().waitFor()
    
    const allavlskills = await page.getByRole('listbox',{name:'Framework options'}).getByRole('option').allTextContents()

    console.log(allavlskills);

    if(allavlskills.includes('React')){
        await page.getByRole('option',{name:'React',exact:true}).click()
        console.log('react has been selected');
    }

    expect(page.getByRole('textbox',{name:'Search Framework'})).toHaveAttribute('value', 'React')
         
    



    





     await page.waitForTimeout(7000)

})