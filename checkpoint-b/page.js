
import { items } from "./items.js";

export function renderItems(list) {
  const itemList = document.querySelector("#list");

  itemList.innerHTML = "";

  list.forEach((item) => {
    const li = document.createElement("li");

    li.classList.add("article-card");
    li.textContent = item.name;

    itemList.appendChild(li);
  });
}

export function matching() {
  return items.filter((item) => item.inStock === true);
}

export function start() {
  renderItems(items);

  const button = document.querySelector("#shortlist");

  button.addEventListener("click", () => {
    renderItems(matching());
  });
}





