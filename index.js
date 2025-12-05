const form = document.getElementById("form");
const shoppingListNameInput = document.getElementById("shoppingListNameInput");
const shoppingListQuantityInput = document.getElementById("shoppingListQuantityInput");
const shoppingListCategoryInput = document.getElementById("shoppingListCategoryInput");
const createBtn = document.getElementById("createBtn");

/// POST
let editMode = false;
let editId = null;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const shoppingListData = {
    name: shoppingListNameInput.value,
    quantity: shoppingListQuantityInput.value,
    category: shoppingListCategoryInput.value,
  };

  let url = "http://localhost:3000/shoppinglist";
  let method = "POST";

  if (editMode && editId) {
    url = `http://localhost:3000/shoppinglist/${editId}`;
    method = "PUT";
  }

  fetch(url, {
    method: method,
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(shoppingListData),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      form.reset();
      shoppingListNameInput.value = "";
      shoppingListQuantityInput.value= "";
      shoppingListCategoryInput.value = "";

      editMode = false;
      editId = null;

      createBtn.textContent = "Create Shopping List";

      fetchDataFromDB();
    });
});

////// get all and render
function fetchDataFromDB() {
  fetch("http://localhost:3000/shoppinglist")
    .then((res) => res.json())
    .then((data) => {
      console.log(data);

      const tableBody = document.getElementById("tableBody");
      tableBody.innerHTML = "";

      if (data.length === 0) {
        const message = document.getElementById("message");
        if (message) message.textContent = "no data found";
        return;
    }

      data.forEach((el, i) => {
        console.log(el);

        const tableRow = document.createElement("tr");
        tableRow.id = `row-${el._id}`;

        const tdNr = document.createElement("td");
        tdNr.textContent = i + 1;

        const tdName = document.createElement("td");
        tdName.textContent = el.name;

        const tdColor = document.createElement("td");
        tdColor.textContent = el.quantity;

        const tdBloom = document.createElement("td");
        tdBloom.textContent = el.category;

        const tdActions = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.textContent = "EDIT";
        editBtn.classList.add("edit");
        editBtn.setAttribute("data-id", el._id);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "DELETE";
        deleteBtn.classList.add("delete");
        deleteBtn.setAttribute("data-id", el._id);

        editBtn.addEventListener("click", () => {
          editShoppingList(el._id);
        });

        deleteBtn.addEventListener("click", () => {
          deleteShoppingList(el._id);
        });

        tdActions.append(editBtn, deleteBtn);
        tableRow.append(tdNr, tdName, tdColor, tdBloom, tdActions);
        tableBody.append(tableRow);
      });
    });
}

//// DELETE
function deleteShoppingList(id) {
  fetch(`http://localhost:3000/shoppinglist/${id}`, {
    method: "DELETE",
  })
    .then((res) => res.json())
    .then(() => {
      fetchDataFromDB();
    });
}

//// EDIT

function editShoppingList(id) {
  fetch(`http://localhost:3000/shoppinglist/${id}`)
    .then((res) => res.json())
    .then((shoppingList) => {
      editMode = true;
      editId = id;

      shoppingListNameInput.value = shoppingList.name;
      shoppingListQuantityInput.value = shoppingList.quantity;
      shoppingListCategoryInput.value = shoppingList.category;

      createBtn.textContent = "UPDATE";
    });
}
fetchDataFromDB();
