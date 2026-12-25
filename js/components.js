// Shared header and footer, used by both pages
document.getElementById('site-header').innerHTML = `
  <div class="wrap bar">
    <a href="index.html"><img src="assets/lrm-logo-white.png" alt="LionReach Media home" width="6082" height="480"></a>
    <button class="menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span></button>
    <div class="backdrop"></div>
    <nav id="main-nav" aria-label="Main">
      <button class="close" type="button" aria-label="Close menu">&times;</button>
      <a href="index.html#services">Services</a>
      <a href="case-study.html">Case study</a>
      <a class="btn small" href="index.html#audit">Free audit</a>
    </nav>
  </div>`;

document.getElementById('site-footer').innerHTML = `
  <div class="wrap foot">
    <div>
      <img src="assets/lrm-logo-white.png" alt="LionReach Media" width="6082" height="480" loading="lazy">
      <p>B2B demand generation for technology companies.</p>
    </div>
    <nav aria-label="Footer">
      <h2>Explore</h2>
      <a href="index.html#services">Services</a>
      <a href="case-study.html">Case study</a>
      <a href="index.html#audit">Free audit</a>
    </nav>
    <div>
      <h2>Services</h2>
      <p>Demand Generation<br>Account-Based Marketing<br>Content Syndication<br>Webinar Promotion<br>Programmatic Display</p>
    </div>
    <div>
      <h2>Offices</h2>
      <p>Singapore<br>Pune<br>Melbourne<br>London<br>Houston</p>
    </div>
  </div>
  <p class="wrap copy">&copy; ${new Date().getFullYear()} LionReach Media. All rights reserved.</p>`;

// Mobile side menu
const menu = document.querySelector('.menu');
const mainNav = document.getElementById('main-nav');
const backdrop = document.querySelector('.backdrop');
const closeButton = mainNav.querySelector('.close');

const setMenu = open => {
  mainNav.classList.toggle('open', open);
  backdrop.classList.toggle('open', open);
  document.body.classList.toggle('no-scroll', open);
  menu.setAttribute('aria-expanded', open);
};

menu.addEventListener('click', () => { setMenu(true); closeButton.focus(); });
closeButton.addEventListener('click', () => { setMenu(false); menu.focus(); });
backdrop.addEventListener('click', () => setMenu(false));
mainNav.addEventListener('click', event => event.target.closest('a') && setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mainNav.classList.contains('open')) { setMenu(false); menu.focus(); }
});
