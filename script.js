const UPI_ID = 'santoshkumarkgg321@okhdfcbank';
const selected = new Set();

// Edit each folder's name and size independently below.
const folders = Array.from({ length: 105 }, (_, idx) => ({
  name: `GTA ${String(idx + 1).padStart(idx + 1 >= 100 ? 3 : 2, '0')}`,
  size: '1.5GB'
}));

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
  $('estimatedTotal').textContent = p === null ? '—' : `₹${p}`;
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

function openModal(id) {
  $(id).classList.add('open');
  $(id).setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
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
  if (!document.querySelector('.modal.open')) document.body.style.overflow = '';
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
  $('reviewCount').textContent = `${n} folders selected`;
  $('reviewTotal').textContent = `₹${p}`;
  $('payAmount').textContent = p;
  $('payUpi').textContent = UPI_ID;
  $('upiPayAmount').textContent = p;
  $('upiPay').href = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent('Gyan Kumar Gupta')}&am=${p}&cu=INR&tn=${encodeURIComponent('Study Material Order')}`;
}

$('search').addEventListener('input', render);
$('clearSelection').addEventListener('click', () => {
  selected.clear();
  render();
});
$('selectAll').addEventListener('click', () => {
  for (let i = 1; i <= folders.length; i++) selected.add(i);
  render();
});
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
  const orderId = 'SM-' + Date.now().toString(36).toUpperCase();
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
    `📦 Total Folders: ${n}`,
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
    ...Array.from({ length: 5 }, (_, i) => ({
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


// Lightweight premium interactions (v10)
(() => {
  // 1. Top scroll progress bar
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        bar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : '0%';
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // 2. Scroll-reveal sections & cards via IntersectionObserver
  const targets = document.querySelectorAll(
    '.membership-feature, .catalog-section .section-heading, .catalog-main, .cart-panel, .preview, .bot-support-cta, .sales-grid a'
  );
  targets.forEach((el, i) => {
    el.classList.add('reveal');
    if (el.matches('.preview, .sales-grid a')) {
      el.style.transitionDelay = `${(i % 5) * 65}ms`;
    }
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(el => io.observe(el));
  } else {
    targets.forEach(el => el.classList.add('in-view'));
  }

  // 3. Subtle bump animation on cart counters & total when folders change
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
      bump(document.getElementById('estimatedTotal'));
    }
  });
})();
