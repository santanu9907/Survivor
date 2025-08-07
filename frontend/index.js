var signInBtn = document.getElementById("signin-btn");
var signUpBtn = document.getElementById("signup-btn");
var footer_container = document.getElementById("footer-container");

if (signInBtn) {
  signInBtn.addEventListener("click", () => {
    window.location.href = "signin.html";
  });
}

if (signUpBtn) {
  signUpBtn.addEventListener("click", () => {
    window.location.href = "signup.html";
  });
}

fetch("footer.html")
  .then((res) => res.text())
  .then((data) => {
    document.getElementById("footer_container").innerHTML = data;
  })
  .catch((error) => console.error("Error loading the footer:", error));
