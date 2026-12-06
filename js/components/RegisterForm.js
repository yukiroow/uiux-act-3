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

        this.errorMessage = null;
        this.usernameErrorMessage = null;
        this.passwordErrorMessage = null;
        this.confirmErrorMessage = null;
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
        this.brandPairContainer.append(
            this.brandPairHeader,
            this.brandPairImage,
        );

        this.usernameField.appendTo(this.fieldsContainer);
        this.passwordField.appendTo(this.fieldsContainer);
        this.confirmPasswordField.appendTo(this.fieldsContainer);

        this.formElement.append(
            this.brandPairContainer,
            this.fieldsContainer,
            this.registerButton,
        );
    }

    removeError(error) {
        if (error) {
            error.remove();
        }
    }

    clearErrors() {
        this.removeError(this.errorMessage);
        this.removeError(this.usernameErrorMessage);
        this.removeError(this.passwordErrorMessage);
        this.removeError(this.confirmErrorMessage);

        this.errorMessage = null;
        this.usernameErrorMessage = null;
        this.passwordErrorMessage = null;
        this.confirmErrorMessage = null;
    }

    initGeneralError(message) {
        this.errorMessage = document.createElement("p");
        this.errorMessage.textContent = message;
        this.errorMessage.classList.add("error-message");

        this.fieldsContainer.prepend(this.errorMessage);
    }

    initUsernameError(message) {
        this.usernameErrorMessage = document.createElement("p");
        this.usernameErrorMessage.classList.add("error-message");
        this.usernameErrorMessage.textContent = message;

        this.usernameField.addChild(this.usernameErrorMessage);
    }

    initPasswordError(message) {
        this.passwordErrorMessage = document.createElement("p");
        this.passwordErrorMessage.classList.add("error-message");
        this.passwordErrorMessage.textContent = message;

        this.passwordField.addChild(this.passwordErrorMessage);
    }

    initConfirmError(message) {
        this.confirmErrorMessage = document.createElement("p");
        this.confirmErrorMessage.classList.add("error-message");
        this.confirmErrorMessage.textContent = message;

        this.confirmPasswordField.addChild(this.confirmErrorMessage);
    }

    validateInputs(username, password, confirmPassword) {
        this.clearErrors();

        this.usernameField.resetState();
        this.passwordField.resetState();
        this.confirmPasswordField.resetState();

        let hasError = false;

        if (!username) {
            this.usernameField.setToErrorState();
            this.initUsernameError("Enter your username");
            hasError = true;
        }

        if (!password) {
            this.passwordField.setToErrorState();
            this.initPasswordError("Enter your password");
            hasError = true;
        }

        if (!confirmPassword) {
            this.confirmPasswordField.setToErrorState();
            this.initConfirmError("Re-enter your password");
            hasError = true;
        }

        if (password && confirmPassword && password !== confirmPassword) {
            this.passwordField.setToErrorState();
            this.confirmPasswordField.setToErrorState();

            this.initPasswordError("Passwords must match!");
            this.initConfirmError("Passwords must match!");

            hasError = true;
        }

        return hasError;
    }

    setEvents() {
        this.formElement.addEventListener("submit", async (event) => {
            event.preventDefault();

            const usernameInput = this.usernameField.getValue();
            const passwordInput = this.passwordField.getValue();
            const confirmPasswordInput = this.confirmPasswordField.getValue();

            const hasError = this.validateInputs(
                usernameInput,
                passwordInput,
                confirmPasswordInput,
            );

            if (hasError) {
                return;
            }

            try {
                this.registerButton.disabled = true;

                const registerResult = await register({
                    username: usernameInput,
                    password: passwordInput,
                });

                if (!registerResult.success) {
                    this.initGeneralError(
                        registerResult.errorMessages?.[0] ||
                            "Registration failed. Please try again.",
                    );
                    return;
                }
            } catch (error) {
                this.initGeneralError(
                    "Something went wrong. Please try again.",
                );
            } finally {
                this.registerButton.disabled = false;
            }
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
