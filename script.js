const itemForm = document.querySelector(".item-form");
const itemInput = document.querySelector("#item-input");
const itemCount = document.querySelector(".item-count");
const shoppingList = document.querySelector(".shopping-list");
const clearButton = document.querySelector(".clear-button");


itemForm.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log(itemInput.value);

    if (itemInput.value === '') {
        return;
    }
    const li = document.createElement("li");
    li.textContent = itemInput.value;
    shoppingList.appendChild(li);
    updateCount();
    itemInput.value = "";
    
});

function updateCount() {
  const count = shoppingList.querySelectorAll("li").length;
  const word = count > 1 ? "articles" : "article";
  itemCount.textContent = `${count} ${word}`;
}

clearButton.addEventListener("click", function () {
  shoppingList.textContent = "";
  updateCount();
});
