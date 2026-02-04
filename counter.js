// build a counter application . the count starts from 0 and increases by 1
// everytime someone clicks on the increase button and decrease by when someone
// clicks on the decrease button
let count = 0;

const counterElement = document.getElementById("counter");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");

increaseBtn.addEventListener("click", () => {
  count++;
  counterElement.innerText = count;
});

decreaseBtn.addEventListener("click", () => {
  count--;
  counterElement.innerText = count;
});
