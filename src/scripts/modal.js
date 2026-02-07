export function modalInit() {
  const openModalButton = document.querySelector("#open-modal");
  const closeModalButton = document.querySelector("#close-modal");
  const modal = document.querySelector(".modal");

  if (!openModalButton || !closeModalButton || !modal) return;

  const switchModal = () => {
    const isVisible = modal.style.display === "block";
    modal.style.display = isVisible ? "none" : "block";
  };

  const closeModal = () => {
    modal.style.display = "none";
  };

  openModalButton.addEventListener("click", switchModal);
  closeModalButton.addEventListener("click", closeModal);

  window.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}
