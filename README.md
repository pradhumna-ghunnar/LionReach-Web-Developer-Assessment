# LionReach Web Developer Assessment

Live site: https://pradhumna-ghunnar.github.io/LionReach-Web-Developer-Assessment/

## Section 1: Campaign website
Two pages (`index.html`, `case-study.html`) in plain HTML, CSS and JavaScript. No build step.

Run locally: `python -m http.server 8000`, then open http://localhost:8000

- Shared header and footer: `js/components.js`
- Services slider: `js/slider.js`
- Form validation, UTM capture and submit (Formspree): `js/form.js`
- Case study: Nutanix Singapore, from lionreach.com
- Icons: Lucide. Font: Poppins. Photos: Pexels (free licence), served compressed from the Pexels CDN

## Section 2: Lead cleaning
One command (Python 3, no packages needed):

    python automation/clean_leads.py

Input is `data/leads.csv`. Output goes to `output/`: clean CSV, removed rows with reasons, and a ready-to-send summary.

A GitHub Action runs it every Monday at 09:00 IST (it can also be run by hand from the Actions tab). Add a `SLACK_WEBHOOK_URL` secret to post the summary to Slack.

Note: this repo holds only the sample data. Real lead data should not go in a public repo.

## Tools used
HTML, CSS, JavaScript, Python, GitHub Actions, and Claude (AI) for help with code and copy.
