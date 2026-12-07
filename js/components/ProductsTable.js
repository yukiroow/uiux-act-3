export class ProductsTable {
    constructor(productsPage) {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
        this.parentContainer = productsPage;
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

        this.productRows = [];
    }

    setAttributes() {

        this.tableContainer.classList.add("table-container");

        this.headerPair.classList.add("header-pair");

        this.tableHeader.textContent = "Products";

        this.addItemButton.textContent = "Add item";
        this.addItemButton.type = "button";

        this.displayInfo.textContent = "Displaying 1-10 of 30";

        this.innerContainer.classList.add("inner-container");

        this.pageControl.classList.add("page-control");

        this.previousButton.textContent = "Previous";
        this.previousButton.type = "button";
        this.previousButton.disabled = true;

        this.nextButton.textContent = "Next";
        this.nextButton.type = "button";
    }

    createProductRow() {
        const row = document.createElement("tr");

        const imageCell = document.createElement("td");
        const titleCell = document.createElement("td");
        const descriptionCell = document.createElement("td");
        const brandCell = document.createElement("td");
        const priceCell = document.createElement("td");

        const productImage = document.createElement("img");

        productImage.src = "";
        productImage.alt = "";

        imageCell.append(productImage);

        titleCell.textContent = "Title";
        descriptionCell.textContent = "Description";
        brandCell.textContent = "Brand";
        priceCell.textContent = "Price";

        row.append(imageCell, titleCell, descriptionCell, brandCell, priceCell);

        return row;
    }

    appendElements() {


        this.headerPair.append(this.tableHeader, this.addItemButton);

        for (let i = 0; i < 11; i++) {
            const row = this.createProductRow();

            this.productRows.push(row);
            this.tableBody.append(row);
        }

        this.tableElement.append(this.tableBody);
        this.innerContainer.append(this.tableElement);

        this.pageControl.append(this.previousButton, this.nextButton);

        this.tableContainer.append(
            this.headerPair,
            this.displayInfo,
            this.innerContainer,
            this.pageControl,
        );
    }

    setEvents() {
        this.logoutButton.addEventListener("click", () => {
            // Implement logout functionality here.
        });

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
