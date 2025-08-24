describe('Ecommerce Application', () =>
{
    it('Login Fail page', async() => {
        await browser.url("https://rahulshettyacademy.com/loginpagePractise")
        const title = await browser.getTitle()
        console.log(title)
        await expect(browser).toHaveTitleContaining('Rahul Shetty Academy')

        // LOGIN TO THE WEBAPP
        const username = $("input[name='username']")
        const password = $("//input[@type='password']")
        const signInButton = $("#signInBtn")
        
        await username.setValue("rahulshettyacademy")
        await password.setValue("learning")
        await signInButton.click()

       // await browser.pause(6000) 
        await browser.waitUntil(async()=> await $("#signInBtn").getAttribute('value') === 'Sign In', 
        {
            timeout: 5000,
            timeoutMsg: 'Error message is not showing up'
        }) 
        await console.log(await $(".alert-danger").getText())
        // LOCATERS
        // ID: #id
        // CLASS: .className
        // CSS: input[type="something"] === tagname[attribute='value']
        // XPATH: //input[@type='password']
    })
})