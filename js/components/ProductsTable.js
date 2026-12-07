import { fetchProducts, ITEMS_PER_PAGE } from "../services/api.js";
import { showAddProductModal } from "../utils/modalUtil.js";

const FALLBACK_IMAGE = "https://demofree.sirv.com/nope-nothere.jpg";
const NOT_AVAILABLE = "—";
const COLUMNS = ["Image", "Title", "Description", "Brand", "Price"];

const priceFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
});

export class ProductsTable {
    constructor() {
        this.pageNo = 0;
        this.total = 0;
        this.products = [];
        this.isLoading = false;

        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
        this.loadPage();
    }

    initializeElements() {
        this.tableContainer = document.createElement("div");
        this.headerPair = document.createElement("div");
        this.tableHeader = document.createElement("h2");
        this.addItemButton = document.createElement("button");

        this.displayInfo = document.createElement("p");

        this.innerContainer = document.createElement("div");
        this.spinnerContainer = document.createElement("div");
        this.spinner = document.createElement("div");

        this.statusContainer = document.createElement("div");
        this.statusMessage = document.createElement("p");
        this.retryButton = document.createElement("button");

        this.tableElement = document.createElement("table");
        this.tableHead = document.createElement("thead");
        this.tableBody = document.createElement("tbody");

        this.pageControl = document.createElement("div");
        this.previousButton = document.createElement("button");
        this.nextButton = document.createElement("button");
    }

    setAttributes() {
        this.tableContainer.classList.add("table-container");

        this.headerPair.classList.add("header-pair");

        this.tableHeader.textContent = "Products";

        this.addItemButton.textContent = "Add item";
        this.addItemButton.type = "button";

        this.displayInfo.textContent = "Loading products...";

        this.innerContainer.classList.add("inner-container");

        this.spinnerContainer.classList.add("spinner-container");
        this.spinnerContainer.hidden = true;
        this.spinner.classList.add("spinner");

        this.statusContainer.classList.add("status-container");
        this.statusContainer.hidden = true;
        this.statusMessage.classList.add("status-message");
        this.retryButton.type = "button";
        this.retryButton.textContent = "Try again";
        this.retryButton.hidden = true;

        this.pageControl.classList.add("page-control");

        this.previousButton.textContent = "Previous";
        this.previousButton.type = "button";
        this.previousButton.disabled = true;

        this.nextButton.textContent = "Next";
        this.nextButton.type = "button";
        this.nextButton.disabled = true;
    }

    appendElements() {
        this.headerPair.append(this.tableHeader, this.addItemButton);

        this.spinnerContainer.append(this.spinner);
        this.statusContainer.append(this.statusMessage, this.retryButton);

        this.tableHead.append(this.createHeaderRow());
        this.tableElement.append(this.tableHead, this.tableBody);

        this.innerContainer.append(
            this.spinnerContainer,
            this.statusContainer,
            this.tableElement,
        );

        this.pageControl.append(this.previousButton, this.nextButton);

        this.tableContainer.append(
            this.headerPair,
            this.displayInfo,
            this.innerContainer,
            this.pageControl,
        );
    }

    createHeaderRow() {
        const headerRow = document.createElement("tr");

        for (const column of COLUMNS) {
            const headerCell = document.createElement("th");
            headerCell.scope = "col";
            headerCell.textContent = column;
            headerRow.append(headerCell);
        }

        return headerRow;
    }

    createProductRow({ thumbnail, title, description, brand, price }) {
        const row = document.createElement("tr");

        const imageCell = document.createElement("td");
        const titleCell = document.createElement("td");
        const descriptionCell = document.createElement("td");
        const brandCell = document.createElement("td");
        const priceCell = document.createElement("td");

        const productImage = document.createElement("img");
        productImage.src = thumbnail ? thumbnail : FALLBACK_IMAGE;
        productImage.alt = title ? `${title} thumbnail` : "Product image";
        productImage.loading = "lazy";

        imageCell.append(productImage);

        const descriptionText = document.createElement("div");
        descriptionText.classList.add("description-text");
        descriptionText.textContent = description ? description : NOT_AVAILABLE;

        titleCell.textContent = title ? title : NOT_AVAILABLE;
        descriptionCell.append(descriptionText);
        descriptionCell.title = description ? description : "";
        brandCell.textContent = brand ? brand : NOT_AVAILABLE;
        priceCell.textContent = Number.isFinite(price)
            ? priceFormatter.format(price)
            : NOT_AVAILABLE;

        row.append(imageCell, titleCell, descriptionCell, brandCell, priceCell);

        return row;
    }

    setEvents() {
        this.addItemButton.addEventListener("click", () => {
            showAddProductModal((product) => {
                this.insertProduct(product);
            });
        });

        this.previousButton.addEventListener("click", () => {
            this.goToPage(this.pageNo - 1);
        });

        this.nextButton.addEventListener("click", () => {
            this.goToPage(this.pageNo + 1);
        });

        this.retryButton.addEventListener("click", () => {
            this.loadPage();
        });
    }

    goToPage(pageNo) {
        const lastPageNo = Math.max(
            0,
            Math.ceil(this.total / ITEMS_PER_PAGE) - 1,
        );

        if (this.isLoading || pageNo < 0 || pageNo > lastPageNo) {
            return;
        }

        this.pageNo = pageNo;
        this.loadPage();
    }

    async loadPage() {
        this.isLoading = true;
        this.showSpinner();
        this.updateControls();

        try {
            const { products, total } = await fetchProducts(this.pageNo);

            this.products = products;
            this.total = total;
            this.renderRows(this.products);

            if (products.length === 0) {
                this.showStatus("No products to display.");
            }
        } catch (error) {
            console.error(error);
            this.showStatus(
                "Unable to load products. Please try again.",
                true,
            );
        } finally {
            this.isLoading = false;
            this.hideSpinner();
            this.updateControls();
            this.updateDisplayInfo();
        }
    }

    renderRows(products) {
        this.tableBody.replaceChildren();
        this.hideStatus();

        const rows = document.createDocumentFragment();

        for (const product of products) {
            rows.append(this.createProductRow(product));
        }

        this.tableBody.append(rows);
    }

    insertProduct(product) {
        this.products = [product, ...this.products].slice(0, ITEMS_PER_PAGE);
        this.total += 1;

        this.renderRows(this.products);
        this.updateDisplayInfo();
        this.updateControls();

        this.innerContainer.scrollTop = 0;
    }

    showSpinner() {
        this.tableElement.hidden = true;
        this.statusContainer.hidden = true;
        this.spinnerContainer.hidden = false;
    }

    hideSpinner() {
        this.spinnerContainer.hidden = true;
    }

    showStatus(message, canRetry = false) {
        this.statusMessage.textContent = message;
        this.retryButton.hidden = !canRetry;
        this.statusContainer.hidden = false;
        this.tableElement.hidden = true;
    }

    hideStatus() {
        this.statusContainer.hidden = true;
        this.tableElement.hidden = false;
    }

    updateDisplayInfo() {
        if (this.isLoading) {
            return;
        }

        const start = this.total === 0 ? 0 : this.pageNo * ITEMS_PER_PAGE + 1;
        const end = Math.min(
            this.pageNo * ITEMS_PER_PAGE + ITEMS_PER_PAGE,
            this.total,
        );

        this.displayInfo.textContent = `Displaying ${start}-${end} of ${this.total}`;
    }

    updateControls() {
        const lastPageNo = Math.max(
            0,
            Math.ceil(this.total / ITEMS_PER_PAGE) - 1,
        );

        this.previousButton.disabled = this.isLoading || this.pageNo === 0;
        this.nextButton.disabled = this.isLoading || this.pageNo >= lastPageNo;
    }

    appendTo(parent) {
        if (parent) {
            parent.append(this.tableContainer);
        } else {
            console.error("Target element not found");
        }
    }
}
