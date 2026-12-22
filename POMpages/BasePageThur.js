export class BasePageMonday{

    constructor(page){
        this.page=page
    }

    async retry(action,errorMsg,retries=3){
        for(let i=0;i<retries;i++){
            try{
                await action()
                return
            }catch(error){
                if(i===retries-1){
                    await this.page.screenshot({
                        path:`Error-${Date.now()}.png`,
                        fullPage:true
                    })
                    throw new Error(`${errorMsg}: ${error.message}`)
                }
                     
            }
                    await new Promise(res=> setTimeout(res,500))  

        }

    }

    async navigation(url){
        try{
            await this.page.goto(url,{waitUntil:'domcontentloaded'})
        }catch(error){
            console.error(`Navigation failed on ${url}`);
        }

    }

    

    



}