// Paste your Formspree URL here, e.g. https://formspree.io/f/abcdwxyz
const ENDPOINT = 'https://formspree.io/f/mjyrpnbd';

const PERSONAL = /@(gmail|googlemail|yahoo|ymail|outlook|hotmail|live)\./i;
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

// Remember UTM values, so they survive a visit to the case study page
const params = new URLSearchParams(location.search);
UTM.forEach(key => {
  if (params.get(key)) {
    try { sessionStorage.setItem(key, params.get(key)); } catch {}
  }
});

const getUtm = key => {
  if (params.get(key)) return params.get(key);
  try { return sessionStorage.getItem(key) || ''; } catch { return ''; }
};

const form = document.getElementById('lead-form');

if (form) {
  const fields = ['name', 'email', 'company', 'country'].map(id => document.getElementById(id));

  const check = el => {
    const value = el.value.trim();
    let message = '';
    if (!value) message = 'This field is required.';
    else if (el.id === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) message = 'Enter a valid email address.';
      else if (PERSONAL.test(value)) message = 'Please use your work email, not Gmail, Yahoo or Outlook.';
    }
    document.getElementById(el.id + '-error').textContent = message;
    el.setAttribute('aria-invalid', Boolean(message));
    return !message;
  };

  fields.forEach(el => el.addEventListener('blur', () => el.value && check(el)));

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const invalid = fields.filter(el => !check(el));
    if (invalid.length) return invalid[0].focus();

    const formError = document.getElementById('form-error');
    const button = form.querySelector('button');
    formError.textContent = '';

    const data = new FormData(form);
    UTM.forEach(key => data.append(key, getUtm(key)));

    button.disabled = true;
    button.textContent = 'Sending...';
    try {
      if (!ENDPOINT) throw new Error('ENDPOINT is empty in js/form.js');
      const res = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('Request failed: ' + res.status);
      form.hidden = true;
      const success = document.getElementById('success');
      success.hidden = false;
      success.focus();
    } catch (err) {
      console.warn(err);
      formError.textContent = 'Sorry, that did not send. Please try again.';
      button.disabled = false;
      button.textContent = 'Request audit';
    }
  });
}
