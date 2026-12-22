const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Read campaign attribution parameters so the form can include them.
const params = new URLSearchParams(window.location.search);
window.campaignUtm = {
  utm_source: params.get('utm_source') || '',
  utm_medium: params.get('utm_medium') || '',
  utm_campaign: params.get('utm_campaign') || '',
  utm_term: params.get('utm_term') || '',
  utm_content: params.get('utm_content') || ''
};
