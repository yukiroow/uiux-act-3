import { LoginForm } from "../components/LoginForm.js";

export class LoginPage {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
    }

    initializeElements() {
        this.formContainer = document.createElement("div");
        this.loginForm = new LoginForm(this);
    }

    setAttributes() {
        this.formContainer.id = "login-form-container";
        this.formContainer.classList.add("form-container");
    }

    appendElements() {
        this.loginForm.appendTo(this.formContainer);
    }

    render(target) {
        const parent = document.getElementById(target);
        if (parent) {
            parent.append(this.formContainer);
        } else {
            console.error("Target element not found");
        }
    }

    unload() {
        this.formContainer.remove();
    }
}
