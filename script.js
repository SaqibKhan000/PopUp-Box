let popUp = document.querySelector(".pop-up");

document.querySelector("#submit-btn").addEventListener("click", () => {
  popUp.classList.add("show-pop-up");
});

document.querySelector("#ok-btn").addEventListener("click", () => {
  popUp.classList.remove("show-pop-up");
});
