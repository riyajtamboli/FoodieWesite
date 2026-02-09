document.addEventListener("DOMContentLoaded", function () {
    const button = document.querySelector(".login-btn");

    const nameInput = document.querySelector(".name input");
    const emailInput = document.querySelector(".email input");
    const mobileInput = document.querySelector(".mobile input");
    const passwordInputs = document.querySelectorAll(".password input");
    const passwordInput = passwordInputs[0];
    const confirmPasswordInput = passwordInputs[1];

    button.addEventListener("click", function (e) {
        e.preventDefault();

        let name = nameInput.value.trim();
        let email = emailInput.value.trim();
        let mobile = mobileInput.value.trim();
        let password = passwordInput.value.trim();
        let confirmPassword = confirmPasswordInput.value.trim();

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let mobilePattern = /^[0-9]{10}$/;

        if (name === "") {
            alert("Please enter your full name");
            nameInput.focus();
            return;
        }

        if (email === "") {
            alert("Please enter your email");
            emailInput.focus();
            return;
        }

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address");
            emailInput.focus();
            return;
        }

        if (mobile === "") {
            alert("Please enter your mobile number");
            mobileInput.focus();
            return;
        }

        if (!mobilePattern.test(mobile)) {
            alert("Please enter a valid 10-digit mobile number");
            mobileInput.focus();
            return;
        }

        if (password === "") {
            alert("Please enter a password");
            passwordInput.focus();
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters long");
            passwordInput.focus();
            return;
        }

        if (confirmPassword === "") {
            alert("Please confirm your password");
            confirmPasswordInput.focus();
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match");
            confirmPasswordInput.focus();
            return;
        }

        alert("Signup successful!");
    });
});
