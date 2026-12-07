import { logout } from "../services/authService.js";

export class ProductPage {
    constructor() {
        this.pageContainer = document.createElement("div");
        this.logoutButton = document.createElement("button");
        this.logoutButton.innerText = "LOGOUT";

        this.logoutButton.addEventListener("click", (e) => {
            e.preventDefault();
            logout();
        });

        this.pageContainer.append(this.logoutButton);
    }

    initializeElements() {}

    setAttributes() {}

    appendElements() {}

    render(target) {
        const parent = document.getElementById(target);
        if (parent) {
            parent.append(this.pageContainer);
        } else {
            console.error("Target element not found");
        }
    }
    
    unload() {
        this.formContainer.remove();
    }
}
