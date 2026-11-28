/*Navigasi*/

document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('#nav-list a');
  const currentPage = location.pathname.split('/').pop();

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === currentPage || (currentPage === '' && link.getAttribute('href') === 'index.html')) {
      link.classList.add('active');
    }
  });
});

/* Validasi Event Register */

document.getElementById('registration-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    document.getElementById('name-error').textContent = '';
    document.getElementById('email-error').textContent = '';
    document.getElementById('date-error').textContent = '';
    document.getElementById('gender-error').textContent = '';
    document.getElementById('terms-error').textContent = '';

    let isValid = true;

    const fullName = document.getElementById('full-name').value.trim();
    if (fullName === '') {
      document.getElementById('name-error').textContent = 'Full name is required.';
      isValid = false;
    }

    const email = document.getElementById('email').value.trim();
    if (email === '' || !email.includes('@') || !email.includes('.')) {
      document.getElementById('email-error').textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    const birthDate = document.getElementById('birth-date').value;
    if (birthDate === '') {
      document.getElementById('date-error').textContent = 'Birth date is required.';
      isValid = false;
    }

    const genderSelected = document.querySelector('input[name="gender"]:checked');
    if (!genderSelected) {
      document.getElementById('gender-error').textContent = 'Please select your gender.';
      isValid = false;
    }

    const termsChecked = document.getElementById('terms').checked;
    if (!termsChecked) {
      document.getElementById('terms-error').textContent = 'You must agree to the terms and conditions.';
      isValid = false;
    }

    if (isValid) {
      alert('Registration successful!');
    }
  });

  /* Product Details */

  document.getElementById('add-to-cart').addEventListener('click', function() {
    const quantity = document.getElementById('quantity').value;
    alert(`Added ${quantity} item(s) to your cart!`);
  });

  document.getElementById('order-now').addEventListener('click', function() {
    const quantity = document.getElementById('quantity').value;
    alert(`You have ordered ${quantity} item(s)!`);
    // Here you can add code to redirect to the checkout page or process the order
  });