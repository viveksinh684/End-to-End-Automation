import{LoginLocators} from '../../locators/Saucedemo_Locators/LoginLocators'


export class LoginPage{

    constructor(page){
        this.page=page
        this.loginlocator=LoginLocators(page)
    }


    async Login(username,password){
        await this.loginlocator.usernamInput.fill(username)
        await this.loginlocator.passwordInput.fill(password)
        await this.loginlocator.Submitbutton.click()
    }


}