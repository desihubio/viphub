try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
if (!window.location.hash) { try { window.scrollTo(0, 0); } catch (e) {} }
const UPI_ID = 'santoshkumarkgg321@okhdfcbank';
const selected = new Set();

// Edit each folder's name and size independently below.
const folders = [
  { name: 'GTA 01', size: '1.5GB' },
  { name: 'GTA 02', size: '1.5GB' },
  { name: 'GTA 03', size: '1.5GB' },
  { name: 'GTA 04', size: '1.5GB' },
  { name: 'GTA 05', size: '1.5GB' },
  { name: 'GTA 06', size: '1.5GB' },
  { name: 'GTA 07', size: '1.5GB' },
  { name: 'GTA 08', size: '1.5GB' },
  { name: 'GTA 09', size: '1.5GB' },
  { name: 'GTA 10', size: '1.5GB' },
  { name: 'GTA 11', size: '1.5GB' },
  { name: 'GTA 12', size: '1.5GB' },
  { name: 'GTA 13', size: '1.5GB' },
  { name: 'GTA 14', size: '1.5GB' },
  { name: 'GTA 15', size: '1.5GB' },
  { name: 'GTA 16', size: '1.5GB' },
  { name: 'GTA 17', size: '1.5GB' },
  { name: 'GTA 18', size: '1.5GB' },
  { name: 'GTA 19', size: '1.5GB' },
  { name: 'GTA 20', size: '1.5GB' },
  { name: 'GTA 21', size: '1.5GB' },
  { name: 'GTA 22', size: '1.5GB' },
  { name: 'GTA 23', size: '1.5GB' },
  { name: 'GTA 24', size: '1.5GB' },
  { name: 'GTA 25', size: '1.5GB' },
  { name: 'GTA 26', size: '1.5GB' },
  { name: 'GTA 27', size: '1.5GB' },
  { name: 'GTA 28', size: '1.5GB' },
  { name: 'GTA 29', size: '1.5GB' },
  { name: 'GTA 30', size: '1.5GB' },
  { name: 'GTA 31', size: '1.5GB' },
  { name: 'GTA 32', size: '1.5GB' },
  { name: 'GTA 33', size: '1.5GB' },
  { name: 'GTA 34', size: '1.5GB' },
  { name: 'GTA 35', size: '1.5GB' },
  { name: 'GTA 36', size: '1.5GB' },
  { name: 'GTA 37', size: '1.5GB' },
  { name: 'GTA 38', size: '1.5GB' },
  { name: 'GTA 39', size: '1.5GB' },
  { name: 'GTA 40', size: '1.5GB' },
  { name: 'GTA 41', size: '1.5GB' },
  { name: 'GTA 42', size: '1.5GB' },
  { name: 'GTA 43', size: '1.5GB' },
  { name: 'GTA 44', size: '1.5GB' },
  { name: 'GTA 45', size: '1.5GB' },
  { name: 'GTA 46', size: '1.5GB' },
  { name: 'GTA 47', size: '1.5GB' },
  { name: 'GTA 48', size: '1.5GB' },
  { name: 'GTA 49', size: '1.5GB' },
  { name: 'GTA 50', size: '1.5GB' },
  { name: 'GTA 51', size: '1.5GB' },
  { name: 'GTA 52', size: '1.5GB' },
  { name: 'GTA 53', size: '1.5GB' },
  { name: 'GTA 54', size: '1.5GB' },
  { name: 'GTA 55', size: '1.5GB' },
  { name: 'GTA 56', size: '1.5GB' },
  { name: 'GTA 57', size: '1.5GB' },
  { name: 'GTA 58', size: '1.5GB' },
  { name: 'GTA 59', size: '1.5GB' },
  { name: 'GTA 60', size: '1.5GB' },
  { name: 'GTA 61', size: '1.5GB' },
  { name: 'GTA 62', size: '1.5GB' },
  { name: 'GTA 63', size: '1.5GB' },
  { name: 'GTA 64', size: '1.5GB' },
  { name: 'GTA 65', size: '1.5GB' },
  { name: 'GTA 66', size: '1.5GB' },
  { name: 'GTA 67', size: '1.5GB' },
  { name: 'GTA 68', size: '1.5GB' },
  { name: 'GTA 69', size: '1.5GB' },
  { name: 'GTA 70', size: '1.5GB' },
  { name: 'GTA 71', size: '1.5GB' },
  { name: 'GTA 72', size: '1.5GB' },
  { name: 'GTA 73', size: '1.5GB' },
  { name: 'GTA 74', size: '1.5GB' },
  { name: 'GTA 75', size: '1.5GB' },
  { name: 'GTA 76', size: '1.5GB' },
  { name: 'GTA 77', size: '1.5GB' },
  { name: 'GTA 78', size: '1.5GB' },
  { name: 'GTA 79', size: '1.5GB' },
  { name: 'GTA 80', size: '1.5GB' },
  { name: 'GTA 81', size: '1.5GB' },
  { name: 'GTA 82', size: '1.5GB' },
  { name: 'GTA 83', size: '1.5GB' },
  { name: 'GTA 84', size: '1.5GB' },
  { name: 'GTA 85', size: '1.5GB' },
  { name: 'GTA 86', size: '1.5GB' },
  { name: 'GTA 87', size: '1.5GB' },
  { name: 'GTA 88', size: '1.5GB' },
  { name: 'GTA 89', size: '1.5GB' },
  { name: 'GTA 90', size: '1.5GB' },
  { name: 'GTA 91', size: '1.5GB' },
  { name: 'GTA 92', size: '1.5GB' },
  { name: 'GTA 93', size: '1.5GB' },
  { name: 'GTA 94', size: '1.5GB' },
  { name: 'GTA 95', size: '1.5GB' },
  { name: 'GTA 96', size: '1.5GB' },
  { name: 'GTA 97', size: '1.5GB' },
  { name: 'GTA 98', size: '1.5GB' },
  { name: 'GTA 99', size: '1.5GB' },
  { name: 'GTA 100', size: '1.5GB' },
  { name: 'GTA 101', size: '1.5GB' },
  { name: 'GTA 102', size: '1.5GB' },
  { name: 'GTA 103', size: '1.5GB' },
  { name: 'GTA 104', size: '1.5GB' },
  { name: 'GTA 105', size: '1.5GB' }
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
  $('telegramHandoffMessage').innerHTML =
    'Your order details are already copied to your clipboard. Open Telegram, tap <b>Start</b>, and paste them directly into the chatbox to get your Google Drive links.';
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
