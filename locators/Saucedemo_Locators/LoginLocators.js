export const LoginLocators=(page)=>({

    usernamInput:page.getByRole('textbox',{name:'Username'}),
    passwordInput:page.locator('#password'),
    Submitbutton:page.locator('#login-button')

})