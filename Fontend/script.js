// Afficher / masquer mot de passe
function togglePassword(id, element) {
    const input = document.getElementById(id);
    const icon = element.querySelector("i");

    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}

// Validation mot de passe en temps réel
document.getElementById("registerForm").addEventListener("submit", function(e) {

    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm_password").value;
    const error = document.getElementById("passwordError");

    if (password !== confirmPassword) {
        e.preventDefault();
        error.textContent = "Les mots de passe ne correspondent pas.";
        error.style.color = "yellow";
    }
});