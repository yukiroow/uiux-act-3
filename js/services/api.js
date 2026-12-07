import { Product } from "../models/Product.js";

export const ITEMS_PER_PAGE = 10;

const API_URL = "https://dummyjson.com";
const FIELDS = ["title", "description", "price", "brand", "thumbnail"];

export const fetchProducts = async (pageNo) => {
    const skipCount = pageNo * ITEMS_PER_PAGE;
    const fieldsQuery = FIELDS.join(",");
    const url = `${API_URL}/products?limit=${ITEMS_PER_PAGE}&skip=${skipCount}&select=${fieldsQuery}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Failed to fetch products (HTTP ${response.status})`);
    }

    const data = await response.json();

    return {
        products: data.products.map(Product.fromApi),
        total: data.total ?? 0,
    };
};

export const addProduct = async (product) => {
    const response = await fetch(`${API_URL}/products/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product.toPayload()),
    });

    if (!response.ok) {
        throw new Error(`Failed to add product (HTTP ${response.status})`);
    }

    const data = await response.json();

    return Product.fromApi(data);
};
