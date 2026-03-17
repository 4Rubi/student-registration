const form = document.querySelector('form');
const email = document.getElementById('email');
const password = document.getElementById('password');

form.addEventListener('submit', (e) => {
  let messages = [];

  // Email Regex validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    messages.push("Please enter a valid email address.");
  }

  // Password length validation
  if (password.value.length < 6) {
    messages.push("Password must be at least 6 characters long.");
  }

  // If there are errors, stop the form and show them
  if (messages.length > 0) {
    e.preventDefault();
    alert(messages.join('\n'));
  }
  e.preventDefault(); 
  alert("Form submitted successfully!");
});