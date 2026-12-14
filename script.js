
// ===================================
// PASSWORDLAB - PASSWORD ANALYZER
// ===================================

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

const strengthText = document.getElementById("strengthText");
const strengthFill = document.getElementById("strengthFill");
const scoreText = document.getElementById("scoreText");

// Security checklist elements
const lengthCheck = document.getElementById("lengthCheck");
const uppercaseCheck = document.getElementById("uppercaseCheck");
const lowercaseCheck = document.getElementById("lowercaseCheck");
const numberCheck = document.getElementById("numberCheck");
const specialCheck = document.getElementById("specialCheck");

// ===================================
// PASSWORD VISIBILITY
// ===================================

togglePassword.addEventListener("click", () => {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }

});

// ===================================
// SECURITY CHECK FUNCTION
// ===================================

function updateCheck(element, condition, message) {

    if (condition) {
        element.textContent = "✓ " + message;
        element.style.color = "#4ade80";
    } else {
        element.textContent = "✕ " + message;
        element.style.color = "#94a3b8";
    }

}

// ===================================
// PASSWORD ANALYSIS
// ===================================

function analyzePassword() {

    const password = passwordInput.value;

    if (password.length === 0) {

        strengthText.textContent = "Not tested";
        strengthText.style.color = "#94a3b8";

        strengthFill.style.width = "0%";

        scoreText.textContent =
            "Enter a password to see your score.";

        updateCheck(lengthCheck, false, "At least 12 characters");
        updateCheck(uppercaseCheck, false, "Contains uppercase letters");
        updateCheck(lowercaseCheck, false, "Contains lowercase letters");
        updateCheck(numberCheck, false, "Contains numbers");
        updateCheck(specialCheck, false, "Contains special characters");

        return;
    }

    // Security requirements

    const hasLength = password.length >= 12;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    // Update checklist

    updateCheck(lengthCheck, hasLength, "At least 12 characters");
    updateCheck(uppercaseCheck, hasUppercase, "Contains uppercase letters");
    updateCheck(lowercaseCheck, hasLowercase, "Contains lowercase letters");
    updateCheck(numberCheck, hasNumber, "Contains numbers");
    updateCheck(specialCheck, hasSpecial, "Contains special characters");

    // Calculate score

    let score = 0;

    if (password.length >= 8) score += 15;
    if (hasLength) score += 15;
    if (hasUppercase) score += 15;
    if (hasLowercase) score += 15;
    if (hasNumber) score += 15;
    if (hasSpecial) score += 15;

    if (password.length >= 16) score += 10;

    // Detect common weak patterns

    const commonPasswords = [
        "password",
        "123456",
        "qwerty",
        "admin",
        "letmein"
    ];

    const isCommon = commonPasswords.includes(
        password.toLowerCase()
    );

    const hasRepeatedCharacters = /(.)\1{3,}/.test(password);

    const hasSequence =
        /(?:0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|qwer)/i
        .test(password);

    if (isCommon) score = Math.min(score, 10);

    if (hasRepeatedCharacters || hasSequence) {
        score = Math.max(0, score - 15);
    }

    // Keep score between 0 and 100

    score = Math.max(0, Math.min(score, 100));

    // Display score

    strengthFill.style.width = score + "%";

    scoreText.textContent = "Password score: " + score + "/100";

    // Determine strength

    let strength = "";
    let color = "";

    if (score < 30) {
        strength = "Weak";
        color = "#ef4444";
    } else if (score < 60) {
        strength = "Fair";
        color = "#f97316";
    } else if (score < 80) {
        strength = "Good";
        color = "#eab308";
    } else {
        strength = "Strong";
        color = "#4ade80";
    }

    strengthText.textContent = strength;
    strengthText.style.color = color;
    strengthFill.style.background = color;

}

// ===================================
// LIVE PASSWORD ANALYSIS
// ===================================

passwordInput.addEventListener("input", analyzePassword);
