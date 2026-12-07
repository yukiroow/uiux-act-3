import { ProductPage } from "../pages/ProductPage.js";
import { RegisterPage } from "../pages/RegisterPage.js";
import { login } from "../services/authService.js";
import { renderPage } from "../utils/viewUtil.js";
import { PasswordField } from "./PasswordField.js";
import { TextInputField } from "./TextInputField.js";

export class LoginForm {
    constructor(loginPage) {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
        this.parentContainer = loginPage;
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

        this.loginButton = document.createElement("button");
        this.registerButton = document.createElement("button");
    }

    setAttributes() {
        this.formElement.id = "login-form";
        this.formElement.classList.add("form");

        this.brandPairContainer.classList.add("brand-pair");

        this.fieldsContainer.id = "login-form-fields";
        this.fieldsContainer.classList.add("fields");

        this.brandPairHeader.textContent = "Login";
        this.brandPairImage.src = "../../assets/favicon.png";
        this.brandPairImage.alt = "Fich Logo";

        this.loginButton.type = "submit";
        this.loginButton.textContent = "Log in";
        this.registerButton.textContent = "Create an account";
    }

    appendElements() {
        this.brandPairContainer.append(this.brandPairHeader);
        this.brandPairContainer.append(this.brandPairImage);

        this.usernameField.appendTo(this.fieldsContainer);
        this.passwordField.appendTo(this.fieldsContainer);

        this.formElement.append(this.brandPairContainer);
        this.formElement.append(this.fieldsContainer);
        this.formElement.append(this.loginButton);
        this.formElement.append(this.registerButton);
    }

    validateInputs(username, password) {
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

            const loginSuccess = await login({
                username: usernameInput,
                password: passwordInput,
            });

            if (loginSuccess) {
                renderPage(new ProductPage(), this.parentContainer);
            } else {
                if (!this.errorMessage) {
                    this.errorMessage = document.createElement("p");
                    this.errorMessage.classList.add("error-message");
                    this.fieldsContainer.prepend(this.errorMessage);
                }
                this.errorMessage.textContent =
                    "Your credentials does not match.";
            }
        });

        this.registerButton.addEventListener("click", (event) => {
            event.preventDefault();

            renderPage(new RegisterPage(), this.parentContainer);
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
