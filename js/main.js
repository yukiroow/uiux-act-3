import { initAccounts } from "./utils/storageUtil.js";
import { isLoggedin } from "./services/authService.js";
import { LoginPage } from "./pages/LoginPage.js";
import { ProductPage } from "./pages/ProductPage.js";
import { RegisterPage } from "./pages/RegisterPage.js";

function main() {
    const loginPage = new LoginPage();
    const registerPage = new RegisterPage();
    const productPage = new ProductPage();

    if (isLoggedin()) {
        productPage.render("main-container");
    } else {
        registerPage.render("main-container");
    }
}

// initAccounts();
main();
