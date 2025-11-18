// Contact Form Handler
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Validation du formulaire
        if (!validateForm()) {
            return;
        }
        
        // Get form data
        const formData = {
            nom: document.getElementById('nom').value.trim(),
            entreprise: document.getElementById('entreprise').value.trim(),
            email: document.getElementById('email').value.trim(),
            telephone: document.getElementById('telephone').value.trim(),
            sujet: document.getElementById('sujet').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value.trim()
        };
        
        // Disable submit button and show loading state
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Envoi en cours...</span> <i class="fas fa-spinner fa-spin"></i>';
        
        try {
            // Send data to server
            const response = await fetch('/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                // Show success message
                showMessage(result.message, 'success');
                
                // Reset form
                contactForm.reset();
                
                // Re-enable form fields
                resetFormValidation();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            } else {
                throw new Error(result.message || 'Une erreur est survenue lors de l\'envoi du message');
            }
        } catch (error) {
            // Show error message
            showMessage('Une erreur est survenue lors de l\'envoi du message. Veuillez réessayer ou nous contacter directement.', 'error');
            console.error('Erreur:', error);
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    });
    
    // Form validation on blur
    const requiredFields = contactForm.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        field.addEventListener('blur', () => {
            validateField(field);
        });
        
        field.addEventListener('input', () => {
            clearFieldError(field);
        });
    });
    
    // Email validation spécifique
    const emailField = document.getElementById('email');
    if (emailField) {
        emailField.addEventListener('blur', () => {
            validateEmail(emailField);
        });
    }
    
    // Phone validation spécifique
    const phoneField = document.getElementById('telephone');
    if (phoneField) {
        phoneField.addEventListener('blur', () => {
            validatePhone(phoneField);
        });
    }
}

// Functions de validation
function validateForm() {
    let isValid = true;
    const requiredFields = contactForm.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    // Validation spécifique email
    const emailField = document.getElementById('email');
    if (emailField && !validateEmail(emailField)) {
        isValid = false;
    }
    
    // Validation spécifique téléphone
    const phoneField = document.getElementById('telephone');
    if (phoneField && !validatePhone(phoneField)) {
        isValid = false;
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    if (!value) {
        showFieldError(field, 'Ce champ est obligatoire');
        isValid = false;
    }
    
    return isValid;
}

function validateEmail(emailField) {
    const email = emailField.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let isValid = true;
    
    if (!email) {
        showFieldError(emailField, 'L\'email est obligatoire');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        showFieldError(emailField, 'Veuillez entrer une adresse email valide');
        isValid = false;
    } else {
        clearFieldError(emailField);
    }
    
    return isValid;
}

function validatePhone(phoneField) {
    const phone = phoneField.value.trim();
    const phoneRegex = /^(\+226|00226)?[0-9]{8}$/;
    let isValid = true;
    
    if (!phone) {
        showFieldError(phoneField, 'Le téléphone est obligatoire');
        isValid = false;
    } else if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
        showFieldError(phoneField, 'Veuillez entrer un numéro de téléphone valide');
        isValid = false;
    } else {
        clearFieldError(phoneField);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    // Remove existing error
    clearFieldError(field);
    
    // Add error class to field
    field.classList.add('error');
    
    // Create error message element
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.style.color = 'var(--error-color)';
    errorElement.style.fontSize = '0.85rem';
    errorElement.style.marginTop = '0.25rem';
    errorElement.textContent = message;
    
    // Insert after field
    field.parentNode.appendChild(errorElement);
}

function clearFieldError(field) {
    field.classList.remove('error');
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

function resetFormValidation() {
    const fields = contactForm.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
    fields.forEach(field => {
        clearFieldError(field);
        field.classList.remove('error');
    });
}

function showMessage(message, type) {
    formMessage.className = `form-message ${type}`;
    formMessage.textContent = message;
    formMessage.style.display = 'block';
    
    // Scroll to message
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Gestion des URLs avec paramètres pré-remplis
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const sujet = urlParams.get('sujet');
    
    if (sujet && document.getElementById('sujet')) {
        document.getElementById('sujet').value = sujet;
    }
});

// Amélioration UX pour les sélecteurs
document.querySelectorAll('select').forEach(select => {
    select.addEventListener('focus', function() {
        this.style.borderColor = 'var(--primary-color)';
        this.style.boxShadow = '0 0 0 3px rgba(0, 102, 204, 0.1)';
    });
    
    select.addEventListener('blur', function() {
        this.style.borderColor = this.value ? 'var(--success-color)' : 'var(--border-color)';
        this.style.boxShadow = 'none';
    });
});

// Auto-format du téléphone
const phoneInput = document.getElementById('telephone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        // Format for Burkina Faso numbers
        if (value.startsWith('226')) {
            value = value.substring(3);
        }
        
        if (value.length > 0) {
            value = value.match(/.{1,2}/g).join(' ');
        }
        
        e.target.value = value;
    });
}

// Confirmation avant de quitter si le formulaire est modifié
let formModified = false;

contactForm?.addEventListener('input', () => {
    formModified = true;
});

window.addEventListener('beforeunload', (e) => {
    if (formModified) {
        e.preventDefault();
        e.returnValue = 'Vous avez des modifications non enregistrées. Êtes-vous sûr de vouloir quitter ?';
    }
});

contactForm?.addEventListener('submit', () => {
    formModified = false;
});