const form = document.getElementById('lead-form');
if (form) {
  const personalDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com'];
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const emailInput = document.getElementById('email');
    const error = document.getElementById('email-error');
    const status = document.getElementById('form-status');
    const email = emailInput.value.trim().toLowerCase();
    const domain = email.split('@')[1] || '';

    if (personalDomains.includes(domain)) {
      error.textContent = 'Please use your work email address.';
      emailInput.setAttribute('aria-invalid', 'true');
      emailInput.focus();
      return;
    }

    error.textContent = '';
    emailInput.removeAttribute('aria-invalid');

    // Demo success state. Connect a real endpoint (e.g. Formspree) before submission.
    const formData = Object.fromEntries(new FormData(form).entries());
    const payload = { ...formData, ...(window.campaignUtm || {}) };
    console.log('Lead submission payload:', payload);
    status.textContent = 'Thanks! Your request has been recorded in this demo.';
    form.reset();
  });
}
