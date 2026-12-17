// Where our scripts lies

//Script to Manipulate our user invite modul
const inviteUserBtn = document.getElementById("inviteUserBtn");
const inviteUserModal = document.getElementById("inviteUserModal");
const closeModalBtn = document.getElementById("closeModalBtn")
inviteUserBtn.addEventListener("click", () => {
inviteUserModal.showModal();
});
closeModalBtn.addEventListener("click", () => {
inviteUserModal.close();
});
