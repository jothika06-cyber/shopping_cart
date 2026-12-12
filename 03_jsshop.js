const trigger = document.getElementById("accountTrigger");
const dropdown = document.getElementById("accountDropdown");

trigger.addEventListener("click", () => {
  dropdown.classList.toggle("open");
});