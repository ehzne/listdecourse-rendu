const itemForm = document.querySelector(".item-form");
const itemInput = document.querySelector("#item-input");
const itemCount = document.querySelector(".item-count");
const ul = document.querySelector(".shopping-list");
const clearButton = document.querySelector(".clear-button");


itemForm.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log(itemInput.value);

   if (itemInput.value === '') {
    return;
}
  const li = document.createElement("li");
    li.textContent = itemInput.value;
    ul.appendChild(li);
    itemInput.value = "";
    // updateCount();
});

//  const inputvalue = document.querySelector("#item-input");
