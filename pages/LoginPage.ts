import { Page } from "@playwright/test";
export class LoginPage {
    constructor(private page: Page) {}

    async acessar () {
        await this.page.goto('https://www.saucedemo.com/');
}

async fazerLogin (usuario: string, senha: string) {
await this.page.fill('#user-name', usuario);
await this.page.fill('#password', senha);     
await this.page.click('#login-button');
}

get mensagemErro() {
    return this.page.locator('h3[data-test="error"]');
}
}