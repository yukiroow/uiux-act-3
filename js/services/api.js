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
        products: data.products ?? [],
        total: data.total ?? 0,
    };
};
