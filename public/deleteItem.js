const deleteItemBtns = document.querySelectorAll('[data-delete-item]');
const cancelDeleteItemBtns = document.querySelectorAll(`[data-cancel-delete-item]`);

function showDeleteDialog(e) {
    const itemId = e.currentTarget.dataset.deleteItem;
    const deleteDialog = document.querySelector(`[data-item-${itemId}-buttons="delete"]`);
    deleteDialog.showModal();
}

function hideDeleteDialog(e) {
    const itemId = e.currentTarget.dataset.cancelDeleteItem;
    const deleteDialog = document.querySelector(`[data-item-${itemId}-buttons="delete"]`);
    deleteDialog.close();
}

deleteItemBtns.forEach(btn => {
    btn.addEventListener('click', showDeleteDialog);
});

cancelDeleteItemBtns.forEach(btn => {
    btn.addEventListener('click', hideDeleteDialog);
})