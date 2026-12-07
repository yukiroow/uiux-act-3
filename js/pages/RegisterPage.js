import { RegisterForm } from "../components/RegisterForm.js";

export class RegisterPage {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
    }

    initializeElements() {
        this.formContainer = document.createElement("div");
        this.loginForm = new RegisterForm(this);
    }

    setAttributes() {
        this.formContainer.id = "register-form-container";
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
