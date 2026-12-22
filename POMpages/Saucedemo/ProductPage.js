import { ProductPageLocators } from '../../locators/Saucedemo_Locators/ProductPage_Locators'
import{ProductItems} from '../../test-data/ProductItems'

export class ProductPage {

    constructor(page) {
        this.page = page
        this.productlocator = ProductPageLocators(page)
    }

    async AboutMethod() {
        await this.productlocator.OpenMenuButton.click()
        await this.productlocator.AboutLink.click()
    }

    async LogoutMethod() {
        await this.productlocator.OpenMenuButton.click()
        await this.productlocator.LogoutLink.click()

    }

    async AddSpecificProductToCart(ProductItems){
        await this.productlocator.allproductInventory.first().waitFor()
        const allprd= await this.productlocator.allproductInventory.all()

        for(let i of allprd){
            const text= await i.locator(this.productlocator.ProductNames).innerText()

            if(ProductItems.includes(text)){
                await i.getByRole('button',{name:'Add to cart'}).click()
            }
        }


    }


}

