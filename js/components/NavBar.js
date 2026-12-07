import { logout } from "../services/authService.js";
import { showLogoutModal } from "../utils/modalUtil.js";
import { getLoggedUsername } from "../utils/storageUtil.js";
import { renderPage } from "../utils/viewUtil.js";
import { LoginPage } from "../pages/LoginPage.js";

export class NavBar {
    constructor(productsPage) {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
        this.parentContainer = productsPage;
    }

    initializeElements() {
        this.navElement = document.createElement("nav");
        this.logoImage = document.createElement("img");
        this.brandHeader = document.createElement("h1");
        this.logoutButton = document.createElement("button");
    }

    setAttributes() {
        this.navElement.classList.add("nav-container");

        this.logoImage.src = "assets/favicon.png";
        this.logoImage.alt = "Fich Logo";

        this.brandHeader.textContent = getLoggedUsername();

        this.logoutButton.textContent = "Log out";
        this.logoutButton.type = "button";
    }

    appendElements() {
        this.navElement.append(
            this.logoImage,
            this.brandHeader,
            this.logoutButton,
        );
    }

    setEvents() {
        this.logoutButton.addEventListener("click", () => {
            showLogoutModal(() => {
                logout();
                renderPage(new LoginPage(), this.parentContainer);
            });
        });
    }

    appendTo(parent) {
        if (parent) {
            parent.append(this.navElement);
        } else {
            console.error("Target element not found");
        }
    }
}
