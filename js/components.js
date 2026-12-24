// Shared header and footer, used by both pages
document.getElementById('site-header').innerHTML = `
  <div class="wrap bar">
    <a href="index.html"><img src="assets/lrm-logo-white.png" alt="LionReach Media home" width="6082" height="480"></a>
    <nav aria-label="Main"><a href="index.html#services">Services</a><a href="case-study.html">Case study</a><a href="index.html#audit">Free audit</a></nav>
  </div>`;

document.getElementById('site-footer').innerHTML = `
  <div class="wrap">
    <p>&copy; ${new Date().getFullYear()} LionReach Media</p>
    <p><a href="index.html#services">Services</a> · <a href="case-study.html">Case study</a> · <a href="index.html#audit">Free audit</a></p>
  </div>`;
