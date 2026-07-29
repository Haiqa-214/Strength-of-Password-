let message = document.getElementById("message");
let password = document.getElementById("password");
let submitBtn = document.getElementById("submitBtn");
let strength = document.getElementById("strength");
let name = document.getElementById("name");
submitBtn.addEventListener("click", function () {
  if (name.value === "" || password.value === "") {
    alert("All fields are required");
  }
});
password.addEventListener("input", () => {
  if (password.value.length === 0) {
    message.style.display = "none";
    password.style.borderColor = "#ccc";
    return;
  }

  message.style.display = "block";
  if (password.value.length < 4) {
    strength.innerHTML = "weak";
    message.style.color = "red";
    password.style.borderColor = "red";
  } else if (password.value.length >= 4 && password.value.length < 8) {
    strength.innerHTML = "medium";
    message.style.color = "blue";
    password.style.borderColor = "blue";
  } else if (password.value.length >= 8) {
    strength.innerHTML = "strong";
    message.style.color = "green";
    password.style.borderColor = "green";
  }
});
