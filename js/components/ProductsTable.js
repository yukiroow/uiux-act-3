import { fetchProducts } from "../services/api.js";

export class ProductsTable {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
        this.pageNo = 0;
    }

    initializeElements() {
        this.tableContainer = document.createElement("div");
        this.headerPair = document.createElement("div");
        this.tableHeader = document.createElement("h2");
        this.addItemButton = document.createElement("button");

        this.displayInfo = document.createElement("p");
        this.innerContainer = document.createElement("div");

        this.tableElement = document.createElement("table");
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

        this.displayInfo.textContent = `Displaying ${this.pageNo}-${this.pageNo * 10} of 30`;

        this.innerContainer.classList.add("inner-container");

        this.pageControl.classList.add("page-control");

        this.previousButton.textContent = "Previous";
        this.previousButton.type = "button";
        this.previousButton.disabled = true;

        this.nextButton.textContent = "Next";
        this.nextButton.type = "button";
    }

    showSpinner() {
        const backdrop = document.createElement("div");
        const spinner = document.createElementNS("div");
    }

    createProductRow(image, title, description, brand, price) {
        const row = document.createElement("tr");

        const imageCell = document.createElement("td");
        const titleCell = document.createElement("td");
        const descriptionCell = document.createElement("td");
        const brandCell = document.createElement("td");
        const priceCell = document.createElement("td");

        const productImage = document.createElement("img");

        productImage.src = image
            ? image
            : "https://demofree.sirv.com/nope-nothere.jpg";
        productImage.alt = "Product Image";

        imageCell.append(productImage);

        titleCell.textContent = title;
        descriptionCell.textContent = description;
        brandCell.textContent = brand;
        priceCell.textContent = price;

        row.append(imageCell, titleCell, descriptionCell, brandCell, priceCell);

        return row;
    }

    fetchItems = async () => {
        this.pageNo += 1;
        const productList = await fetchProducts(this.pageNo);
        for (const product of productList) {
            const currRow = this.createProductRow(
                product.thumbnail,
                product.title,
                product.description,
                product.brand,
                product.price,
            );

            this.tableBody.append(currRow);
        }
    };

    appendElements() {
        this.headerPair.append(this.tableHeader, this.addItemButton);

        this.fetchItems().then(() => {
            this.tableElement.append(this.tableBody);
            this.innerContainer.append(this.tableElement);

            this.pageControl.append(this.previousButton, this.nextButton);

            this.tableContainer.append(
                this.headerPair,
                this.displayInfo,
                this.innerContainer,
                this.pageControl,
            );
        });
    }

    setEvents() {
        this.addItemButton.addEventListener("click", () => {
            // Implement add product functionality here.
        });

        this.previousButton.addEventListener("click", () => {
            // Implement previous page functionality here.
        });

        this.nextButton.addEventListener("click", () => {
            // Implement next page functionality here.
        });
    }

    appendTo(parent) {
        if (parent) {
            parent.append(this.navElement, this.tableContainer);
        } else {
            console.error("Target element not found");
        }
    }
}
