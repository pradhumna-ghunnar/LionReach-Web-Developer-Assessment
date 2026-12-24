# Answers

## Section 1

**1. The page scores 55 on mobile performance. What are the first three things you check?**
First I check the LCP element in the Lighthouse report, which is usually a big hero image, and compress or resize it. Then render-blocking CSS, fonts and JavaScript. Then unused or third-party scripts that keep the main thread busy.

**2. Why this stack, and what would you change for a 20-page site?**
It is only two pages, so plain HTML, CSS and JS is fast, has no build step and is easy to read. For 20 pages I would move to Next.js or Astro, so layouts and components are shared properly and pages are still pre-rendered. I would also keep content in Markdown or a headless CMS.

## Section 2

**1. How much time does it save per month, and what could still break it?**
The manual job is about 2 hours a week, so roughly 8 hours a month after a few minutes of checking. It can break if the export columns or date format change, a new country spelling appears, or a new personal or fake email domain slips through. The source file also has to be updated before Monday.

**2. A tool, script or automation you built before.**
TODO: write 3 to 4 lines about your own real work (what problem, what you built, link if any).

**3. Which AI tools do you use, and where do you not trust their output?**
TODO: list the tools you really use. Example ending: I don't trust them blindly on facts and numbers, security, and edge cases, so I test the code and check claims against the source.
