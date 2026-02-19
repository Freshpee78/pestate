// =============================================
//   NestFinder Real Estate - script.js
// =============================================

// =============================================
// 1. MOBILE MENU TOGGLE
// =============================================

// Get the hamburger button and the nav links list
const menuBtn = document.getElementById(‘menuBtn’);
const navLinks = document.querySelector(’.nav-links’);

// When the hamburger button is clicked, open/close the menu
menuBtn.addEventListener(‘click’, function () {
navLinks.classList.toggle(‘open’);
});

// Close the menu when a nav link is clicked
navLinks.querySelectorAll(‘a’).forEach(function (link) {
link.addEventListener(‘click’, function () {
navLinks.classList.remove(‘open’);
});
});

// =============================================
// 2. PROPERTY CATEGORY FILTER (buttons: All, House, Apartment, Villa)
// =============================================

function showCategory(category, clickedButton) {

// Get all property cards
const allCards = document.querySelectorAll(’.card’);

// Loop through each card and show/hide based on category
allCards.forEach(function (card) {

```
// If "all" is selected, show every card
if (category === 'all') {
  card.style.display = 'block';

// Otherwise, only show cards that match the chosen type
} else if (card.dataset.type === category) {
  card.style.display = 'block';

} else {
  card.style.display = 'none';
}
```

});

// Update the active button styling
const allButtons = document.querySelectorAll(’.filter-btn’);
allButtons.forEach(function (btn) {
btn.classList.remove(‘active’);
});
clickedButton.classList.add(‘active’);
}

// =============================================
// 3. HERO SEARCH BAR FILTER
// =============================================

function filterProperties() {

// Get what the user typed and selected
const searchText = document.getElementById(‘searchInput’).value.toLowerCase();
const selectedType = document.getElementById(‘typeFilter’).value;

// Get all property cards
const allCards = document.querySelectorAll(’.card’);

allCards.forEach(function (card) {
const cardTitle    = card.querySelector(‘h3’).textContent.toLowerCase();
const cardLocation = card.querySelector(’.location’).textContent.toLowerCase();
const cardType     = card.dataset.type;

```
// Check if the card matches the search text
const matchesText = cardTitle.includes(searchText) || cardLocation.includes(searchText) || searchText === '';

// Check if the card matches the selected type
const matchesType = selectedType === 'all' || cardType === selectedType;

// Show card only if both conditions are true
if (matchesText && matchesType) {
  card.style.display = 'block';
} else {
  card.style.display = 'none';
}
```

});

// Scroll down to the properties section
document.getElementById(‘properties’).scrollIntoView({ behavior: ‘smooth’ });
}

// =============================================
// 4. PROPERTY DETAIL MODAL (popup when clicking “View Details”)
// =============================================

function openModal(title, price, location, features, description) {

// Fill in the modal with property info
document.getElementById(‘modalTitle’).textContent    = title;
document.getElementById(‘modalPrice’).textContent    = price;
document.getElementById(‘modalLocation’).textContent = ’📍 ’ + location;
document.getElementById(‘modalFeatures’).textContent = features;
document.getElementById(‘modalDesc’).textContent     = description;

// Show the modal by adding the ‘active’ class
document.getElementById(‘modalOverlay’).classList.add(‘active’);
}

function closeModal() {
// Hide the modal
document.getElementById(‘modalOverlay’).classList.remove(‘active’);
}

// Close modal if user presses the Escape key on keyboard
document.addEventListener(‘keydown’, function (event) {
if (event.key === ‘Escape’) {
closeModal();
}
});

// =============================================
// 5. CONTACT FORM SUBMISSION
// =============================================

function submitForm(event) {

// Prevent the page from refreshing (default form behavior)
event.preventDefault();

// Get the form values
const name    = document.getElementById(‘name’).value;
const email   = document.getElementById(‘email’).value;
const phone   = document.getElementById(‘phone’).value;
const interest = document.getElementById(‘interest’).value;
const message = document.getElementById(‘message’).value;

// Simple check: make sure name and email are filled
if (!name || !email) {
alert(‘Please fill in at least your name and email.’);
return;
}

// Log the info (in a real website, you’d send this to a server)
console.log(‘Form submitted:’, { name, email, phone, interest, message });

// Show a success message
document.getElementById(‘formSuccess’).style.display = ‘block’;

// Clear the form fields
document.getElementById(‘name’).value     = ‘’;
document.getElementById(‘email’).value    = ‘’;
document.getElementById(‘phone’).value    = ‘’;
document.getElementById(‘interest’).value = ‘’;
document.getElementById(‘message’).value  = ‘’;

// Hide the success message after 5 seconds
setTimeout(function () {
document.getElementById(‘formSuccess’).style.display = ‘none’;
}, 5000);
}

// =============================================
// 6. SMOOTH SCROLL for nav links
// =============================================

// This makes the page scroll smoothly when you click nav links
document.querySelectorAll(‘a[href^=”#”]’).forEach(function (link) {
link.addEventListener(‘click’, function (event) {

```
event.preventDefault(); // Stop instant jump

const targetId = this.getAttribute('href'); // e.g. "#properties"
const targetEl = document.querySelector(targetId);

if (targetEl) {
  targetEl.scrollIntoView({ behavior: 'smooth' });
}
```

});
});

// =============================================
// 7. NAVBAR SHADOW ON SCROLL
// =============================================

// Add a stronger shadow to the navbar when the user scrolls down
window.addEventListener(‘scroll’, function () {
const navbar = document.querySelector(’.navbar’);

if (window.scrollY > 50) {
navbar.style.boxShadow = ‘0 4px 20px rgba(0,0,0,0.15)’;
} else {
navbar.style.boxShadow = ‘0 2px 10px rgba(0,0,0,0.08)’;
}
});