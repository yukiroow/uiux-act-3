import { NavBar } from "../components/NavBar.js";
import { logout } from "../services/authService.js";

export class ProductPage {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
    }

    initializeElements() {
        this.pageContainer = document.createElement("div");
        this.navBar = new NavBar(this);
    }

    setAttributes() {}

    appendElements() {
        this.navBar.appendTo(this.pageContainer);
    }

    render(target) {
        const parent = document.getElementById(target);
        if (parent) {
            parent.append(this.pageContainer);
        } else {
            console.error("Target element not found");
        }
    }

    unload() {
        this.pageContainer.remove();
    }
}
