import { register } from "../services/authService.js";
import { PasswordField } from "./PasswordField.js";
import { TextInputField } from "./TextInputField.js";

export class RegisterForm {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.formElement = document.createElement("form");
        this.brandPairContainer = document.createElement("div");
        this.fieldsContainer = document.createElement("div");

        this.brandPairHeader = document.createElement("h1");
        this.brandPairImage = document.createElement("img");

        this.usernameField = new TextInputField(
            "username",
            "Username",
            "Enter your username",
        );
        this.passwordField = new PasswordField();
        this.confirmPasswordField = new PasswordField(true);

        this.registerButton = document.createElement("button");
    }

    setAttributes() {
        this.formElement.id = "register-form";
        this.formElement.classList.add("form");

        this.brandPairContainer.classList.add("brand-pair");

        this.fieldsContainer.id = "register-form-fields";
        this.fieldsContainer.classList.add("fields");

        this.brandPairHeader.textContent = "Register";
        this.brandPairImage.src = "../../assets/favicon.png";
        this.brandPairImage.alt = "Fich Logo";

        this.registerButton.type = "submit";
        this.registerButton.textContent = "Register";
    }

    appendElements() {
        this.brandPairContainer.append(this.brandPairHeader);
        this.brandPairContainer.append(this.brandPairImage);

        this.usernameField.appendTo(this.fieldsContainer);
        this.passwordField.appendTo(this.fieldsContainer);
        this.confirmPasswordField.appendTo(this.fieldsContainer);

        this.formElement.append(this.brandPairContainer);
        this.formElement.append(this.fieldsContainer);
        this.formElement.append(this.registerButton);
    }

    validateInputs(username, password, confirmPassword) {
        let hasError = false;

        if (!username) {
            this.usernameField.setToErrorState();
            hasError = true;
        } else {
            this.usernameField.resetState();
        }

        if (!password) {
            this.passwordField.setToErrorState();
            hasError = true;
        } else {
            this.passwordField.resetState();
        }

        if(password !== confirmPassword)

        return hasError;
    }

    setEvents() {
        this.formElement.addEventListener("submit", async (event) => {
            event.preventDefault();

            const usernameInput = this.usernameField.getValue();
            const passwordInput = this.passwordField.getValue();

            const hasError = this.validateInputs(usernameInput, passwordInput);

            if (hasError && !this.errorMessage) {
                this.errorMessage = document.createElement("p");
                this.errorMessage.textContent = "Please enter your credentials";
                this.errorMessage.classList.add("error-message");

                this.fieldsContainer.prepend(this.errorMessage);
            } else if (!hasError && this.errorMessage) {
                this.errorMessage.remove();
                this.errorMessage = null;
            }

            if (hasError) {
                return;
            }

            const registerSuccess = await register({
                username: usernameInput,
                password: passwordInput,
            });

            if (registerSuccess) alert("WOW GRAPE!");
            else alert("BADDD");
        });
    }

    appendTo(parent) {
        if (parent) {
            parent.append(this.formElement);
        } else {
            console.error("Target element not found");
        }
    }
}
