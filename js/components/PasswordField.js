export class PasswordField {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.fieldContainer = document.createElement("div");
        this.passwordContainer = document.createElement("div");
        this.label = document.createElement("label");
        this.inputField = document.createElement("input");
        this.showButton = document.createElement("button");
    }

    setAttributes() {
        this.fieldContainer.classList.add("input-pair");

        this.passwordContainer.classList.add("password-field");

        this.label.htmlFor = "password";
        this.label.textContent = "Password";

        this.inputField.id = "password";
        this.inputField.type = "password";
        this.inputField.name = "password";
        this.inputField.placeholder = "Enter your password";

        this.showButton.textContent = "Show";
    }

    appendElements() {
        this.passwordContainer.append(this.inputField);
        this.passwordContainer.append(this.showButton);

        this.fieldContainer.append(this.label);
        this.fieldContainer.append(this.passwordContainer);
    }

    setEvents() {
        this.showButton.addEventListener("click", () => {
            const isVisible = this.inputField.type === "text";

            this.inputField.type = isVisible ? "password" : "text";
            this.showButton.textContent = isVisible ? "Show" : "Hide";
        });

        this.inputField.addEventListener("beforeinput", (e) => {
            if (e.data && /[^a-zA-Z0-9]/.test(e.data)) {
                e.preventDefault();
            }
        });
    }

    setToErrorState() {
        this.fieldContainer.classList.add("error-state");
    }

    resetState() {
        this.fieldContainer.classList.remove("error-state");
    }

    getValue() {
        return this.inputField.value;
    }

    appendTo(parent) {
        if (parent) {
            parent.append(this.fieldContainer);
        } else {
            console.error("Target element not found");
        }
    }
}
