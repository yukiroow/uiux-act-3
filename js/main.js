import { fetchProducts } from "./services/api.js";
import { LoginPage } from "./pages/LoginPage.js";

function main() {
    const loginPage = new LoginPage();
    loginPage.render("main-container");
}

main();
