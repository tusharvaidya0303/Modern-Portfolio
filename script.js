 // Mobile menu toggle
 const mobileMenuButton = document.getElementById('mobile-menu-button');
 const mobileMenu = document.getElementById('mobile-menu');

 mobileMenuButton.addEventListener('click', () => {
     mobileMenu.classList.toggle('hidden');
 });

 // Close mobile menu on link click
 document.querySelectorAll('#mobile-menu a').forEach(link => {
     link.addEventListener('click', () => {
         mobileMenu.classList.add('hidden');
     });
 });

 // Form submission and modal display
 const contactForm = document.getElementById('contact-form');
 const successModal = document.getElementById('success-modal');
 const closeModalButton = document.getElementById('close-modal');

 contactForm.addEventListener('submit', (e) => {
     e.preventDefault(); // Prevent actual form submission

     // Here you would typically send the form data to a backend server.
     // For this example, we'll just show the success modal.

     successModal.classList.remove('hidden');
     contactForm.reset();
 });

 closeModalButton.addEventListener('click', () => {
     successModal.classList.add('hidden');
 });