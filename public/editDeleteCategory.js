const editBtn = document.querySelector('[data-category-buttons="edit"]');
const cancelEditBtn = document.querySelector('[data-category-buttons="cancel-edit"]');
const deleteBtn = document.querySelector('[data-category-buttons="delete"]');
const editDialog = document.querySelector('[data-category-buttons="edit-dialog"]');
const deleteDialog = document.querySelector('[data-category-buttons="delete-dialog"]');
const cancelDeleteBtn = document.querySelector('[data-category-buttons="cancel-delete"]');
const form = editDialog.querySelector("form"); 

function showEdit() {
    editDialog.showModal();
}

function hideEdit() {
    form.reset();
    editDialog.close();
}

function showDelete() {
    deleteDialog.showModal();
};

function hideDelete() {
    deleteDialog.close();
}

editBtn.addEventListener("click", showEdit);
cancelEditBtn.addEventListener("click", hideEdit);
deleteBtn.addEventListener("click", showDelete)
cancelDeleteBtn.addEventListener("click", hideDelete);