document.addEventListener("DOMContentLoaded", function () {
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");
  const showRegister = document.getElementById("showRegister");
  const showLogin = document.getElementById("showLogin");

  // Toggle between Register & Login
  showRegister.addEventListener("click", function () {
    registerForm.style.display = "block";
    loginForm.style.display = "none";
    showRegister.classList.add("active");
    showLogin.classList.remove("active");
  });

  showLogin.addEventListener("click", function () {
    registerForm.style.display = "none";
    loginForm.style.display = "block";
    showRegister.classList.remove("active");
    showLogin.classList.add("active");
  });

  // Registration Validation
  document
    .getElementById("registerFormElement")
    .addEventListener("submit", function (e) {
      e.preventDefault();

      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirmPassword").value;

      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      alert("Registration successful!");
    });

  // Login Validation
  document
    .getElementById("loginFormElement")
    .addEventListener("submit", function (e) {
      e.preventDefault();

      const username = document.getElementById("loginUsername").value;
      const password = document.getElementById("loginPassword").value;

      if (username === "admin" && password === "12345678") {
        alert("Login successful!");
      } else {
        alert("Invalid credentials!");
      }
    });
});
