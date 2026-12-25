try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
if (!window.location.hash) { try { window.scrollTo(0, 0); } catch (e) {} }
const UPI_ID = 'santoshkumarkgg321@okhdfcbank';
const selected = new Set();

// Edit each folder's name and size independently below.
const folders = [
  {name:'BEST MOM_SON',size:'1.6GB'},
 {name:'mum son 8 ind 166 videos',size:'1GB'},
 {name:'Indian pedomom',size:'1.5GB'},
 {name:'mum son 8 ind 166 videos',size:'1.3GB'},
 {name:'PED0MOM 1 68v',size:'1.4GB'},
 {name:'Sleepingg m0mm 112 vid.zip',size:'1.3GB'},
 {name:'M0m sleeping rec.zip',size:'704MB'},
 {name:'mom & son.zip',size:'1.4GB'},
 {name:'young MuM with son',size:'1.2GB'},
 {name:'desi BHABHI collection by omen',size:'1GB'},
 {name:'desi new',size:'1.6GB'},
 {name:'DESUU LEAKS HOT COLLECTION',size:'715MB'},
 {name:'SPY ON M00m',size:'939MB'},
 {name:'BEST INDi CiPi',size:'1.7GB'},
 {name:'Cipi-8',size:'1.2GB'},
 {name:'Desi c',size:'1.1GB'},
 {name:'C13',size:'410MB'},
 {name:'C12',size:'525MB'},
 {name:'CP📂26 107 videos',size:'1.7GB'},
 {name:'C1',size:'1.1GB'},
 {name:'C5',size:'1.9GB'},
 {name:'C9',size:'869MB'},
 {name:'Cipe by rxgnar',size:'1.7GB'},
 {name:'Cp 6 by- D1pak.zip',size:'1.4GB'},
 {name:'New c.p. premium collection (2)',size:'1.9GB'},
 {name:'New CPP hot collection.zip',size:'1.3GB'},
 {name:'cpp4',size:'1.4GB'},
 {name:'100 VIDEO CP (1)',size:'869MB'},
 {name:'cipii1',size:'832MB'},
 {name:'indian cppp',size:'1.1GB'},
 {name:'INDIAN ciipii DATABASE',size:'1.7GB'},
 {name:'CP 10 ind 26 videos',size:'1GB'},
 {name:'best CP collection',size:'866MB'},
 {name:'NEW CP 19 (160 Vids)',size:'1.1GB'},
 {name:'NEW CP 21 (110 Vids)',size:'1.2GB'},
 {name:'Indian Cp1',size:'929MB'},
 {name:'5 must primium ©️ 𝙋 collection ❤️',size:'1.5GB'},
 {name:'4 must primium ©️ 𝙋 collection ❤️',size:'1.6GB'},
 {name:'2 must primium ©️ 𝙋 collection ❤️',size:'1.2GB'},
 {name:'1 must primium ©️ 𝙋 collection ❤️',size:'1GB'},
 {name:'Foreign Cp2',size:'1.6GB'},
 {name:'Foreign Cp',size:'1.5GB'},
 {name:'Foreignn Cipi BEST',size:'1.9GB'},
 {name:'R@ppe Best Collection',size:'1.8GB'},
 {name:'tied up collection',size:'1.5 GB'},
 {name:'premium Rp @roman69',size:'1GB'},
 {name:'jungle RP special',size:'1.6GB'},
 {name:'rp 1',size:'888MB'},
 {name:'Rp 5',size:'1.4GB'},
 {name:'rp3',size:'877MB'},
 {name:'rp2',size:'526MB'},
 {name:'F#RECD',size:'1.4GB'},
 {name:'Forced new',size:'1GB'},
 {name:'indian cp',size:'1.5 GB'},
 {name:'F#RECD',size:'1.5 GB'},
 {name:'grapexrapz1',size:'1.2GB'},
 {name:'new RP folder',size:'723MB'},
 {name:'real RP2',size:'1.4GB'},
 {name:'best RP by rxgnar',size:'1.2GB'},
 {name:'Sleeping S!s rec (indian)',size:'1.2GB'},
 {name:'hot sℹ️s',size:'1GB'},
 {name:'sis 6',size:'985MB'},
 {name:'sis 5',size:'873MB'},
 {name:'sis 7',size:'890MB'},
 {name:'real sℹ️s 3',size:'1.4GB'},
 {name:'real sℹ️s 2',size:'1GB'},
 {name:'Sleeping S!s rec (indian)',size:'1.9GB'},
 {name:'Pakistani bro sis',size:'348MB'},
 {name:'best br0 s!s by raxgnar',size:'1.2GB'},
 {name:'1 must primium ©️ 𝙋 collection 💖 (2)',size:'1.5 GB'},
 {name:'Candidd collection by rxgnar',size:'934MB'},
 {name:'INDIAN CANDID',size:'1.4GB'},
 {name:'best RP by rxgnar',size:'1.1GB'},
 {name:'teen Rp1',size:'1.2GB'},
 {name:'grapexrapz1',size:'848MB'},
 {name:'hot mms desi',size:'1.3GB'},
 {name:'candiddd Foreign by itsscoutt98',size:'264MB'},
 {name:'hola sisyy',size:'1.1GB'},
 {name:'SISTERR7',size:'456MB'},
 {name:'Forced new',size:'1.5 GB'},
 {name:'sipi-7',size:'1.5 GB'},
  { name: 'AMATUREEE indian hd', size: '1GB' },
  { name: 'BREASTMILK fantasy part 2', size: '1.1GB' },
  { name: 'BREASTMILK fantasy', size: '1.7GB' },
  { name: 'desi BHABHI collection by omen', size: '985MB' },
  { name: 'DESII LEKKS HOT COLLECTION', size: '715MB' },
  { name: 'female_domination', size: '1.1GB' },
  { name: 'JUNGLE KAND', size: '1.4GB' },
  { name: 'jungle RP special', size: '1.6GB' },
  { name: 'OYOOO leakss HIGH QUALITY', size: '1.4GB' },
  { name: 'Romace with audio', size: '1.2GB' },
  { name: 'UNIFORM sexx', size: '1.1GB' },
  { name: 'zoop0rn', size: '1.7GB' },
  { name: 'femboy domination 108 vid', size: '1GB' },
  { name: 'outdoor by rxgnar', size: '1GB' },
  { name: 'premium Rp @roman69', size: '720MB' },
  { name: 'SHOWERR S3xx', size: '1.1GB' },
  { name: 'TEEN indi studentsss', size: '1.1GB' },
  { name: 'TUTION collection', size: '546MB' },
  { name: 'TELGU HOTT COLLECTION', size: '1.5GB' },
  { name: 'telgu clear audio', size: '869MB' },
  { name: 'trans foreign', size: '881MB' },
  { name: 'TRANS hotyy', size: '602MB' },
  { name: 'best br0 s!s by raxgnar', size: '1.1GB' },
  { name: 'bhabhi collection', size: '934MB' }
];

const $ = id => document.getElementById(id);
const grid = $('folderGrid');

document.querySelectorAll('video').forEach(video =>
  video.addEventListener('contextmenu', event => event.preventDefault())
);

// Require an explicit 18+ confirmation before exposing any page content.
const ageGate = $('ageGate');
function unlockAgeGate() {
  try { sessionStorage.setItem('studyMaterialAdultConfirmed', 'yes'); } catch (e) {}
  if (ageGate) {
    ageGate.hidden = true;
    ageGate.style.display = 'none';
    ageGate.setAttribute('aria-hidden', 'true');
  }
  document.body.classList.remove('age-locked');
  document.body.style.overflow = '';
}
function lockForAge() {
  let accepted = false;
  try { accepted = sessionStorage.getItem('studyMaterialAdultConfirmed') === 'yes'; } catch (e) {}
  if (accepted) {
    unlockAgeGate();
  } else if (ageGate) {
    ageGate.hidden = false;
    ageGate.style.display = '';
    document.body.classList.add('age-locked');
  }
}
document.addEventListener('click', event => {
  const confirmBtn = event.target.closest('#confirmAdult');
  if (confirmBtn) {
    event.preventDefault();
    unlockAgeGate();
    return;
  }
  const leaveBtn = event.target.closest('#leaveSite');
  if (leaveBtn) {
    event.preventDefault();
    if (ageGate) {
      ageGate.innerHTML =
        '<div class="age-gate-card"><div class="age-gate-mark">18<span>+</span></div><h1>Access <i>restricted.</i></h1><p>This portal is strictly for adults aged 18 and above. You cannot continue.</p></div>';
    }
    document.body.classList.add('age-locked');
  }
});
lockForAge();

function amount(n) {
  if (n < 1) return null;
  if (n === 1) return 100;
  if (n <= 5) return 300;
  if (n <= 10) return 500;
  if (n <= 20) return 700;
  return 1000;
}
function sorted() {
  return [...selected].sort((a, b) => a - b);
}
function parseSizeGB(sizeStr) {
  const m = String(sizeStr || '').match(/([\d.]+)\s*(gb|mb)/i);
  if (!m) return 0;
  const val = parseFloat(m[1]);
  return m[2].toLowerCase() === 'mb' ? val / 1024 : val;
}
function totalSizeLabel() {
  const total = sorted().reduce((sum, i) => sum + parseSizeGB(folders[i - 1].size), 0);
  return total === 0 ? '0 GB' : `~${Number.isInteger(total) ? total : total.toFixed(1)} GB`;
}


function render() {
  const q = ($('search')?.value || '').trim().toLowerCase();
  grid.innerHTML = '';
  folders.forEach((folder, index) => {
    const i = index + 1;
    const title = folder.name;
    if (
      q &&
      !title.toLowerCase().includes(q) &&
      !String(i).includes(q) &&
      !folder.size.toLowerCase().includes(q)
    ) {
      return;
    }
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'folder' + (selected.has(i) ? ' selected' : '');
    const name = document.createElement('span');
    name.textContent = title;
    name.style.display = 'block';
    const size = document.createElement('small');
    size.textContent = folder.size;
    size.style.display = 'block';
    size.style.marginTop = '4px';
    size.style.opacity = '.8';
    b.append(name, size);
    b.setAttribute('aria-pressed', String(selected.has(i)));
    b.addEventListener('click', () => {
      selected.has(i) ? selected.delete(i) : selected.add(i);
      currentOrderId = '';
      render();
      const fresh = grid.children[index];
      if (fresh) fresh.classList.add('pop-anim');
    });
    grid.appendChild(b);
  });

  const n = selected.size;
  const p = amount(n);
  const left = Math.max(0, 1 - n);
  $('cartCount').textContent = n;
  $('selectedNum').textContent = n;
  $('selectionHint').textContent = n ? `${n} folder${n === 1 ? '' : 's'} selected` : 'No folders selected yet.';
  $('remainingText').textContent = left
    ? 'Choose at least 1 folder to continue'
    : n === folders.length
      ? 'All folders selected'
      : 'Selection updated';
  $('progressPercent').textContent = `${Math.min(100, Math.round((n / folders.length) * 100))}%`;
  $('progressBar').style.width = `${Math.min(100, Math.round((n / folders.length) * 100))}%`;
  const sz = totalSizeLabel();
  if ($('selectedSize')) $('selectedSize').textContent = sz;
  $('estimatedTotal').textContent = p === null ? '—' : `₹${p}`;
  const mBar = $('mobileCartBar');
  if (mBar) {
    if (n > 0) {
      $('mobileCartCount').textContent = `${n} folder${n === 1 ? '' : 's'} selected`;
      $('mobileCartMeta').textContent = `${sz} · ₹${p}`;
    }
    syncMobileCartBar();
  }
  $('pricingNote').textContent =
    n === 0
      ? 'Select folders to see your total.'
      : n === 1
        ? '1 folder · ₹100'
        : n <= 5
          ? '2–5 folders · ₹300'
          : n <= 10
            ? '6–10 folders · ₹500'
            : n <= 20
              ? '11–20 folders · ₹700'
              : '21–105 folders · ₹1,000';
  $('reviewOrder').disabled = !(n >= 1 && p !== null);
}

let currentOrderId = '';
let qrTimerInterval = null;
const QR_DURATION = 300; // 5 minutes

function ensureOrderId() {
  if (!currentOrderId) {
    currentOrderId = 'SM-' + Date.now().toString(36).toUpperCase().slice(-6);
  }
  const el = $('currentOrderId');
  if (el) el.textContent = currentOrderId;
  return currentOrderId;
}

function stopQrTimer() {
  if (qrTimerInterval) {
    clearInterval(qrTimerInterval);
    qrTimerInterval = null;
  }
}

function startQrTimer() {
  stopQrTimer();
  let left = QR_DURATION;
  const timerEl = $('qrTimer');
  const barEl = $('qrProgressBar');
  const renderTimer = () => {
    const m = String(Math.floor(left / 60)).padStart(2, '0');
    const s = String(left % 60).padStart(2, '0');
    if (timerEl) timerEl.textContent = `${m}:${s}`;
    if (barEl) barEl.style.width = `${Math.max(0, (left / QR_DURATION) * 100)}%`;
  };
  const box = $('qrStatusBox');
  const title = $('qrStatusTitle');
  const sub = $('qrStatusSub');
  const btn = $('sendOrderToTelegram');
  if (box) box.classList.remove('expired');
  if (title) title.textContent = 'Waiting for payment verification…';
  if (sub) sub.textContent = "If you have already paid and weren't redirected automatically, tap below to copy your Order ID & send it manually so our bot can verify your payment.";
  if (btn) btn.classList.remove('attention');
  renderTimer();
  qrTimerInterval = setInterval(() => {
    left--;
    if (left <= 0) {
      left = 0;
      renderTimer();
      stopQrTimer();
      if (timerEl) timerEl.textContent = '00:00';
      const box = $('qrStatusBox');
      const title = $('qrStatusTitle');
      const sub = $('qrStatusSub');
      const btn = $('sendOrderToTelegram');
      if (box) box.classList.add('expired');
      if (title) title.textContent = 'Payment not verified yet.';
      if (sub) sub.textContent = 'If you have already paid and were not redirected automatically, click the button below to manually send your Order ID — our bot will verify your payment.';
      if (btn) btn.classList.add('attention');
      return;
    }
    renderTimer();
  }, 1000);
}

function syncMobileCartBar() {
  const mBar = $('mobileCartBar');
  if (!mBar) return;
  const anyModalOpen = !!document.querySelector('.modal.open, .lightbox.open');
  const catalogEl = $('catalog');
  let inCatalog = true;
  if (catalogEl) {
    const rect = catalogEl.getBoundingClientRect();
    inCatalog = rect.top < window.innerHeight * 0.85 && rect.bottom > 120;
  }
  if (selected.size > 0 && !anyModalOpen && inCatalog) {
    mBar.hidden = false;
  } else {
    mBar.hidden = true;
  }
}

function openModal(id) {
  $(id).classList.add('open');
  $(id).setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (id === 'paymentModal') {
    ensureOrderId();
    startQrTimer();
  }
  syncMobileCartBar();
  if (id === 'supportModal') {
    const video = $('supportHelpVideo');
    if (video) {
      video.currentTime = 0;
      const playAttempt = video.play();
      if (playAttempt && playAttempt.catch) playAttempt.catch(() => {});
    }
  }
}
function closeModal(id) {
  $(id).classList.remove('open');
  $(id).setAttribute('aria-hidden', 'true');
  if (id === 'supportModal') {
    const video = $('supportHelpVideo');
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  }
  if (id === 'paymentModal') stopQrTimer();
  if (!document.querySelector('.modal.open')) document.body.style.overflow = '';
  syncMobileCartBar();
}

function updateOrder() {
  const n = selected.size;
  const p = amount(n);
  $('modalFolderList').innerHTML = '';
  sorted().forEach(i => {
    const item = document.createElement('span');
    item.textContent = `${folders[i - 1].name} · ${folders[i - 1].size}`;
    $('modalFolderList').appendChild(item);
  });
  $('reviewCount').textContent = `${n} folder${n === 1 ? '' : 's'} · ${totalSizeLabel()}`;
  $('reviewTotal').textContent = `₹${p}`;
  $('payAmount').textContent = p;
  ensureOrderId();
  $('payUpi').textContent = UPI_ID;
  $('upiPayAmount').textContent = p;
  $('upiPay').href = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent('Gyan Kumar Gupta')}&am=${p}&cu=INR&tn=${encodeURIComponent('Study Material Order')}`;
}

$('search').addEventListener('input', render);
$('clearSelection').addEventListener('click', () => {
  selected.clear();
  currentOrderId = '';
  render();
});
$('selectAll').addEventListener('click', () => {
  for (let i = 1; i <= folders.length; i++) selected.add(i);
  currentOrderId = '';
  render();
});
if ($('mobileReviewBtn')) $('mobileReviewBtn').addEventListener('click', () => { updateOrder(); openModal('reviewModal'); });
$('reviewOrder').addEventListener('click', () => {
  updateOrder();
  openModal('reviewModal');
});
$('toDetails').type = 'button';
$('toDetails').addEventListener('click', event => {
  event.preventDefault();
  updateOrder();
  closeModal('reviewModal');
  openModal('paymentModal');
});
$('copyUpi').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(UPI_ID);
    $('copyUpi').textContent = 'COPIED ✓';
  } catch (e) {
    alert('UPI ID: ' + UPI_ID);
  }
});

function makeOrderSummary() {
  const orderId = ensureOrderId();
  const n = selected.size;
  const p = amount(n);
  return [
    '🛍️ NEW FOLDER ORDER — STUDY MATERIAL',
    '',
    `📌 Order ID: ${orderId}`,
    '',
    `📂 SELECTED FOLDERS (${n}):`,
    ...sorted().map((i, index) => `${index + 1}. ${folders[i - 1].name} — ${folders[i - 1].size}`),
    '',
    `📦 Total Folders: ${n} (${totalSizeLabel()})`,
    `💰 Total Amount: ₹${p}`,
    '',
    'Payment completed. Please verify my order and share the Google Drive links.'
  ].join('\n');
}

$('sendOrderToTelegram').addEventListener('click', async () => {
  if (!selected.size) {
    alert('Please select at least one folder first.');
    return;
  }
  const orderId = ensureOrderId();
  const summary = makeOrderSummary();
  try {
    await navigator.clipboard.writeText(summary);
  } catch (error) {
    const temp = document.createElement('textarea');
    temp.value = summary;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.focus();
    temp.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(temp);
  }
  stopQrTimer();
  closeModal('paymentModal');
  openModal('finalModal');
});

document.querySelectorAll('[data-close]').forEach(b =>
  b.addEventListener('click', () => closeModal(b.dataset.close))
);
document.querySelectorAll('.modal').forEach(m =>
  m.addEventListener('click', e => {
    if (e.target === m) closeModal(m.id);
  })
);
const supportNavLink = $('supportNavLink');
if (supportNavLink) {
  supportNavLink.addEventListener('click', e => {
    e.preventDefault();
    openModal('supportModal');
  });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal.open').forEach(m => closeModal(m.id));
  }
});

try {
  render();
} catch (error) {
  console.error('Folder list render failed:', error);
}

// In-page image/video lightbox
const gallerySets = {
  previews: [
    ...Array.from({ length: 4 }, (_, i) => ({
      src: `screenshot${i + 1}.png`,
      label: `PREVIEW ${String(i + 1).padStart(2, '0')}`,
      type: 'image'
    })),
    { src: 'screenshot.mp4', label: 'VIDEO PREVIEW', type: 'video' }
  ],
  sales: [
    ...['sale.png', 'sale2.png', 'sale3.png', 'sale4.png'].map((src, i) => ({
      src,
      label: `SALE / ${String(i + 1).padStart(2, '0')}`,
      type: 'image'
    })),
    { src: 'sale.mp4', label: 'SALE VIDEO', type: 'video' }
  ]
};
let activeGallery = 'previews',
  activeImage = 0,
  touchStartX = 0;
const lightbox = $('lightbox');

function showGalleryImage() {
  const item = gallerySets[activeGallery][activeImage];
  const img = $('lightboxImage');
  const video = $('lightboxVideo');
  video.pause();
  video.removeAttribute('src');
  video.load();
  if (item.type === 'video') {
    img.hidden = true;
    video.hidden = false;
    video.src = item.src;
    video.load();
    const play = video.play();
    if (play && play.catch) play.catch(() => {});
  } else {
    video.hidden = true;
    img.hidden = false;
    img.src = item.src;
    img.alt = item.label;
  }
  $('lightboxCaption').textContent = `${item.label}  ·  ${activeImage + 1} / ${gallerySets[activeGallery].length}`;
}
function openGallery(name, index) {
  activeGallery = name;
  activeImage = index;
  showGalleryImage();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeGallery() {
  const video = $('lightboxVideo');
  video.pause();
  video.removeAttribute('src');
  video.load();
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
function moveGallery(step) {
  const count = gallerySets[activeGallery].length;
  activeImage = (activeImage + step + count) % count;
  showGalleryImage();
}

document.querySelectorAll('.gallery-open').forEach(el =>
  el.addEventListener('click', e => {
    e.preventDefault();
    openGallery(el.dataset.gallery, Number(el.dataset.index));
  })
);
$('lightboxClose').addEventListener('click', closeGallery);
$('lightboxPrev').addEventListener('click', () => moveGallery(-1));
$('lightboxNext').addEventListener('click', () => moveGallery(1));
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeGallery();
});
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeGallery();
  if (e.key === 'ArrowLeft') moveGallery(-1);
  if (e.key === 'ArrowRight') moveGallery(1);
});
lightbox.addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
lightbox.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) > 45) moveGallery(dx < 0 ? 1 : -1);
}, { passive: true });

// Lightweight mobile + PC interactions (v11)
(() => {
  const targets = document.querySelectorAll(
    '.membership-feature, .catalog-section .section-heading, .catalog-main, .cart-panel, .preview, .bot-support-cta, .sales-grid a'
  );
  targets.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach(el => io.observe(el));
  } else {
    targets.forEach(el => el.classList.add('in-view'));
  }

  const bump = el => {
    if (!el) return;
    el.classList.remove('bump-anim');
    void el.offsetWidth;
    el.classList.add('bump-anim');
  };
  document.addEventListener('click', e => {
    if (e.target.closest('.folder, #selectAll, #clearSelection')) {
      bump(document.getElementById('cartCount'));
      bump(document.getElementById('selectedNum'));
      bump(document.getElementById('selectedSize'));
      bump(document.getElementById('estimatedTotal'));
    }
  });
})();


// Disable text copy, cut & right-click menu outside form inputs (v17)
(() => {
  const isEditable = el => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
  document.addEventListener('selectstart', e => {
    if (!isEditable(e.target)) e.preventDefault();
  });
  document.addEventListener('copy', e => {
    if (!isEditable(e.target)) e.preventDefault();
  });
  document.addEventListener('cut', e => {
    if (!isEditable(e.target)) e.preventDefault();
  });
  document.addEventListener('contextmenu', e => {
    if (!isEditable(e.target)) e.preventDefault();
  });
})();

window.addEventListener('scroll', syncMobileCartBar, { passive: true });
window.addEventListener('resize', syncMobileCartBar, { passive: true });
