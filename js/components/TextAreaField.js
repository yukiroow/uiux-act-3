export class TextAreaField {
    constructor(id, name, placeholder, options = {}) {
        this.options = options;
        this.initializeElements();
        this.setAttributes(id, name, placeholder);
        this.appendElements();
    }

    initializeElements() {
        this.fieldContainer = document.createElement("div");
        this.label = document.createElement("label");
        this.inputField = document.createElement("textarea");
    }

    setAttributes(id, name, placeholder) {
        const { rows = 3, maxLength } = this.options;

        this.fieldContainer.classList.add("input-pair");

        this.label.htmlFor = id;
        this.label.textContent = name;

        this.inputField.name = id;
        this.inputField.id = id;
        this.inputField.placeholder = placeholder;
        this.inputField.rows = rows;

        if (maxLength) {
            this.inputField.maxLength = maxLength;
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
