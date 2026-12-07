import { AddProductModal } from "../components/AddProductModal.js";
import { LogoutModal } from "../components/LogoutModal.js";

const showModal = (createModal) => {
    const modalBackdrop = document.createElement("div");
    modalBackdrop.classList.add("modal-background");

    const close = () => {
        modalBackdrop.remove();
    };

    createModal(close).appendTo(modalBackdrop);
    document.body.append(modalBackdrop);
};

export const showLogoutModal = (callback) => {
    showModal((close) => new LogoutModal(callback, close));
};

export const showAddProductModal = (onCreated) => {
    showModal((close) => new AddProductModal(onCreated, close));
};
