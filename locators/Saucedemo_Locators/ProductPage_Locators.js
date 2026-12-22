export const ProductPageLocators = (page)=>({

    OpenMenuButton: page.getByRole('button', { name: 'Open Menu' }),
    AboutLink : page.getByRole('link', { name: 'About' }),
    LogoutLink : page.getByRole('button', { name: 'Logout' }),
    allproductInventory:page.locator('.inventory_item'),
    ProductNames :'.inventory_item_name ',
    AddtoCart : page.getByRole('button',{name:'Add to cart'})

    

})