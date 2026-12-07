import { LogoutModal } from "../components/LogoutModal.js";

export const showLogoutModal = (callback) => {
    const modalBackdrop = document.createElement("div");
    modalBackdrop.classList.add("modal-background");
    const logoutModal = new LogoutModal(callback, () => {
        modalBackdrop.remove();
    });
    logoutModal.appendTo(modalBackdrop);
    document.body.append(modalBackdrop);
};
