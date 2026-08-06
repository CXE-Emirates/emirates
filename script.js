/* ============================================================
   CXE Emirates — Main JavaScript
   WhatsApp-first: All Buy / Add to Cart actions open WhatsApp
   ============================================================ */

/* ── Config ────────────────────────────────────────────── */
const CXE_PHONE = '919497200814';   // +91-94972-00814
const CXE_EMAIL = 'creamxemirates2008@gmail.com';
const CXE_WHATSAPP_BASE = `https://wa.me/${CXE_PHONE}`;

function waLink(productName, price) {
  const msg = productName
    ? `Hi! I'm interested in *${productName}* (₹${price}). Please share order details.`
    : `Hi! I'd like to place an order for CXE Emirates skincare products. Please help me!`;
  return `${CXE_WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;
}

/* ── Product Data ──────────────────────────────────────── */
const IMG = 'images/';

const PRODUCTS = [
  {
    id: 'face-creme',
    name: 'CXE Glow Restoring Face Crème',
    tagline: 'People keep talking about this cream.',
    category: 'face', categoryLabel: 'Face Care',
    price: 699, originalPrice: 999,
    badge: 'best', badgeText: '🔥 Best Seller',
    image: IMG + 'cxe_face_cream.jpg',
    rating: 4.9, reviews: 2841, size: '30ml',
    description: 'The iconic Glow Restoring Face Crème that brightens skin, fades acne scars, reduces pimples and gives a non-sticky, lightweight feel overnight.',
    bullets: ['Brightens Skin', 'Fades Acne Scars', 'Reduces Pimples', 'Non-Sticky Feel', 'Lightweight', 'Even Skin Tone'],
    inStock: true,
  },
  {
    id: 'vitamin-c-serum',
    name: 'CXE Vitamin C Brightening Serum',
    tagline: 'Glow, even without makeup.',
    category: 'serum', categoryLabel: 'Serums',
    price: 599, originalPrice: 899,
    badge: 'hot', badgeText: '🌟 Hot Pick',
    image: IMG + 'cxe_vitamin_c_serum.png',
    rating: 4.8, reviews: 1204, size: '30ml',
    description: 'Vitamin C and Alpha Arbutin serum for instantly brighter, more radiant skin. Lightweight water-based formula perfect for daily use.',
    bullets: ['Brightens Skin', 'Fades Dark Spots', 'Antioxidant Protection', 'Lightweight'],
    inStock: true,
  },
  {
    id: 'rice-water-serum',
    name: 'CXE Rice Water & Niacinamide Serum',
    tagline: 'K-beauty secret, Indian skin approved.',
    category: 'serum', categoryLabel: 'Serums',
    price: 549, originalPrice: 799,
    badge: 'new', badgeText: '✨ New',
    image: IMG + 'cxe_serum.png',
    rating: 4.7, reviews: 623, size: '30ml',
    description: 'Fermented Rice Water combined with 10% Niacinamide for pore reduction, brightening, and hydration in one bottle.',
    bullets: ['Shrinks Pores', 'Brightens Skin', 'Deep Hydration', 'Softens Skin'],
    inStock: true,
  },
  {
    id: 'bright-pro-serum',
    name: 'CXE BRIGHT PRO Brightening Serum',
    tagline: 'Advanced brightening in one drop.',
    category: 'serum', categoryLabel: 'Serums',
    price: 649, originalPrice: 999,
    badge: 'sale', badgeText: '💰 Sale',
    image: IMG + 'cxe_bright_pro.png',
    rating: 4.8, reviews: 892, size: '30ml',
    description: 'A powerful triple-brightening serum with Kojic Acid, Alpha Arbutin, and Licorice Root for a visibly brighter complexion.',
    bullets: ['Triple Brightening', 'Fades Scars', 'Even Tone', 'All Skin Types'],
    inStock: true,
  },
  {
    id: 'super-matcha-facewash',
    name: 'CXE SUPER MATCHA Face Wash',
    tagline: 'Cleanse. Soothe. Glow.',
    category: 'face', categoryLabel: 'Face Care',
    price: 349, originalPrice: 499,
    badge: 'new', badgeText: '🍵 New',
    image: IMG + 'cxe_facewash.png',
    rating: 4.6, reviews: 487, size: '100ml',
    description: 'Matcha-powered gentle face wash with green tea antioxidants that cleanses deeply without stripping natural oils.',
    bullets: ['Deep Cleanse', 'Antioxidant Rich', 'Gentle Formula', 'Controls Oil'],
    inStock: true,
  },
  {
    id: 'body-whitening-lotion',
    name: 'CXE Body Whitening Lotion',
    tagline: 'Total body radiance.',
    category: 'body', categoryLabel: 'Body Care',
    price: 499, originalPrice: 699,
    badge: 'hot', badgeText: '💎 Popular',
    image: IMG + 'cxe_body_lotion.png',
    rating: 4.7, reviews: 1043, size: '200ml',
    description: 'A rich body lotion with Niacinamide and Kojic Acid that brightens and evens skin tone from head to toe. Non-greasy, fast-absorbing formula.',
    bullets: ['Brightens Body Skin', 'Evens Skin Tone', 'Non-Greasy', 'Deep Moisturising'],
    inStock: true,
  },
  {
    id: 'glow-combo',
    name: 'CXE Glow Starter Combo',
    tagline: 'Everything you need to start glowing.',
    category: 'combo', categoryLabel: 'Combo Sets',
    price: 999, originalPrice: 1598,
    badge: 'best', badgeText: '🎁 Best Value',
    image: IMG + 'cxe_combo_pack.png',
    rating: 4.9, reviews: 765, size: 'Face Crème + Serum',
    description: 'The perfect starter kit: CXE Glow Restoring Face Crème + CXE Vitamin C Brightening Serum. Save ₹599 with this bundle.',
    bullets: ['Save ₹599', 'Two Hero Products', 'Complete Routine', 'Great Value'],
    inStock: true,
  },
  {
    id: 'complete-glow-kit',
    name: 'CXE Complete Glow Kit',
    tagline: 'Full routine, maximum results.',
    category: 'combo', categoryLabel: 'Combo Sets',
    price: 1499, originalPrice: 2196,
    badge: 'sale', badgeText: '🌟 Super Deal',
    image: IMG + 'cxe_combo_pack.png',
    rating: 5.0, reviews: 342, size: 'Crème + Serum + Face Wash',
    description: 'The complete CXE skincare routine: Glow Restoring Face Crème + Vitamin C Serum + Super Matcha Face Wash. Save ₹697!',
    bullets: ['Save ₹697', 'Three Products', 'Complete AM/PM Routine', 'Best Results'],
    inStock: true,
  }
];

/* ── Reviews ───────────────────────────────────────────── */
const REVIEWS = [
  { name:'Priya Sharma', initials:'PS', rating:5, title:"Actually works! I'm shocked.", text:"I've tried so many creams for my dark spots. CXE is the first one that actually made a visible difference within 3 weeks. My skin looks brighter and my pimples have reduced significantly.", date:'June 28, 2025', verified:true, color:'linear-gradient(135deg,#FF1F75,#C8004E)' },
  { name:'Rahul Verma', initials:'RV', rating:5, title:'Best purchase this year', text:"After 4 weeks of use, my skin tone has evened out noticeably. The cream is non-sticky and absorbs quickly. Would definitely recommend to anyone with acne-prone skin.", date:'July 2, 2025', verified:true, color:'linear-gradient(135deg,#FF6BA8,#FF1F75)' },
  { name:'Ananya Iyer', initials:'AI', rating:5, title:'Gone from dull to glowing!', text:"My skin was so dull before. After using CXE every night for just 2 weeks, my friends started asking what I was doing differently. This cream is a game changer.", date:'June 15, 2025', verified:true, color:'linear-gradient(135deg,#C8004E,#FF6BA8)' },
  { name:'Mohammed Rizvi', initials:'MR', rating:5, title:'Ordered 3 more jars already', text:"I bought this for my wife and now she's obsessed. Her acne scars from years ago have started to fade. Quality is amazing for the price.", date:'July 8, 2025', verified:true, color:'linear-gradient(135deg,#FF1F75,#8B0040)' },
  { name:'Sneha Patil', initials:'SP', rating:5, title:'Non-sticky, absorbs fast — love it!', text:"I have very oily skin so I was worried about creams making it worse. CXE is the opposite — it feels so light and absorbs instantly. Skin looks matte and clear in the morning.", date:'June 30, 2025', verified:true, color:'linear-gradient(135deg,#FF6BA8,#C8004E)' },
  { name:'Deepak Nair', initials:'DN', rating:4, title:'Great results, takes some patience', text:"Results start showing from week 2-3. By week 4 my skin is clearly brighter and my old acne marks have faded. Worth the wait. Fast delivery too!", date:'July 5, 2025', verified:true, color:'linear-gradient(135deg,#FF1F75,#FF6BA8)' },
  { name:'Kavya Reddy', initials:'KR', rating:5, title:'My skin transformed in 30 days!', text:"I took before and after photos and the difference is unreal. Dark spots from old pimples are almost invisible now. My face looks clean and even.", date:'June 22, 2025', verified:true, color:'linear-gradient(135deg,#C8004E,#FF1F75)' },
  { name:'Arjun Mehta', initials:'AM', rating:5, title:'Men can use this too!', text:"I started using this because my sister kept pushing me. Best decision ever. My post-shave redness is gone, skin looks healthier and clearer.", date:'July 10, 2025', verified:true, color:'linear-gradient(135deg,#FF1F75,#C8004E)' },
  { name:'Lakshmi Subramanian', initials:'LS', rating:5, title:'Super cream! Ordered the combo next', text:"Used the face crème for a month, loved it so much I ordered the combo set with the serum. Together they work beautifully. Morning serum + night crème = perfect glow routine.", date:'July 3, 2025', verified:true, color:'linear-gradient(135deg,#FF6BA8,#FF1F75)' },
];

/* ── FAQs ──────────────────────────────────────────────── */
const FAQS = [
  { q:'What is the CXE Glow Restoring Face Crème?', a:'CXE Glow Restoring Face Crème is a premium overnight brightening cream formulated with Niacinamide, Alpha Arbutin, Kojic Acid, Tea Tree Extract, and Hyaluronic Acid. It targets acne, pimples, dark spots, uneven skin tone, and dullness for visibly brighter skin in as little as 2–3 weeks.' },
  { q:'How do I use the face crème?', a:'Cleanse your face thoroughly, pat it dry. Take a pea-sized amount and apply it evenly over your face and neck. Use gentle upward circular motions. For best results, use it every night before sleep. Consistent use over 3–4 weeks will show the most visible improvement.' },
  { q:'Is it safe for sensitive or oily skin?', a:'Yes! CXE is suitable for all skin types including oily, combination, dry, and sensitive skin. It\'s dermatologist-tested, non-comedogenic (won\'t clog pores), and free from harsh chemicals. If you have a known allergy to any ingredient, please do a patch test first.' },
  { q:'When will I see results?', a:'Most customers notice skin feeling softer and more hydrated within the first week. Visible brightening and reduction in pimples is typically seen by Week 2–3. Significant fading of acne scars and even skin tone is most noticeable from Week 4 onwards with consistent nightly use.' },
  { q:'How do I order? Is COD available?', a:'Simply click the "Order on WhatsApp" button on any product and message us directly! We accept all payment methods including Cash on Delivery (COD), UPI, NEFT, and bank transfers. Our team will confirm your order and share payment details via WhatsApp.' },
  { q:'What is the delivery time?', a:'We deliver across India in 3–7 business days. Orders are dispatched within 24 hours of confirmation. You will receive a tracking link on WhatsApp once your order is shipped. Free delivery on orders above ₹499.' },
  { q:'Is CXE cruelty-free and safe to use?', a:'Yes! CXE Emirates is 100% cruelty-free — never tested on animals. Our products are free from parabens, sulfates, artificial fragrances, and heavy steroids. Every batch is quality-checked before dispatch.' },
  { q:'Can men use CXE skincare products?', a:'Absolutely! CXE products are formulated for all genders. Many male customers use the face crème for reducing post-shave redness, clearing pimples, and improving overall skin texture.' },
  { q:'What is your return policy?', a:'We offer a hassle-free 7-day return/exchange policy. If you\'re not satisfied, just WhatsApp us and we\'ll sort it out immediately. Customer satisfaction is our top priority.' },
];

/* ── Helpers ───────────────────────────────────────────── */
function formatPrice(n) { return '₹' + n.toLocaleString('en-IN'); }
function starsHTML(rating) {
  const full = Math.floor(rating);
  let s = '';
  for (let i = 0; i < full; i++) s += '★';
  for (let i = full; i < 5; i++) s += '☆';
  return `<span class="stars">${s}</span>`;
}

/* ── Toast ─────────────────────────────────────────────── */
let toastTimer;
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  const m = document.getElementById('toastMsg');
  if (!t || !m) return;
  m.textContent = msg;
  t.className = `toast toast-${type} show`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

/* ── WhatsApp Order ────────────────────────────────────── */
function orderOnWhatsApp(productName, price) {
  const link = waLink(productName, price);
  window.open(link, '_blank');
  showToast('Opening WhatsApp for your order! 🛍️');
}

function openWhatsApp(customMsg) {
  const msg = customMsg || 'Hi! I\'d like to order CXE Emirates skincare products. Please help me!';
  window.open(`${CXE_WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`, '_blank');
}

/* ── Product Cards ─────────────────────────────────────── */
function renderProductCard(p) {
  const disc = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  return `
    <div class="product-card" data-category="${p.category}">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onclick="window.location.href='product.html?id=${p.id}'" />
        <div class="card-badge badge-${p.badge}">${p.badgeText}</div>
        ${disc ? `<div style="position:absolute;bottom:10px;left:10px;background:#FF1F75;color:#fff;border-radius:999px;padding:2px 10px;font-size:.67rem;font-weight:700">${disc}% OFF</div>` : ''}
        <div class="card-actions">
          <button class="card-action-btn" onclick="event.stopPropagation();window.location.href='product.html?id=${p.id}'" title="View Details">👁️</button>
          <button class="card-action-btn" onclick="event.stopPropagation();orderOnWhatsApp('${p.name}',${p.price})" title="Order on WhatsApp">💬</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.categoryLabel}</div>
        <div class="product-name" onclick="window.location.href='product.html?id=${p.id}'" style="cursor:pointer">${p.name}</div>
        <div class="product-tagline">${p.tagline}</div>
        <div class="product-rating-row">
          ${starsHTML(p.rating)}
          <span class="count">(${p.reviews.toLocaleString('en-IN')})</span>
        </div>
        <div class="product-footer">
          <div class="price">
            ${p.originalPrice ? `<span class="orig">${formatPrice(p.originalPrice)}</span>` : ''}
            ${formatPrice(p.price)}
          </div>
          <button class="add-btn" onclick="orderOnWhatsApp('${p.name}',${p.price})">
            <i class="fa-brands fa-whatsapp"></i> Order
          </button>
        </div>
      </div>
    </div>`;
}

function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  grid.innerHTML = filtered.map(p => renderProductCard(p)).join('');
}

/* ── Reviews ───────────────────────────────────────────── */
function renderReviews(max = 6) {
  const grid = document.getElementById('reviewsGrid');
  if (!grid) return;
  grid.innerHTML = REVIEWS.slice(0, max).map(r => `
    <div class="review-card">
      <div class="review-header">
        <div class="reviewer-avatar" style="background:${r.color}">${r.initials}</div>
        <div>
          <div class="reviewer-name">${r.name}</div>
          ${r.verified ? '<div class="reviewer-verified">✓ Verified Purchase</div>' : ''}
        </div>
      </div>
      <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div>
      <div class="review-title" style="margin-top:6px">${r.title}</div>
      <div class="review-text">${r.text}</div>
      <div class="review-date">${r.date}</div>
    </div>`).join('');
}

/* ── FAQ ───────────────────────────────────────────────── */
function renderFAQ() {
  const list = document.getElementById('faqList');
  if (!list) return;
  list.innerHTML = FAQS.map((f, i) => `
    <div class="faq-item" id="faq-${i}">
      <button class="faq-question" onclick="toggleFAQ(${i})">
        ${f.q}
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer" id="faq-answer-${i}">
        <div class="faq-answer-inner">${f.a}</div>
      </div>
    </div>`).join('');
}

function toggleFAQ(idx) {
  const item = document.getElementById(`faq-${idx}`);
  const answer = document.getElementById(`faq-answer-${idx}`);
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(el => {
    el.classList.remove('open');
    el.querySelector('.faq-answer').style.maxHeight = '0';
  });
  if (!isOpen) {
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
  }
}

/* ── Billboard Slider ──────────────────────────────────── */
let bbCurrent = 0, bbTotal = 0, bbAuto;
function initBillboard() {
  const wrapper = document.getElementById('bbWrapper');
  if (!wrapper) return;
  bbTotal = wrapper.children.length;
  if (bbTotal === 0) return;
  function goTo(n) {
    bbCurrent = (n + bbTotal) % bbTotal;
    wrapper.style.transform = `translateX(-${bbCurrent * 100}%)`;
    document.querySelectorAll('.bb-dot').forEach((d, i) => d.classList.toggle('active', i === bbCurrent));
  }
  document.getElementById('bbPrev')?.addEventListener('click', () => { goTo(bbCurrent - 1); reset(); });
  document.getElementById('bbNext')?.addEventListener('click', () => { goTo(bbCurrent + 1); reset(); });
  document.querySelectorAll('.bb-dot').forEach(d => d.addEventListener('click', () => { goTo(parseInt(d.dataset.slide)); reset(); }));
  function start() { bbAuto = setInterval(() => goTo(bbCurrent + 1), 5000); }
  function reset() { clearInterval(bbAuto); start(); }
  start();
  let sx = 0;
  wrapper.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  wrapper.addEventListener('touchend', e => {
    const diff = sx - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { goTo(diff > 0 ? bbCurrent + 1 : bbCurrent - 1); reset(); }
  });
}

/* ── Counter animation ─────────────────────────────────── */
function animateCounters() {
  document.querySelectorAll('.stat-number[data-target]').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const duration = 1800, step = 16, steps = duration / step;
    let current = 0;
    const inc = target / steps;
    const timer = setInterval(() => {
      current = Math.min(current + inc, target);
      el.textContent = Math.floor(current).toLocaleString('en-IN') + '+';
      if (current >= target) clearInterval(timer);
    }, step);
  });
}

function animateIngredientBars() {
  document.querySelectorAll('.ing-fill').forEach(bar => {
    setTimeout(() => { bar.style.width = bar.dataset.width; }, 200);
  });
}

/* ── Scroll Animations ─────────────────────────────────── */
function initScrollAnimations() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        if (entry.target.closest('.stats-strip')) animateCounters();
        if (entry.target.closest('#ingredients')) animateIngredientBars();
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.anim-fade-up').forEach(el => obs.observe(el));
}

/* ── Navbar ────────────────────────────────────────────── */
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

/* ── Hamburger ─────────────────────────────────────────── */
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.classList.remove('open');
    document.body.style.overflow = '';
  }));
}

/* ── Filter Buttons ────────────────────────────────────── */
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });
}

/* ── Search ────────────────────────────────────────────── */
function openSearch() {
  document.getElementById('searchOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('searchInput')?.focus(), 150);
}
function closeSearch(e) {
  if (e && e.target !== document.getElementById('searchOverlay') && !e.target.classList.contains('search-close-btn')) return;
  document.getElementById('searchOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}
function doSearch(query) {
  document.getElementById('searchInput').value = query;
  document.getElementById('searchOverlay').classList.remove('open');
  document.body.style.overflow = '';
  window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
}

/* ── Newsletter ────────────────────────────────────────── */
function handleNewsletterSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('nlEmail')?.value;
  if (!email) return;
  showToast('🎉 Subscribed! Your 10% discount code will arrive on WhatsApp.');
  openWhatsApp(`Hi! I subscribed with email: ${email}. Please share my 10% discount code.`);
  e.target.reset();
}

/* ── Scroll to Section ─────────────────────────────────── */
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ── Active nav ────────────────────────────────────────── */
function initActiveNav() {
  const path = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href')?.split('/').pop()?.split('?')[0];
    if (href === path || (!path && href === 'index.html')) link.classList.add('active');
  });
}

/* ── Init ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHamburger();
  initScrollAnimations();
  initBillboard();
  initFilters();
  renderProducts('all');
  renderReviews(6);
  renderFAQ();
  initActiveNav();

  document.getElementById('searchBtn')?.addEventListener('click', openSearch);
  document.getElementById('searchInput')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.value.trim()) doSearch(e.target.value.trim());
  });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') { closeSearch(); document.body.style.overflow = ''; }
  });

  const urlParams = new URLSearchParams(window.location.search);
  const filterParam = urlParams.get('filter');
  if (filterParam) {
    const btn = document.querySelector(`.filter-btn[data-filter="${filterParam}"]`);
    if (btn) btn.click();
  }
});

/* ── Expose to window ──────────────────────────────────── */
window.orderOnWhatsApp = orderOnWhatsApp;
window.openWhatsApp = openWhatsApp;
window.openSearch = openSearch;
window.closeSearch = closeSearch;
window.doSearch = doSearch;
window.handleNewsletterSubmit = handleNewsletterSubmit;
window.scrollToSection = scrollToSection;
window.toggleFAQ = toggleFAQ;
window.PRODUCTS = PRODUCTS;
window.renderProductCard = renderProductCard;
window.formatPrice = formatPrice;
window.starsHTML = starsHTML;
window.showToast = showToast;
window.waLink = waLink;
window.CXE_PHONE = CXE_PHONE;
window.CXE_EMAIL = CXE_EMAIL;
