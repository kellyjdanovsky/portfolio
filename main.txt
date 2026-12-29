// Logique interactive du dossier éditorial
let activeFilter = 'all';
const openIds = new Set(['exp-data-entry', 'exp-tresorier']);
let allExpanded = false;
let toastTimer = null;

function showToast(text) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = text;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

function copyText(value, message) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(value).then(() => showToast(message)).catch(() => fallbackCopy(value, message));
  } else {
    fallbackCopy(value, message);
  }
}

function fallbackCopy(value, message) {
  const ta = document.createElement('textarea');
  ta.value = value;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(message);
  } catch (e) {
    showToast('Copie manuelle requise.');
  }
  document.body.removeChild(ta);
}

function renderLedger() {
  const container = document.getElementById('ledgerList');
  const countLabel = document.getElementById('ledgerCountLabel');
  const toggleBtn = document.getElementById('toggleAllRows');
  if (!container) return;

  const list = activeFilter === 'all'
    ? EXPERIENCES
    : EXPERIENCES.filter(item => item.category === activeFilter);

  if (countLabel) {
    const n = String(list.length).padStart(2, '0');
    countLabel.textContent = `${n} ENTRÉE${list.length > 1 ? 'S' : ''}`;
  }

  container.innerHTML = list.map((exp, idx) => {
    const isOpen = openIds.has(exp.id);
    const num = String(idx + 1).padStart(2, '0');
    const tasksHtml = exp.tasks.map(t => `<li>${t}</li>`).join('');
    return `
      <article class="ledger-row${isOpen ? ' open' : ''}" data-id="${exp.id}">
        <button type="button" class="ledger-trigger" aria-expanded="${isOpen}">
          <span class="row-num">${num}</span>
          <span class="row-period">${exp.period}</span>
          <span>
            <span class="row-mobile-meta">
              <span class="m-num">${num}</span>
              <span class="m-period">${exp.period}</span>
              <span class="m-domain">${exp.categoryLabel}</span>
            </span>
            <span class="row-title">${exp.title}</span>
            <span class="row-org">${exp.org}</span>
          </span>
          <span class="row-domain">${exp.categoryLabel}</span>
          <span class="row-plus" aria-hidden="true">+</span>
        </button>
        <div class="ledger-body">
          <ul class="ledger-tasks">${tasksHtml}</ul>
        </div>
      </article>
    `;
  }).join('');

  allExpanded = list.length > 0 && list.every(item => openIds.has(item.id));
  if (toggleBtn) {
    toggleBtn.textContent = allExpanded ? 'Tout replier' : 'Tout déplier';
  }
}

function initNavigation() {
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const railLinks = Array.from(document.querySelectorAll('#railNav .rail-link'));
  const progress = document.getElementById('railProgress');

  function updateRail() {
    const y = window.scrollY + 180;
    let activeIdx = 0;
    sections.forEach((sec, idx) => {
      if (sec.offsetTop <= y) activeIdx = idx;
    });
    railLinks.forEach((link, idx) => {
      link.classList.toggle('active', idx === activeIdx);
    });
    if (progress && railLinks[activeIdx]) {
      progress.style.transform = `translateY(${railLinks[activeIdx].offsetTop}px)`;
      progress.style.height = `${railLinks[activeIdx].offsetHeight}px`;
    }
  }

  window.addEventListener('scroll', updateRail, { passive: true });
  updateRail();

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
      mobileBtn.textContent = open ? 'Fermer' : 'Sommaire';
    });
    mobileDrawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.textContent = 'Sommaire';
      });
    });
  }
}

function initInteractions() {
  const tabs = document.getElementById('ledgerTabs');
  if (tabs) {
    tabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      activeFilter = btn.dataset.filter || 'all';
      tabs.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderLedger();
    });
  }

  const ledgerList = document.getElementById('ledgerList');
  if (ledgerList) {
    ledgerList.addEventListener('click', (e) => {
      const trigger = e.target.closest('.ledger-trigger');
      if (!trigger) return;
      const row = trigger.closest('.ledger-row');
      if (!row) return;
      const id = row.dataset.id;
      if (openIds.has(id)) {
        openIds.delete(id);
      } else {
        openIds.add(id);
      }
      renderLedger();
    });
  }

  const toggleAll = document.getElementById('toggleAllRows');
  if (toggleAll) {
    toggleAll.addEventListener('click', () => {
      const list = activeFilter === 'all'
        ? EXPERIENCES
        : EXPERIENCES.filter(item => item.category === activeFilter);
      if (allExpanded) {
        list.forEach(item => openIds.delete(item.id));
      } else {
        list.forEach(item => openIds.add(item.id));
      }
      renderLedger();
    });
  }

  const copyCover = document.getElementById('copyEmailCover');
  if (copyCover) {
    copyCover.addEventListener('click', () => {
      copyText('fortunakelly0@gmail.com', 'Copié : fortunakelly0@gmail.com');
    });
  }

  document.querySelectorAll('.copy-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.copy;
      if (val) copyText(val, 'Copié : ' + val);
    });
  });

  const printRail = document.getElementById('printRail');
  if (printRail) {
    printRail.addEventListener('click', () => window.print());
  }
  const printMobile = document.getElementById('printMobile');
  if (printMobile) {
    printMobile.addEventListener('click', () => window.print());
  }

  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const subject = document.getElementById('senderSubject').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      if (!name || !email || !subject || !message) {
        feedback.style.color = '#991b1b';
        feedback.textContent = 'Merci de renseigner tous les champs.';
        showToast('Formulaire incomplet.');
        return;
      }

      const body = `Bonjour Kelly Fortuna,\n\n${message}\n\nCordialement,\n${name} (${email})`;
      const mailto = `mailto:fortunakelly0@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      feedback.style.color = 'var(--gold)';
      feedback.textContent = 'Courriel prêt — ouverture de votre messagerie.';
      showToast('Brouillon de courriel préparé.');

      const a = document.createElement('a');
      a.href = mailto;
      a.click();
      form.reset();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderLedger();
  initNavigation();
  initInteractions();
  initSculpt3D();
});
