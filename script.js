   document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
          behavior: 'smooth'
        });
      });
    });
  
  document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.about-image-wrapper, .timeline-item, .btn-lg').forEach(el => {
      observer.observe(el);
    });
  });

  // Animate progress bars when section enters viewport
document.addEventListener('DOMContentLoaded', () => {
  const progressBars = document.querySelectorAll('.progress-bar[data-width]');
 
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        progressBars.forEach(bar => {
          bar.style.width = bar.getAttribute('data-width') + '%';
        });
        observer.unobserve(entry.target); // animate only once
      }
    });
  }, { threshold: 0.2 });

  const skillsSection = document.querySelector('#skills');
  if (skillsSection) observer.observe(skillsSection);
});

// WhatsApp Contact Form Logic
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent default form submission

  const form = this;
  const feedback = document.getElementById('formFeedback');
  feedback.innerHTML = ''; // Clear previous messages

  // Bootstrap 5 validation
  if (!form.checkValidity()) {
    e.stopPropagation();
    form.classList.add('was-validated');
    feedback.innerHTML = '<span class="text-warning">Please fill all required fields correctly.</span>';
    return;
  }

  // Get form values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Format WhatsApp message
  const whatsappMessage =
    `*New message from portfolio*\n\n` +
    `Name: ${name}\n` +
    `Email: ${email}\n\n` +
    `Message:\n${message}`;

  // Your WhatsApp number (international format, NO +, spaces, dashes)
  // Example: 2348012345678 for +234 80 1234 5678
  const whatsappNumber = '2347089584607'; // ← Replace with YOUR number

  // Create WhatsApp URL
  const encodedMessage = encodeURIComponent(whatsappMessage);
  const whatsappUrl = `https://wa.me/\( {+2347089584607}?text= \){encodedMessage}`;

  // Open WhatsApp in new tab/window
  window.open(whatsappUrl, '_blank');

  // Optional: Show success message
  feedback.innerHTML = '<span class="text-success">Redirecting to WhatsApp... Thank you!</span>';

  // Reset form (optional)
  form.reset();
  form.classList.remove('was-validated');
});

// Update copyright year automatically
document.getElementById('currentYear').textContent = new Date().getFullYear();