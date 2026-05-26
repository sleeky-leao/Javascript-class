const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

firstNameInput.addEventListener('input', validateFirstName);
lastNameInput.addEventListener('input', validateLastName);
emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', validatePassword);
confirmPasswordInput.addEventListener('input', validateConfirmPassword);

    function validateFirstName() {
        const firstName = firstNameInput.value.trim();
        if (firstName === '') {
            setError(firstNameInput, 'First name is required');
        } else {
            clearError(firstNameInput);
        }
    }

    function validateLastName() {
        const lastName = lastNameInput.value.trim();
        if (lastName === '') {
            setError(lastNameInput, 'Last name is required');
        } else {
            clearError(lastNameInput);
        }
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            setError(emailInput, 'Email is required');
        } else if (!emailPattern.test(email)) {
            setError(emailInput, 'Please enter a valid email address');
        } else {
            clearError(emailInput);
        }
    }

    function validatePassword() {
        const password = passwordInput.value.trim();
        if (password === '') {
            setError(passwordInput, 'Password is required');
        } else if (password.length < 6) {
            setError(passwordInput, 'Password must be at least 6 characters long');
        } else {
            clearError(passwordInput);
        }
    }

    function validateConfirmPassword() {
        const password = passwordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();
        if (confirmPassword === '') {
            setError(confirmPasswordInput, 'Please confirm your password');
        } else if (confirmPassword !== password) {
            setError(confirmPasswordInput, 'Passwords do not match');
        } else {
            clearError(confirmPasswordInput);
        }
    }

    function setError(input, message) {
        const parent = input.parentElement;
        const label = parent.querySelector('label');
        label.textContent = message;
        label.style.color = '#ff0000';
    }

    function clearError(input) {
        const parent = input.parentElement;
        const label = parent.querySelector('label');
        label.textContent = '';
    }


