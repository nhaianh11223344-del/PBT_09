const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const confirmInput = document.getElementById("confirmInput");
const phoneInput = document.getElementById("phoneInput");
const submitBtn = document.getElementById("submitBtn");

const nameMsg = document.getElementById("nameMsg");
const emailMsg = document.getElementById("emailMsg");
const passwordMsg = document.getElementById("passwordMsg");
const confirmMsg = document.getElementById("confirmMsg");
const phoneMsg = document.getElementById("phoneMsg");
const strengthBar = document.getElementById("strengthBar");

const modal = document.getElementById("successModal");
const summary = document.getElementById("summary");
const closeModal = document.getElementById("closeModal");

function validateName() {
    const value = nameInput.value.trim();
    if (value.length < 2 || value.length > 50) {
        nameMsg.textContent = "Name must be 2-50 chars";
        return false;
    }
    nameMsg.textContent = "";
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(value)) {
        emailMsg.textContent = "Invalid email";
        return false;
    }
    emailMsg.textContent = "";
    return true;
}

function passwordStrength(value) {
    const hasLetters = /[a-zA-Z]/.test(value);
    const hasUpper = /[A-Z]/.test(value);
    const hasLower = /[a-z]/.test(value);
    const hasNumber = /\d/.test(value);
    const hasSpecial = /[^a-zA-Z0-9]/.test(value);

    if (value.length < 8) return "weak";
    if (hasLetters && hasNumber && !(hasUpper && hasLower && hasSpecial)) return "medium";
    if (hasUpper && hasLower && hasNumber && hasSpecial) return "strong";
    return "weak";
}

function validatePassword() {
    const value = passwordInput.value;
    const strength = passwordStrength(value);

    if (strength === "weak") {
        strengthBar.style.width = "33%";
        strengthBar.style.background = "#ef4444";
        passwordMsg.textContent = "Weak password";
        return false;
    }
    if (strength === "medium") {
        strengthBar.style.width = "66%";
        strengthBar.style.background = "#f59e0b";
        passwordMsg.textContent = "Medium strength";
        return true;
    }
    strengthBar.style.width = "100%";
    strengthBar.style.background = "#22c55e";
    passwordMsg.textContent = "Strong password";
    return true;
}

function validateConfirm() {
    if (confirmInput.value !== passwordInput.value || !confirmInput.value) {
        confirmMsg.textContent = "Passwords do not match";
        return false;
    }
    confirmMsg.textContent = "";
    return true;
}

function formatPhone(value) {
    const digits = value.replace(/\D/g, "").slice(0, 10);
    const parts = [];
    if (digits.length > 0) parts.push(digits.slice(0, 4));
    if (digits.length >= 5) parts.push(digits.slice(4, 7));
    if (digits.length >= 8) parts.push(digits.slice(7, 10));
    return parts.join("-");
}

function validatePhone() {
    const value = phoneInput.value.replace(/\D/g, "");
    if (value.length !== 10) {
        phoneMsg.textContent = "Phone must be 10 digits";
        return false;
    }
    phoneMsg.textContent = "";
    return true;
}

function updateSubmit() {
    const isValid = validateName() && validateEmail() && validatePassword() && validateConfirm() && validatePhone();
    submitBtn.disabled = !isValid;
}

nameInput.addEventListener("input", () => {
    validateName();
    updateSubmit();
});

emailInput.addEventListener("input", () => {
    validateEmail();
    updateSubmit();
});

passwordInput.addEventListener("input", () => {
    validatePassword();
    validateConfirm();
    updateSubmit();
});

confirmInput.addEventListener("input", () => {
    validateConfirm();
    updateSubmit();
});

phoneInput.addEventListener("input", () => {
    phoneInput.value = formatPhone(phoneInput.value);
    validatePhone();
    updateSubmit();
});

const form = document.getElementById("registerForm");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    updateSubmit();
    if (submitBtn.disabled) return;

    summary.textContent =
        "Name: " + nameInput.value + "\n" +
        "Email: " + emailInput.value + "\n" +
        "Phone: " + phoneInput.value;

    modal.classList.remove("hidden");
});

closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
});
