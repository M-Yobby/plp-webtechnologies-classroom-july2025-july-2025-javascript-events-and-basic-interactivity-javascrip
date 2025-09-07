/**
 * Interactive Web Page JavaScript
 * This file contains all JavaScript functionality for the interactive elements
 */

// ========== DARK MODE TOGGLE ========== //

// Get dark mode toggle button
const darkModeToggle = document.getElementById('darkModeToggle');
let isDarkMode = false;

// Add click event listener to toggle button
darkModeToggle.addEventListener('click', () => {
    // Toggle dark mode state
    isDarkMode = !isDarkMode;
    
    // Toggle dark mode class on body
    document.body.classList.toggle('dark-mode', isDarkMode);
    
    // Update button text based on current mode
    darkModeToggle.textContent = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
    
    // Store user preference in localStorage
    localStorage.setItem('darkMode', isDarkMode);
});

// Check for saved dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️ Light Mode';
    isDarkMode = true;
}

// ========== EVENT HANDLING EXAMPLES ========== //

// Click Event Example
const clickBox = document.getElementById('clickBox');
clickBox.addEventListener('click', () => {
    alert('You clicked the box! This is a click event in action.');
});

// Mouseover Event Example
const mouseoverBox = document.getElementById('mouseoverBox');
mouseoverBox.addEventListener('mouseover', () => {
    mouseoverBox.style.backgroundColor = '#e0f7fa';
});

mouseoverBox.addEventListener('mouseout', () => {
    mouseoverBox.style.backgroundColor = '';
});

// Keypress Event Example
const keypressBox = document.getElementById('keypressBox');
const lastKey = document.getElementById('lastKey');

document.addEventListener('keydown', (event) => {
    lastKey.textContent = `Last key: ${event.key}`;
});

// Double Click Event Example
const doubleClickBox = document.getElementById('doubleClickBox');
doubleClickBox.addEventListener('dblclick', () => {
    doubleClickBox.classList.toggle('enlarged');
    if (doubleClickBox.classList.contains('enlarged')) {
        doubleClickBox.style.transform = 'scale(1.1)';
        doubleClickBox.style.transition = 'transform 0.3s ease';
    } else {
        doubleClickBox.style.transform = 'scale(1)';
    }
});

// ========== INTERACTIVE ELEMENTS ========== //

// Counter Game
const counterValue = document.getElementById('counterValue');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');

let count = 0;

// Increment button functionality
incrementBtn.addEventListener('click', () => {
    count++;
    counterValue.textContent = count;
});

// Decrement button functionality
decrementBtn.addEventListener('click', () => {
    if (count > 0) {
        count--;
        counterValue.textContent = count;
    }
});

// Reset button functionality
resetBtn.addEventListener('click', () => {
    count = 0;
    counterValue.textContent = count;
});

// FAQ Section
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});

// Tabbed Interface
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and panes
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanes.forEach(pane => pane.classList.remove('active'));
        
        // Add active class to current button and pane
        button.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// Dropdown Menu
const dropdownBtn = document.querySelector('.dropdown-btn');
const dropdownContent = document.querySelector('.dropdown-content');
const selectedOption = document.getElementById('selectedOption');

dropdownContent.querySelectorAll('a').forEach(option => {
    option.addEventListener('click', (e) => {
        e.preventDefault();
        const value = option.getAttribute('data-value');
        selectedOption.textContent = `Selected: ${value}`;
        dropdownBtn.textContent = `${option.textContent} ▾`;
        dropdownContent.style.display = 'none';
    });
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.matches('.dropdown-btn')) {
        dropdownContent.style.display = 'none';
    }
});

// ========== FORM VALIDATION ========== //

// Get form elements
const validationForm = document.getElementById('validationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const formSuccess = document.getElementById('formSuccess');

// Real-time validation as user types
nameInput.addEventListener('input', () => {
    validateName();
});

emailInput.addEventListener('input', () => {
    validateEmail();
});

passwordInput.addEventListener('input', () => {
    validatePassword();
});

confirmPasswordInput.addEventListener('input', () => {
    validateConfirmPassword();
});

// Name validation function
function validateName() {
    const name = nameInput.value.trim();
    
    if (name === '') {
        nameError.textContent = 'Name is required';
        return false;
    } else if (name.length < 2) {
        nameError.textContent = 'Name must be at least 2 characters';
        return false;
    } else {
        nameError.textContent = '';
        return true;
    }
}

// Email validation function
function validateEmail() {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        emailError.textContent = 'Email is required';
        return false;
    } else if (!emailRegex.test(email)) {
        emailError.textContent = 'Please enter a valid email address';
        return false;
    } else {
        emailError.textContent = '';
        return true;
    }
}

// Password validation function
function validatePassword() {
    const password = passwordInput.value;
    
    if (password === '') {
        passwordError.textContent = 'Password is required';
        return false;
    } else if (password.length < 8) {
        passwordError.textContent = 'Password must be at least 8 characters';
        return false;
    } else {
        passwordError.textContent = '';
        return true;
    }
}

// Confirm password validation function
function validateConfirmPassword() {
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    if (confirmPassword === '') {
        confirmPasswordError.textContent = 'Please confirm your password';
        return false;
    } else if (password !== confirmPassword) {
        confirmPasswordError.textContent = 'Passwords do not match';
        return false;
    } else {
        confirmPasswordError.textContent = '';
        return true;
    }
}

// Form submission handler
validationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    
    // If all fields are valid
    if (isNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
        formSuccess.textContent = 'Form submitted successfully!';
        
        // Reset form
        validationForm.reset();
        
        // Clear error messages
        nameError.textContent = '';
        emailError.textContent = '';
        passwordError.textContent = '';
        confirmPasswordError.textContent = '';
        
        // Clear success message after 3 seconds
        setTimeout(() => {
            formSuccess.textContent = '';
        }, 3000);
    }
});