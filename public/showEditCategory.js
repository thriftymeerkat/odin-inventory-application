const editBtn = document.querySelector('[data-category-buttons="edit"]');
const cancelEditBtn = document.querySelector('[data-category-buttons="cancel-edit"]');
const deleteBtn = document.querySelector('[data-category-buttons="delete"]');
const editDialog = document.querySelector('[data-category-buttons="dialog"]');
const form = editDialog.querySelector("form"); 

function showEdit(e) {
    editDialog.showModal();
}

function hideEdit(e) {
    form.reset();
    editDialog.close();
}

function showDelete(e) {
    console.log(e);
};

editBtn.addEventListener("click", showEdit);
cancelEditBtn.addEventListener("click", hideEdit);
deleteBtn.addEventListener("click", showDelete)