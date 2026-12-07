export class TextInputField {
    constructor(id, name, placeholder, options = {}) {
        this.options = options;
        this.initializeElements();
        this.setAttributes(id, name, placeholder);
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.fieldContainer = document.createElement("div");
        this.label = document.createElement("label");
        this.inputField = document.createElement("input");
    }

    setAttributes(id, name, placeholder) {
        const { type = "text", maxLength, min, step } = this.options;

        this.fieldContainer.classList.add("input-pair");

        this.label.htmlFor = id;
        this.label.textContent = name;

        this.inputField.type = type;
        this.inputField.name = id;
        this.inputField.id = id;
        this.inputField.placeholder = placeholder;

        if (maxLength) {
            this.inputField.maxLength = maxLength;
        }

        if (min !== undefined) {
            this.inputField.min = min;
        }

        if (step !== undefined) {
            this.inputField.step = step;
        }
    }

    appendElements() {
        this.fieldContainer.append(this.label);
        this.fieldContainer.append(this.inputField);
    }

    setToErrorState() {
        this.fieldContainer.classList.add("error-state");
    }

    resetState() {
        this.fieldContainer.classList.remove("error-state");
    }

    setEvents() {
        const { allowSpaces = false, unrestricted = false } = this.options;

        if (unrestricted) {
            return;
        }

        const blockedPattern = allowSpaces
            ? /[^a-zA-Z0-9 ]/
            : /[^a-zA-Z0-9]/;

        this.inputField.addEventListener("beforeinput", (event) => {
            if (event.data && blockedPattern.test(event.data)) {
                event.preventDefault();
            }
        });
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

    addChild(child) {
        this.fieldContainer.append(child);
    }
}
