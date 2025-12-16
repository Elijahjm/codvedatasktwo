document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const confirmationMsg = document.getElementById('confirmation-msg');
    
    // Select all inputs and attach event listeners
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        // Validation on blur (user leaves the field)
        input.addEventListener('blur', () => validateInput(input.id));
        
        // Validation on input (real-time feedback while typing)
        input.addEventListener('input', () => validateInput(input.id, true)); 
        
        // Better UX: Remove invalid class on focus (as per objectives)
        input.addEventListener('focus', () => {
            input.classList.remove('invalid');
        });
    });

    // Form Submission Handler
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Stop default submission

        if (validateAllInputs()) {
            // Successful Submission Logic
            showSuccess(); // Show modal with confetti
            
            // Show confirmation message
            confirmationMsg.style.display = 'block';
            form.reset(); // Clear the form fields
            
            // Optionally hide confirmation message after a few seconds
            setTimeout(() => {
                confirmationMsg.style.display = 'none';
            }, 5000);
        } else {
            confirmationMsg.style.display = 'none';
        }
    });
});

/**
 * Validates a single input field based on its ID.
 * @param {string} id - The ID of the input element (e.g., 'email').
 * @param {boolean} isRealTime - True if validating on input/key-up.
 * @returns {boolean} - True if the input is valid, false otherwise.
 */
function validateInput(id, isRealTime = false) {
    const input = document.getElementById(id);
    const value = input.value.trim();
    const errorElement = document.getElementById(id + '-error');
    let errorMessage = '';

    // 1. Check for Required Field
    if (value === '') {
        errorMessage = getRequiredMessage(id);
    } 
    // 2. Specific field validations
    else {
        switch (id) {
            case 'name':
                if (value.length < 3) {
                    errorMessage = 'Name must be at least 3 characters long.';
                }
                break;
            case 'email':
                // Simple email regex
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(value)) {
                    errorMessage = 'Please enter a valid email address (e.g., youremail@gmail.com).';
                }
                break;
            case 'phone':
                // Simple pattern for 10-15 digits
                const phonePattern = /^\d{10,15}$/;
                if (!phonePattern.test(value)) {
                    errorMessage = 'Phone number must be 10 to 15 digits.';
                }
                break;
            case 'password':
                // Password Strength Check: Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
                if (value.length < 8) {
                    errorMessage = 'Password must be at least 8 characters long.';
                } else if (!/[A-Z]/.test(value)) {
                    errorMessage = 'Password needs at least one uppercase letter.';
                } else if (!/[a-z]/.test(value)) {
                    errorMessage = 'Password needs at least one lowercase letter.';
                } else if (!/\d/.test(value)) {
                    errorMessage = 'Password needs at least one number.';
                } else if (!/[^A-Za-z0-9]/.test(value)) {
                    errorMessage = 'Password needs at least one special character.';
                }
                
                // For real-time typing, don't show the detailed strength until they blur
                if (isRealTime && errorMessage !== '') {
                    errorElement.innerHTML = `Strength: <span style="color:orange;">Weak</span>`;
                    input.classList.remove('invalid');
                    return false;
                }
                break;
        }
    }

    // Apply or remove visual feedback
    if (errorMessage) {
        input.classList.add('invalid');
        errorElement.textContent = errorMessage;
        return false;
    } else {
        input.classList.remove('invalid');
        errorElement.textContent = '';
        return true;
    }
}

/**
 * Custom required message based on field name for better UX.
 */
function getRequiredMessage(id) {
    switch (id) {
        case 'name': return 'Your full name is required.';
        case 'email': return 'Email address is required to register.';
        case 'phone': return 'A contact number is required.';
        case 'password': return 'A strong password is required.';
        default: return 'This field is required.';
    }
}

/**
 * Validates all form inputs and sets visual feedback.
 * @returns {boolean} - True if ALL inputs are valid.
 */
function validateAllInputs() {
    let allValid = true;
    const inputIds = ['name', 'email', 'phone', 'password'];
    
    // Validate each input and check the result
    inputIds.forEach(id => {
        // If validateInput returns false, allValid will become false.
        // It uses the logical AND to ensure we still validate *all* fields
        // even after the first one fails, setting appropriate CSS/errors.
        if (!validateInput(id)) {
            allValid = false;
        }
    });

    return allValid;
}

// Confetti effect on successful submission



// Function to show the modal and trigger celebration
function showSuccess() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'flex';

    // 1. Fire Confetti
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#48bb78', '#38a169', '#ffffff', '#ffd700']
    });

    // 2. Auto-Close Timer (5000ms = 5 seconds)
    const autoCloseTimer = setTimeout(() => {
        closeModal();
    }, 5000);

    // 3. Clear the timer if the user clicks "Continue" manually
    // This prevents the code from trying to close a modal that's already gone
    document.getElementById('modalOkBtn').onclick = () => {
        clearTimeout(autoCloseTimer);
        closeModal();
    };
}

function closeModal() {
    const modal = document.getElementById('successModal');
    modal.style.opacity = '0'; // Smooth fade out
    setTimeout(() => {
        modal.style.display = 'none';
        modal.style.opacity = '1'; // Reset opacity for next time
    }, 300);
}