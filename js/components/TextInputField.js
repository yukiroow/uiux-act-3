export class TextInputField {
    constructor(id, name, placeholder) {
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
        this.fieldContainer.classList.add("input-pair");

        this.label.htmlFor = id;
        this.label.textContent = name;

        this.inputField.type = "text";
        this.inputField.name = id;
        this.inputField.id = id;
        this.inputField.placeholder = placeholder;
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
        this.inputField.addEventListener("beforeinput", (e) => {
            if (e.data && /[^a-zA-Z0-9]/.test(e.data)) {
                e.preventDefault();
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
