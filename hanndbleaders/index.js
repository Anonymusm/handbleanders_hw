import { products } from "./data";
import template from "./template.hbs";

const markup = template(products);
document.body.innerHTML = markup;
