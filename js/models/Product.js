export class Product {
    constructor({
        id = null,
        title = "",
        description = "",
        brand = "",
        price = "",
        thumbnail = "",
    } = {}) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.brand = brand;
        this.price = price;
        this.thumbnail = thumbnail;
    }

    static fromApi(data = {}) {
        return new Product({
            id: data.id ?? null,
            title: data.title ?? "",
            description: data.description ?? "",
            brand: data.brand ?? "",
            price: data.price ?? "",
            thumbnail: data.thumbnail ?? "",
        });
    }

    validate() {
        const fieldErrors = {};
        const title = this.title.trim();
        const price = Number(this.price);

        if (!title) {
            fieldErrors.title = "Enter a product title";
        } else if (title.length < 3) {
            fieldErrors.title = "Title must be at least 3 characters";
        }

        if (String(this.price).trim() === "") {
            fieldErrors.price = "Enter a product price";
        } else if (!Number.isFinite(price) || price <= 0) {
            fieldErrors.price = "Price must be a number greater than 0";
        }

        return {
            isValid: Object.keys(fieldErrors).length === 0,
            fieldErrors,
        };
    }

    toPayload() {
        return {
            title: this.title.trim(),
            description: this.description.trim(),
            brand: this.brand.trim(),
            price: Number(this.price),
        };
    }
}
