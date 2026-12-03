import { fetchProducts } from "./services/apiFetch.js";
import { getUsernames } from "./utils/fileUtil.js";

console.log(await getUsernames());