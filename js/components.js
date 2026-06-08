/* Peak Nova Construction — Shared Components v3 */

const PHONE     = '(720) 355-0800';
const PHONE_RAW = '7203550800';
const EMAIL     = 'info@peaknovaconstruction.com';
const YEAR      = new Date().getFullYear();

const ICON_DARK = `<svg width="82" height="76" viewBox="0 0 90 82" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="45" cy="34" rx="28" ry="22" fill="#C9A84C" opacity="0.12"/>
  <polygon points="6,72 28,36 44,54 28,72" fill="none" stroke="#1B3F72" stroke-width="1.4" stroke-linejoin="round"/>
  <line x1="28" y1="36" x2="18" y2="56" stroke="#1B3F72" stroke-width="0.9" opacity="0.6"/>
  <line x1="18" y1="56" x2="6" y2="72" stroke="#1B3F72" stroke-width="0.9" opacity="0.6"/>
  <line x1="18" y1="56" x2="28" y2="72" stroke="#1B3F72" stroke-width="0.9" opacity="0.6"/>
  <polygon points="22,72 45,14 68,72" fill="none" stroke="#1B3F72" stroke-width="1.7" stroke-linejoin="round"/>
  <line x1="45" y1="14" x2="35" y2="44" stroke="#1B3F72" stroke-width="1.1" opacity="0.7"/>
  <line x1="45" y1="14" x2="55" y2="44" stroke="#1B3F72" stroke-width="1.1" opacity="0.7"/>
  <line x1="35" y1="44" x2="55" y2="44" stroke="#1B3F72" stroke-width="0.9" opacity="0.6"/>
  <line x1="35" y1="44" x2="22" y2="72" stroke="#1B3F72" stroke-width="0.9" opacity="0.55"/>
  <line x1="55" y1="44" x2="68" y2="72" stroke="#1B3F72" stroke-width="0.9" opacity="0.55"/>
  <line x1="35" y1="44" x2="45" y2="72" stroke="#1B3F72" stroke-width="0.8" opacity="0.4"/>
  <line x1="55" y1="44" x2="45" y2="72" stroke="#1B3F72" stroke-width="0.8" opacity="0.4"/>
  <polygon points="46,54 62,36 84,72 72,72" fill="none" stroke="#1B3F72" stroke-width="1.4" stroke-linejoin="round"/>
  <line x1="62" y1="36" x2="72" y2="56" stroke="#1B3F72" stroke-width="0.9" opacity="0.6"/>
  <line x1="72" y1="56" x2="84" y2="72" stroke="#1B3F72" stroke-width="0.9" opacity="0.6"/>
  <line x1="72" y1="56" x2="72" y2="72" stroke="#1B3F72" stroke-width="0.9" opacity="0.6"/>
  <line x1="45" y1="14" x2="45" y2="2" stroke="#C9A84C" stroke-width="1.8" stroke-linecap="round"/>
  <line x1="45" y1="14" x2="34" y2="3" stroke="#C9A84C" stroke-width="1.4" stroke-linecap="round"/>
  <line x1="45" y1="14" x2="56" y2="3" stroke="#C9A84C" stroke-width="1.4" stroke-linecap="round"/>
  <line x1="45" y1="14" x2="37" y2="4" stroke="#C9A84C" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
  <line x1="45" y1="14" x2="53" y2="4" stroke="#C9A84C" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
  <line x1="45" y1="14" x2="31" y2="8" stroke="#C9A84C" stroke-width="0.9" stroke-linecap="round" opacity="0.65"/>
  <line x1="45" y1="14" x2="59" y2="8" stroke="#C9A84C" stroke-width="0.9" stroke-linecap="round" opacity="0.65"/>
  <line x1="45" y1="14" x2="29" y2="6" stroke="#C9A84C" stroke-width="0.7" stroke-linecap="round" opacity="0.4"/>
  <line x1="45" y1="14" x2="61" y2="6" stroke="#C9A84C" stroke-width="0.7" stroke-linecap="round" opacity="0.4"/>
  <circle cx="45" cy="14" r="2.5" fill="#C9A84C"/>
  <line x1="6" y1="72" x2="84" y2="72" stroke="#1B3F72" stroke-width="1" opacity="0.2"/>
</svg>`;

const ICON_LIGHT = `<svg width="82" height="76" viewBox="0 0 90 82" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="45" cy="34" rx="28" ry="22" fill="#E4C97A" opacity="0.1"/>
  <polygon points="6,72 28,36 44,54 28,72" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/>
  <line x1="28" y1="36" x2="18" y2="56" stroke="#ffffff" stroke-width="0.9" opacity="0.6"/>
  <line x1="18" y1="56" x2="6" y2="72" stroke="#ffffff" stroke-width="0.9" opacity="0.6"/>
  <line x1="18" y1="56" x2="28" y2="72" stroke="#ffffff" stroke-width="0.9" opacity="0.6"/>
  <polygon points="22,72 45,14 68,72" fill="none" stroke="#ffffff" stroke-width="1.7" stroke-linejoin="round"/>
  <line x1="45" y1="14" x2="35" y2="44" stroke="#ffffff" stroke-width="1.1" opacity="0.7"/>
  <line x1="45" y1="14" x2="55" y2="44" stroke="#ffffff" stroke-width="1.1" opacity="0.7"/>
  <line x1="35" y1="44" x2="55" y2="44" stroke="#ffffff" stroke-width="0.9" opacity="0.6"/>
  <line x1="35" y1="44" x2="22" y2="72" stroke="#ffffff" stroke-width="0.9" opacity="0.55"/>
  <line x1="55" y1="44" x2="68" y2="72" stroke="#ffffff" stroke-width="0.9" opacity="0.55"/>
  <line x1="35" y1="44" x2="45" y2="72" stroke="#ffffff" stroke-width="0.8" opacity="0.4"/>
  <line x1="55" y1="44" x2="45" y2="72" stroke="#ffffff" stroke-width="0.8" opacity="0.4"/>
  <polygon points="46,54 62,36 84,72 72,72" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/>
  <line x1="62" y1="36" x2="72" y2="56" stroke="#ffffff" stroke-width="0.9" opacity="0.6"/>
  <line x1="72" y1="56" x2="84" y2="72" stroke="#ffffff" stroke-width="0.9" opacity="0.6"/>
  <line x1="72" y1="56" x2="72" y2="72" stroke="#ffffff" stroke-width="0.9" opacity="0.6"/>
  <line x1="45" y1="14" x2="45" y2="2" stroke="#E4C97A" stroke-width="1.8" stroke-linecap="round"/>
  <line x1="45" y1="14" x2="34" y2="3" stroke="#E4C97A" stroke-width="1.4" stroke-linecap="round"/>
  <line x1="45" y1="14" x2="56" y2="3" stroke="#E4C97A" stroke-width="1.4" stroke-linecap="round"/>
  <line x1="45" y1="14" x2="37" y2="4" stroke="#E4C97A" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
  <line x1="45" y1="14" x2="53" y2="4" stroke="#E4C97A" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
  <line x1="45" y1="14" x2="31" y2="8" stroke="#E4C97A" stroke-width="0.9" stroke-linecap="round" opacity="0.65"/>
  <line x1="45" y1="14" x2="59" y2="8" stroke="#E4C97A" stroke-width="0.9" stroke-linecap="round" opacity="0.65"/>
  <line x1="45" y1="14" x2="29" y2="6" stroke="#E4C97A" stroke-width="0.7" stroke-linecap="round" opacity="0.4"/>
  <line x1="45" y1="14" x2="61" y2="6" stroke="#E4C97A" stroke-width="0.7" stroke-linecap="round" opacity="0.4"/>
  <circle cx="45" cy="14" r="2.5" fill="#E4C97A"/>
  <line x1="6" y1="72" x2="84" y2="72" stroke="#ffffff" stroke-width="1" opacity="0.18"/>
</svg>`;

const NAV_HTML = `
<div class="top-bar">
  <a href="tel:${PHONE_RAW}">Headquartered in Denver, CO &nbsp;·&nbsp; Serving Connected States via Certified Partnerships &nbsp;·&nbsp; ${PHONE}</a>
</div>
<nav id="main-nav">
  <a href="/index.html" class="nav-logo" style="display:flex;align-items:center;gap:10px;text-decoration:none;">
    ${ICON_DARK}
    <div style="display:flex;flex-direction:column;line-height:1;">
      <div style="display:flex;align-items:baseline;">
        <span style="font-family:'Barlow Condensed',Arial Narrow,sans-serif;font-size:26px;font-weight:800;color:#1B3F72;letter-spacing:3px;">PEAK&nbsp;</span>
        <span style="font-family:'Barlow Condensed',Arial Narrow,sans-serif;font-size:26px;font-weight:800;color:#B8832A;letter-spacing:3px;">NOVA</span>
      </div>
      <div style="height:0.5px;background:#1B3F72;opacity:0.18;margin:3px 0 4px;"></div>
      <span style="font-family:'Barlow Condensed',Arial Narrow,sans-serif;font-size:10px;font-weight:400;color:#1B3F72;letter-spacing:4.5px;opacity:0.65;">CONSTRUCTION</span>
    </div>
  </a>
  <ul class="nav-links">
    <li><a href="/index.html">Home</a></li>
    <li>
      <a href="/services/rough-carpentry.html">Rough Carpentry ▾</a>
      <ul class="dropdown">
        <li><a href="/services/rough-carpentry.html">Overview</a></li>
        <li><a href="/services/rough-carpentry.html#framing">Structural Framing</a></li>
        <li><a href="/services/rough-carpentry.html#sheathing">Sheathing & Decking</a></li>
        <li><a href="/services/rough-carpentry.html#blocking">Blocking & Backing</a></li>
      </ul>
    </li>
    <li>
      <a href="/services/finish-work.html">Finish Work ▾</a>
      <ul class="dropdown">
        <li><a href="/services/finish-work.html">Overview</a></li>
        <li><a href="/services/finish-work.html#trim">Trim & Millwork</a></li>
        <li><a href="/services/finish-work.html#doors">Door & Window Install</a></li>
        <li><a href="/services/finish-work.html#casing">Casing & Base</a></li>
      </ul>
    </li>
    <li>
      <a href="#">Exterior Work ▾</a>
      <ul class="dropdown">
        <span class="dropdown-label">Roofing</span>
        <li><a href="/services/roofing.html">Roofing Overview</a></li>
        <li><a href="/services/roofing.html#flat">Flat Roofing Systems</a></li>
        <li><a href="/services/roofing.html#steep">Steep-Slope Roofing</a></li>
        <li><a href="/services/roof-coating.html">Roof Coating & Restoration</a></li>
        <span class="dropdown-label">Siding</span>
        <li><a href="/services/siding.html">Siding Overview</a></li>
        <li><a href="/services/siding.html#metal">Metal Panel Systems</a></li>
        <li><a href="/services/siding.html#wood">Wood Siding</a></li>
        <li><a href="/services/siding.html#concrete">Concrete Panel Siding</a></li>
      </ul>
    </li>
    <li><a href="/maintenance.html">Maintenance Plans</a></li>
    <li><a href="/about.html">About</a></li>
    <li><a href="/contact.html">Contact</a></li>
  </ul>
  <a href="tel:${PHONE_RAW}" class="nav-phone"><span>(720)</span> 355-0800</a>
</nav>`;

const FOOTER_HTML = `
<div class="area-band">
  <div class="area-title">Headquartered in Denver, CO — Licensed & Operating Across Connected States</div>
  <p>Through strategic partnerships with certified contractors, we pull permits and execute projects across the Mountain West and beyond.</p>
  <div class="area-tags">
    <span class="area-tag">🏔 Colorado</span>
    <span class="area-tag">Wyoming</span>
    <span class="area-tag">Nebraska</span>
    <span class="area-tag">Kansas</span>
    <span class="area-tag">Oklahoma</span>
    <span class="area-tag">New Mexico</span>
    <span class="area-tag">Arizona</span>
    <span class="area-tag">Utah</span>
    <span class="area-tag">Nevada</span>
    <span class="area-tag">Texas</span>
    <span class="area-tag">Idaho</span>
    <span class="area-tag">Montana</span>
  </div>
</div>
<footer>
  <div class="footer-grid">
    <div>
      <div class="footer-logo" style="display:flex;align-items:center;gap:10px;margin-bottom:16px;">
        ${ICON_LIGHT}
        <div style="display:flex;flex-direction:column;line-height:1;">
          <div style="display:flex;align-items:baseline;">
            <span style="font-family:'Barlow Condensed',Arial Narrow,sans-serif;font-size:24px;font-weight:800;color:#ffffff;letter-spacing:3px;">PEAK&nbsp;</span>
            <span style="font-family:'Barlow Condensed',Arial Narrow,sans-serif;font-size:24px;font-weight:800;color:#E4C97A;letter-spacing:3px;">NOVA</span>
          </div>
          <div style="height:0.5px;background:rgba(255,255,255,0.15);margin:3px 0 4px;"></div>
          <span style="font-family:'Barlow Condensed',Arial Narrow,sans-serif;font-size:10px;font-weight:400;color:rgba(255,255,255,0.5);letter-spacing:4px;">CONSTRUCTION</span>
        </div>
      </div>
      <div class="footer-tagline">Built to Last. Maintained to Outlast.</div>
      <p class="footer-desc">Denver-based general contractor and specialty exterior company. We help building owners extend the life of their structures through honest assessments, smart repairs, and strategic planning — replacement only when necessary.</p>
      <div class="footer-socials">
        <a class="social-btn" href="#">in</a>
        <a class="social-btn" href="#">fb</a>
        <a class="social-btn" href="#">yt</a>
        <a class="social-btn" href="#">gg</a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Services</h4>
      <ul>
        <li><a href="/services/rough-carpentry.html">Rough Carpentry</a></li>
        <li><a href="/services/finish-work.html">Finish Work</a></li>
        <li><a href="/services/roofing.html">Roofing — Flat & Steep</a></li>
        <li><a href="/services/roof-coating.html">Roof Coating & Restoration</a></li>
        <li><a href="/services/siding.html">Siding — All Types</a></li>
        <li><a href="/maintenance.html">Maintenance Plans</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <ul>
        <li><a href="/about.html">About Us</a></li>
        <li><a href="/gallery.html">Project Gallery</a></li>
        <li><a href="/blog/index.html">Blog & Resources</a></li>
        <li><a href="/contact.html">Contact Us</a></li>
        <li><a href="/contact.html">Request a Consultation</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Contact</h4>
      <div class="footer-hours">
        <span style="font-weight:700;color:#fff;">${PHONE}</span>
        <span>${EMAIL}</span>
        <span style="margin-top:12px;font-weight:600;color:rgba(255,255,255,.85);">Hours (Local Time)</span>
        <span>Mon–Sat | 7am – 6pm</span>
        <span style="margin-top:10px;font-weight:600;color:rgba(255,255,255,.85);">Based in Denver, CO</span>
        <span>Certified partnerships in all service states</span>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <p>© ${YEAR} Peak Nova Construction · All Rights Reserved</p>
    <div class="footer-legal">
      <a href="/privacy.html">Privacy Policy</a>
      <a href="/terms.html">Terms & Conditions</a>
    </div>
  </div>
</footer>`;

document.addEventListener('DOMContentLoaded', () => {
  const navSlot = document.getElementById('nav-slot');
  if (navSlot) navSlot.innerHTML = NAV_HTML;

  const footerSlot = document.getElementById('footer-slot');
  if (footerSlot) footerSlot.innerHTML = FOOTER_HTML;

  window.addEventListener('scroll', () => {
    const nav = document.getElementById('main-nav');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  const path = window.location.pathname;
  document.querySelectorAll('#main-nav .nav-links > li > a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  window.handleQuoteForm = function(successId) {
    const el = document.getElementById(successId);
    if (el) { el.style.display = 'block'; setTimeout(() => el.style.display = 'none', 5000); }
  };
});
