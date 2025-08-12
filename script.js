const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const messageCount = document.getElementById('messageCount');

const submitBtn = document.getElementById('submitBtn');
const clearBtn = document.getElementById('clearBtn');

const successMessage = document.getElementById('successMessage');

// Updated regex for basic email format
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|net|org|in)$/i;
// Allowed domains list
const allowedDomains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com"];

// --- Load saved draft from Local Storage ---
const savedData = JSON.parse(localStorage.getItem("contactFormData"));
if (savedData) {
  nameInput.value = savedData.name || "";
  emailInput.value = savedData.email || "";
  messageInput.value = savedData.message || "";
  updateCharCount();
}

// Save draft whenever user types
[nameInput, emailInput, messageInput].forEach(input => {
  input.addEventListener("input", () => {
    const formData = {
      name: nameInput.value,
      email: emailInput.value,
      message: messageInput.value
    };
    localStorage.setItem("contactFormData", JSON.stringify(formData));
  });
});

// Validation functions for each field
function validateName() {
  const value = nameInput.value.trim();
  if (!value) {
    nameError.textContent = 'Please enter your name.';
    nameInput.classList.add('error', 'shake');
    setTimeout(() => nameInput.classList.remove('shake'), 300);
    return false;
  }
  nameError.textContent = '';
  nameInput.classList.remove('error');
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!value) {
    emailError.textContent = 'Please enter your email.';
    emailInput.classList.add('error', 'shake');
    setTimeout(() => emailInput.classList.remove('shake'), 300);
    return false;
  }
  if (!emailRegex.test(value)) {
    emailError.textContent = 'Please enter a valid email address ending with .com, .net, .org, or .in.';
    emailInput.classList.add('error', 'shake');
    setTimeout(() => emailInput.classList.remove('shake'), 300);
    return false;
  }
  const domainPart = value.split('@')[1]?.toLowerCase();
  if (!allowedDomains.includes(domainPart)) {
    emailError.textContent = `Only emails from ${allowedDomains.join(", ")} are allowed.`;
    emailInput.classList.add('error', 'shake');
    setTimeout(() => emailInput.classList.remove('shake'), 300);
    return false;
  }
  emailError.textContent = '';
  emailInput.classList.remove('error');
  return true;
}

function validateMessage() {
  const value = messageInput.value.trim();
  if (!value) {
    messageError.textContent = 'Please enter your message.';
    messageInput.classList.add('error', 'shake');
    setTimeout(() => messageInput.classList.remove('shake'), 300);
    return false;
  }
  messageError.textContent = '';
  messageInput.classList.remove('error');
  return true;
}

// Update character count for message
function updateCharCount() {
  const length = messageInput.value.length;
  messageCount.textContent = `${length} / 500 characters`;
}

// Check if form is valid overall to enable/disable submit button
function checkFormValidity() {
  if (validateName() && validateEmail() && validateMessage()) {
    submitBtn.disabled = false;
  } else {
    submitBtn.disabled = true;
  }
}

// Event listeners for real-time validation & updating char count
nameInput.addEventListener('input', () => {
  validateName();
  checkFormValidity();
});

emailInput.addEventListener('input', () => {
  validateEmail();
  checkFormValidity();
});

messageInput.addEventListener('input', () => {
  validateMessage();
  updateCharCount();
  checkFormValidity();
});

messageInput.addEventListener('blur', () => {
  validateMessage();
  checkFormValidity();
});

nameInput.addEventListener('blur', () => {
  validateName();
  checkFormValidity();
});

emailInput.addEventListener('blur', () => {
  validateEmail();
  checkFormValidity();
});

// Form submit handler
form.addEventListener('submit', function(event) {
  event.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isMessageValid = validateMessage();

  if (isNameValid && isEmailValid && isMessageValid) {
    successMessage.classList.add('show');
    successMessage.focus();

    localStorage.removeItem("contactFormData");

    form.reset();
    updateCharCount();
    submitBtn.disabled = true;

    nameInput.classList.remove('error');
    emailInput.classList.remove('error');
    messageInput.classList.remove('error');

    setTimeout(() => {
      successMessage.classList.remove('show');
    }, 4000);
  }
});

// Clear button handler
clearBtn.addEventListener('click', () => {
  form.reset();
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  submitBtn.disabled = true;
  updateCharCount();

  nameInput.classList.remove('error');
  emailInput.classList.remove('error');
  messageInput.classList.remove('error');

  localStorage.removeItem("contactFormData");

  successMessage.classList.remove('show');
});



