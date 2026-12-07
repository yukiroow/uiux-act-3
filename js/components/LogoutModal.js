export class LogoutModal {
    constructor(callback, onCancel) {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
        this.callback = callback;
        this.onCancel = onCancel;
    }

    initializeElements() {
        this.modalPanel = document.createElement("div");
        this.headerPair = document.createElement("div");
        this.actionsContainer = document.createElement("div");
        this.contentContainer = document.createElement("div");

        this.logOutLabel = document.createElement("p");
        this.content = document.createElement("p");

        this.xButton = document.createElement("button");
        this.cancelButton = document.createElement("button");
        this.confirmButton = document.createElement("button");
    }

    setAttributes() {
        this.modalPanel.classList.add("modal-panel");
        this.headerPair.classList.add("header-pair");
        this.actionsContainer.classList.add("actions");
        this.contentContainer.classList.add("content");

        this.logOutLabel.textContent = "Log out";
        this.xButton.textContent = "X";
        this.content.textContent = "Are you sure you want to log out?";
        this.cancelButton.textContent = "Cancel";
        this.confirmButton.textContent = "Confirm";

        this.cancelButton.classList.add("cancel-button");
        this.confirmButton.classList.add("confirm-button");
    }

    appendElements() {
        this.headerPair.append(this.logOutLabel, this.xButton);
        this.contentContainer.append(this.content);
        this.actionsContainer.append(this.cancelButton, this.confirmButton);
        this.modalPanel.append(
            this.headerPair,
            this.contentContainer,
            this.actionsContainer,
        );
    }

    setEvents() {
        this.xButton.addEventListener("click", () => {
            this.onCancel();
        });

        this.cancelButton.addEventListener("click", () => {
            this.onCancel();
        });

        this.confirmButton.addEventListener("click", () => {
            this.callback();
            this.onCancel();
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
