import { Product } from "../models/Product.js";
import { addProduct } from "../services/api.js";
import { TextAreaField } from "./TextAreaField.js";
import { TextInputField } from "./TextInputField.js";

export class AddProductModal {
    constructor(onCreated, onCancel) {
        this.onCreated = onCreated;
        this.onCancel = onCancel;
        this.fieldErrorElements = [];
        this.generalError = null;
        this.isSubmitting = false;

        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.modalPanel = document.createElement("div");
        this.headerPair = document.createElement("div");
        this.formElement = document.createElement("form");
        this.fieldsContainer = document.createElement("div");
        this.actionsContainer = document.createElement("div");

        this.modalLabel = document.createElement("p");
        this.xButton = document.createElement("button");

        this.titleField = new TextInputField(
            "title",
            "Title",
            "Enter product title",
            {
                maxLength: 60,
                allowSpaces: true,
            },
        );
        this.descriptionField = new TextAreaField(
            "description",
            "Description",
            "Enter product description",
            {
                maxLength: 500,
                rows: 3,
            },
        );
        this.brandField = new TextInputField(
            "brand",
            "Brand",
            "Enter product brand",
            {
                maxLength: 40,
                allowSpaces: true,
            },
        );
        this.priceField = new TextInputField(
            "price",
            "Price",
            "Enter product price",
            {
                type: "number",
                min: 0.01,
                step: "0.01",
                unrestricted: true,
            },
        );

        this.cancelButton = document.createElement("button");
        this.submitButton = document.createElement("button");
    }

    setAttributes() {
        this.modalPanel.classList.add("modal-panel", "product-modal");

        this.headerPair.classList.add("header-pair");
        this.formElement.classList.add("product-form");
        this.fieldsContainer.classList.add("fields");
        this.actionsContainer.classList.add("actions");

        this.modalLabel.textContent = "Add item";

        this.xButton.type = "button";
        this.xButton.textContent = "X";
        this.xButton.classList.add("close-button");

        this.cancelButton.type = "button";
        this.cancelButton.textContent = "Cancel";
        this.cancelButton.classList.add("cancel-button");

        this.submitButton.type = "submit";
        this.submitButton.textContent = "Add item";
        this.submitButton.classList.add("primary-button");
    }

    appendElements() {
        this.headerPair.append(this.modalLabel, this.xButton);

        this.titleField.appendTo(this.fieldsContainer);
        this.descriptionField.appendTo(this.fieldsContainer);
        this.brandField.appendTo(this.fieldsContainer);
        this.priceField.appendTo(this.fieldsContainer);

        this.actionsContainer.append(this.cancelButton, this.submitButton);

        this.formElement.append(this.fieldsContainer, this.actionsContainer);
        this.modalPanel.append(this.headerPair, this.formElement);
    }

    clearErrors() {
        for (const errorElement of this.fieldErrorElements) {
            errorElement.remove();
        }

        this.fieldErrorElements = [];

        if (this.generalError) {
            this.generalError.remove();
            this.generalError = null;
        }

        this.titleField.resetState();
        this.descriptionField.resetState();
        this.brandField.resetState();
        this.priceField.resetState();
    }

    showFieldError(field, message) {
        field.setToErrorState();

        const errorElement = document.createElement("p");
        errorElement.classList.add("error-message");
        errorElement.textContent = message;

        field.addChild(errorElement);
        this.fieldErrorElements.push(errorElement);
    }

    showGeneralError(message) {
        if (!this.generalError) {
            this.generalError = document.createElement("p");
            this.generalError.classList.add("error-message");
            this.fieldsContainer.prepend(this.generalError);
        }

        this.generalError.textContent = message;
    }

    async submitProduct() {
        this.clearErrors();

        const product = new Product({
            title: this.titleField.getValue(),
            description: this.descriptionField.getValue(),
            brand: this.brandField.getValue(),
            price: this.priceField.getValue(),
        });

        const { isValid, fieldErrors } = product.validate();

        if (!isValid) {
            if (fieldErrors.title) {
                this.showFieldError(this.titleField, fieldErrors.title);
            }

            if (fieldErrors.price) {
                this.showFieldError(this.priceField, fieldErrors.price);
            }

            return;
        }

        try {
            this.isSubmitting = true;
            this.submitButton.disabled = true;

            const createdProduct = await addProduct(product);

            this.onCreated(createdProduct);
            this.onCancel();
        } catch (error) {
            console.error(error);
            this.showGeneralError("Unable to add the item. Please try again.");
        } finally {
            this.isSubmitting = false;
            this.submitButton.disabled = false;
        }
    }

    setEvents() {
        this.xButton.addEventListener("click", () => {
            this.onCancel();
        });

        this.cancelButton.addEventListener("click", () => {
            this.onCancel();
        });

        this.formElement.addEventListener("submit", (event) => {
            event.preventDefault();

            if (this.isSubmitting) {
                return;
            }

            this.submitProduct();
        });
    }

    appendTo(parent) {
        if (parent) {
            parent.append(this.modalPanel);
        } else {
            console.error("Target element not found");
        }
    }
}
