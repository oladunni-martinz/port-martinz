// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    // Close mobile menu after click
    if (navLinks) navLinks.classList.remove('active');
  });
});

// Contact form: validation, optional POST endpoint, mailto fallback, and UI feedback
const contactForm = document.getElementById('contactForm');
const contactAlert = document.getElementById('contactAlert');

function showAlert(message, type = 'success', timeout = 6000) {
  if (!contactAlert) {
    alert(message);
    return;
  }

  // types: success, danger, warning, info
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
  contactAlert.innerHTML = '';
  contactAlert.appendChild(wrapper);

  if (timeout) {
    setTimeout(() => {
      const bsAlert = bootstrap.Alert.getOrCreateInstance(wrapper.querySelector('.alert'));
      bsAlert.close();
    }, timeout);
  }
}

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // HTML5 validation
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const endpoint = contactForm.dataset.endpoint && contactForm.dataset.endpoint.trim();

    const formData = {
      name: contactForm.querySelector('[name="name"]').value.trim(),
      email: contactForm.querySelector('[name="email"]').value.trim(),
      message: contactForm.querySelector('[name="message"]').value.trim(),
    };

    // Basic client-side validation
    if (!formData.name || !formData.email || !formData.message) {
      showAlert('Please fill in all required fields.', 'warning');
      return;
    }

    // Disable button while sending
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.dataset.orig = submitBtn.textContent;
      submitBtn.textContent = 'Sending…';
    }

    try {
      if (endpoint) {
        // POST JSON to the configured endpoint
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || `Request failed with status ${res.status}`);
        }

        showAlert('Thanks — your message was sent successfully.', 'success');
        contactForm.reset();
      } else {
        // Fallback: open user's email client via mailto
        const subject = encodeURIComponent(`Portfolio contact from ${formData.name}`);
        const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
        const mailto = `mailto:oladunnimartinz02@gmail.com?subject=${subject}&body=${body}`;
        // Open mail client in a new tab/window
        window.location.href = mailto;
        showAlert('Your email client should open to send the message. If it does not, please email oladunnimartinz02@gmail.com.', 'info', 10000);
      }
    } catch (err) {
      console.error('Contact form error:', err);
      showAlert('Sorry — there was an error sending your message. Please try again later.', 'danger', 8000);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = submitBtn.dataset.orig || 'Send Message';
      }
    }
  });
}

// Animate skill bars on scroll
const skillBars = document.querySelectorAll('.skill-progress');
const animateSkills = () => {
  skillBars.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
      const percent = bar.parentElement.previousElementSibling.querySelector('span:last-child').textContent;
      bar.style.width = percent;
    }
  });
};

window.addEventListener('scroll', animateSkills);