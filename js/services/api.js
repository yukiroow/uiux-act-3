const ITEMS_PER_PAGE = 10;
const API_URL = 'https://dummyjson.com'
const FIELDS = ['title', 'description', 'price', 'brand', 'images', 'thumbnail']

export const fetchProducts = async (pageNo) => {
    const skipCount = pageNo * ITEMS_PER_PAGE;
    const fieldsQuery = FIELDS.join(',');

    const itemList = await fetch(`${API_URL}/products?limit=${ITEMS_PER_PAGE}&skip=${0}&select=${fieldsQuery}`)
        .then(response => response.json())
        .then(items => { return items.products });

    return itemList;
}