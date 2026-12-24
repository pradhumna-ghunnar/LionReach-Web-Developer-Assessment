// Shared header and footer, used by both pages
document.getElementById('site-header').innerHTML = `
  <div class="wrap bar">
    <a href="index.html"><img src="assets/lrm-logo-white.png" alt="LionReach Media home" width="6082" height="480"></a>
    <nav aria-label="Main">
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
