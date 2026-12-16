
console.log("Welcome to Lyhour Promotion Service!");

document.querySelectorAll(".service").forEach(item => {
  item.addEventListener("click", () => {
    alert("Contact us on Telegram for this service!");
  });
});
