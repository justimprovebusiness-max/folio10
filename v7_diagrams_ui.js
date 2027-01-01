/* Folio 10 — Subject-Scoped Textbook Diagrams Vault (Maths & Science only, Zero Floating Clutter) */
(function () {
  'use strict';
  const ALL_DATA = window.FOLIO10_V7_DIAGRAMS || [];
  let currentSubject = 'science';
  let activeCat = 'All';

  function getScopedData() {
    if (!currentSubject) return ALL_DATA;
    return ALL_DATA.filter(d => d.subject === currentSubject);
  }

  function ensureModal() {
    if (document.getElementById('f10DiagModal')) return;
    const style = document.createElement('style');
    style.textContent = `
      #f10DiagModal {
        position: fixed; inset: 0; z-index: 10010; display: none;
        background: rgba(0,0,0,0.52); backdrop-filter: blur(3px);
        align-items: center; justify-content: center; padding: 14px;
      }
      #f10DiagModal.open { display: flex; }
      .f10d-box {
        width: 100%; max-width: 920px; max-height: 90dvh; display: flex; flex-direction: column;
        background: #f8f9fb; color: #111827; border-radius: 16px; overflow: hidden;
        border: 1px solid #e5e7eb; box-shadow: 0 24px 60px rgba(0,0,0,0.28);
        font-family: Inter, system-ui, sans-serif;
      }
      html.dark .f10d-box { background: #0e1117; color: #f3f4f6; border-color: #1f2937; }
      .f10d-hdr { display: flex; justify-content: space-between; align-items: center; padding: 14px 18px; border-bottom: 1px solid #e5e7eb; flex-shrink: 0; }
      html.dark .f10d-hdr { border-color: #1f2937; }
      .f10d-tabs { display: flex; gap: 6px; padding: 10px 18px; overflow-x: auto; border-bottom: 1px solid #e5e7eb; flex-shrink: 0; }
      html.dark .f10d-tabs { border-color: #1f2937; }
      .f10d-tab { padding: 5px 12px; border-radius: 8px; border: 1px solid #d1d5db; background: transparent; color: inherit; font-size: 11.5px; font-weight: 600; cursor: pointer; white-space: nowrap; }
      .f10d-tab.active { background: #111827; color: #fff; border-color: #111827; }
      html.dark .f10d-tab.active { background: #f3f4f6; color: #111827; border-color: #f3f4f6; }
      .f10d-grid {
        flex: 1 1 auto; min-height: 0; overflow-y: auto; -webkit-overflow-scrolling: touch;
        padding: 16px 18px; display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 14px;
      }
      .f10d-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
      html.dark .f10d-card { background: #151922; border-color: #1f2937; }
      .f10d-card svg { width: 100%; height: auto; display: block; border-radius: 8px; }
    `;
    document.head.appendChild(style);

    const modal = document.createElement('div');
    modal.id = 'f10DiagModal';
    modal.innerHTML = `
      <div class="f10d-box">
        <div class="f10d-hdr">
          <div>
            <div id="f10DiagTitle" style="font-size:15px;font-weight:700;">Textbook Diagrams</div>
            <div id="f10DiagSub" style="font-size:11px;opacity:0.65;"></div>
          </div>
          <button id="f10DiagClose" type="button" style="border:1px solid #d1d5db;background:transparent;color:inherit;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:600;cursor:pointer;">Close</button>
        </div>
        <div class="f10d-tabs" id="f10DiagTabs"></div>
        <div class="f10d-grid" id="f10DiagGrid"></div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
    document.getElementById('f10DiagClose').addEventListener('click', () => modal.classList.remove('open'));
  }

  function renderTabs() {
    const scoped = getScopedData();
    const cats = [...new Set(scoped.map(d => d.cat))];
    const el = document.getElementById('f10DiagTabs');
    if (cats.length <= 1) {
      el.style.display = 'none';
      return;
    }
    el.style.display = 'flex';
    const tabs = ['All', ...cats];
    el.innerHTML = tabs.map(c => `<button type="button" class="f10d-tab ${c === activeCat ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
    el.querySelectorAll('.f10d-tab').forEach(b => b.addEventListener('click', () => {
      activeCat = b.dataset.cat; renderTabs(); renderGrid();
    }));
  }

  function renderGrid() {
    const scoped = getScopedData();
    const list = activeCat === 'All' ? scoped : scoped.filter(d => d.cat === activeCat);
    document.getElementById('f10DiagGrid').innerHTML = list.map(d => `
      <div class="f10d-card">
        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;opacity:0.6;">${d.cat} • ${d.board}</div>
        <div style="font-size:13px;font-weight:700;line-height:1.25;">${d.title}</div>
        ${d.svg}
        <div style="font-size:11px;opacity:0.75;line-height:1.4;">${d.caption}</div>
      </div>
    `).join('');
  }

  function open(subject) {
    ensureModal();
    currentSubject = (subject === 'maths' || subject === 'science') ? subject : 'science';
    activeCat = 'All';
    const scoped = getScopedData();
    const titleLabel = currentSubject === 'maths' ? 'Maths & Geometry Diagrams' : 'Science Diagrams';
    document.getElementById('f10DiagTitle').textContent = titleLabel;
    document.getElementById('f10DiagSub').textContent = `${scoped.length} Board-Ready SVGs • CBSE & Maharashtra SSC`;
    renderTabs();
    renderGrid();
    document.getElementById('f10DiagModal').classList.add('open');
  }

  function close() {
    document.getElementById('f10DiagModal')?.classList.remove('open');
  }

  window.Folio10Diagrams = {
    open,
    close,
    hasDiagrams: (subj) => ALL_DATA.some(d => d.subject === subj)
  };
})();
