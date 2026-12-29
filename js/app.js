import {
  REGIONS,
  SEASONS,
  CATEGORIES,
  SPECIALTIES,
  EXPERIENCES,
  OFFICIAL_PORTALS
} from './data.js';

const CURRENT_SEASON = 'winter';
const STORAGE_KEY = 'paldo_favorites_v1';

const state = {
  region: 'all',
  season: 'all',
  category: 'all',
  sort: 'peak',
  search: '',
  expSeason: 'all',
  favorites: loadFavorites()
};

// DOM References
const els = {
  globalSearch: document.getElementById('globalSearch'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  seasonTabs: document.getElementById('seasonTabs'),
  regionPills: document.getElementById('regionPills'),
  categoryPills: document.getElementById('categoryPills'),
  sortSelect: document.getElementById('sortSelect'),
  resultCount: document.getElementById('resultCount'),
  specialtyGrid: document.getElementById('specialtyGrid'),
  emptyState: document.getElementById('emptyState'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  emptyResetBtn: document.getElementById('emptyResetBtn'),
  expSeasonTabs: document.getElementById('expSeasonTabs'),
  experienceGrid: document.getElementById('experienceGrid'),
  portalsGrid: document.getElementById('portalsGrid'),
  detailModal: document.getElementById('detailModal'),
  modalBody: document.getElementById('modalBody'),
  closeModalBtn: document.getElementById('closeModalBtn'),
  openFavoritesBtn: document.getElementById('openFavoritesBtn'),
  favDrawerBackdrop: document.getElementById('favDrawerBackdrop'),
  closeDrawerBtn: document.getElementById('closeDrawerBtn'),
  favListContainer: document.getElementById('favListContainer'),
  favCountBadge: document.getElementById('favCountBadge'),
  statSpecialtyCount: document.getElementById('statSpecialtyCount'),
  statExpCount: document.getElementById('statExpCount'),
  toast: document.getElementById('toast')
};

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.favorites));
  } catch {
    // ignore storage quota errors
  }
  updateFavBadge();
}

function updateFavBadge() {
  els.favCountBadge.textContent = String(state.favorites.length);
}

function isFavorite(type, id) {
  return state.favorites.some((item) => item.type === type && item.id === id);
}

function toggleFavorite(type, id) {
  const idx = state.favorites.findIndex((item) => item.type === type && item.id === id);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    showToast('찜 목록에서 삭제했습니다.');
  } else {
    state.favorites.push({ type, id });
    showToast('찜 목록에 저장했습니다.');
  }
  saveFavorites();
  renderSpecialties();
  renderExperiences();
  if (!els.favDrawerBackdrop.hidden) {
    renderFavoritesDrawer();
  }
}

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove('show');
  }, 2200);
}

async function copyPhone(phone) {
  try {
    await navigator.clipboard.writeText(phone);
    showToast(`연락처(${phone})를 복사했습니다.`);
  } catch {
    showToast(`연락처: ${phone}`);
  }
}

function renderSeasonTabs() {
  els.seasonTabs.innerHTML = SEASONS.map((s) => {
    const active = state.season === s.id ? 'active' : '';
    const nowBadge = s.id === CURRENT_SEASON ? '<span class="s-now">지금 제철</span>' : '';
    return `
      <button class="season-tab ${active}" data-season="${s.id}" role="tab" aria-selected="${state.season === s.id}" type="button">
        <span class="s-icon">${s.icon}</span>
        <span class="s-meta">
          <span class="s-name">${s.name}${nowBadge}</span>
          <span class="s-months">${s.months}</span>
        </span>
      </button>
    `;
  }).join('');
}

function renderRegionPills() {
  els.regionPills.innerHTML = REGIONS.map((r) => {
    const count = r.id === 'all'
      ? SPECIALTIES.length
      : SPECIALTIES.filter((sp) => sp.regionId === r.id).length;
    const active = state.region === r.id ? 'active' : '';
    return `
      <button class="pill-btn ${active}" data-region="${r.id}" type="button">
        ${r.shortName} (${count})
      </button>
    `;
  }).join('');

  document.querySelectorAll('#koreaMapSvg .map-region').forEach((g) => {
    g.classList.toggle('active', g.dataset.region === state.region);
  });
}

function renderCategoryPills() {
  els.categoryPills.innerHTML = CATEGORIES.map((c) => {
    const active = state.category === c.id ? 'active' : '';
    return `
      <button class="pill-btn ${active}" data-category="${c.id}" type="button">
        ${c.name}
      </button>
    `;
  }).join('');
}

function getFilteredSpecialties() {
  const q = state.search.trim().toLowerCase();
  let list = SPECIALTIES.filter((sp) => {
    if (state.region !== 'all' && sp.regionId !== state.region) return false;
    if (state.season !== 'all' && !sp.seasons.includes(state.season)) return false;
    if (state.category !== 'all' && sp.category !== state.category) return false;
    if (q) {
      const hay = [
        sp.name,
        sp.regionName,
        sp.origin,
        sp.category,
        sp.tagline,
        ...sp.sellers.map((s) => s.name)
      ].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sort === 'peak') {
    list.sort((a, b) => Number(b.isCurrentPeak) - Number(a.isCurrentPeak));
  } else if (state.sort === 'priceAsc') {
    list.sort((a, b) => a.priceMin - b.priceMin);
  } else if (state.sort === 'priceDesc') {
    list.sort((a, b) => b.priceMin - a.priceMin);
  } else if (state.sort === 'name') {
    list.sort((a, b) => a.name.localeCompare(b.name, 'ko'));
  }

  return list;
}

function renderSpecialties() {
  const list = getFilteredSpecialties();
  els.resultCount.textContent = `총 ${list.length}건`;

  if (list.length === 0) {
    els.specialtyGrid.innerHTML = '';
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  els.specialtyGrid.innerHTML = list.map((sp) => {
    const primarySeller = sp.sellers[0];
    const faved = isFavorite('specialty', sp.id);
    return `
      <article class="specialty-card">
        <div class="card-media">
          <img src="${sp.image}" alt="${sp.name}" loading="lazy" />
          <div class="card-badges">
            <span class="badge-region">${sp.regionName}</span>
            ${sp.isCurrentPeak ? '<span class="badge-peak">지금 제철</span>' : ''}
          </div>
          <button
            class="btn-fav-card ${faved ? 'active' : ''}"
            data-fav-type="specialty"
            data-fav-id="${sp.id}"
            type="button"
            aria-label="${sp.name} 찜하기"
          >${faved ? '♥' : '♡'}</button>
        </div>

        <div class="card-body">
          <div class="card-cat-row">
            <span>${sp.category}</span>
            <span>제철: ${sp.peakMonths}</span>
          </div>
          <h3 class="card-title">${sp.name}</h3>
          <p class="card-origin">📍 ${sp.origin}</p>

          <div class="card-price-box">
            <span class="card-price-label">참고 산지 시세</span>
            <span class="card-price-val">${sp.priceSummary}</span>
          </div>

          <div class="card-seller-mini">
            <span>대표 판매처: <strong>${primarySeller.name}</strong></span>
            <span>📞 ${primarySeller.phone} · 외 ${sp.sellers.length - 1}곳</span>
          </div>

          <div class="card-actions">
            <button class="btn-primary" data-open-detail="${sp.id}" type="button">상세 · 판매처 보기</button>
            <a class="btn-call-mini" href="tel:${primarySeller.phone}" title="${primarySeller.name} 전화 연결">📞 전화</a>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function openDetailModal(id) {
  const sp = SPECIALTIES.find((item) => item.id === id);
  if (!sp) return;

  const relatedExp = EXPERIENCES.find((ex) => ex.regionId === sp.regionId);

  els.modalBody.innerHTML = `
    <div class="modal-hero">
      <img src="${sp.image}" alt="${sp.name}" />
      <div class="modal-hero-overlay">
        <div style="display:flex;gap:8px;align-items:center;">
          <span class="badge-region">${sp.regionName}</span>
          <span class="badge-peak">${sp.peakMonths}</span>
        </div>
        <h3 id="modalTitle">${sp.name}</h3>
        <div style="font-size:0.9rem;opacity:0.92;">📍 ${sp.origin}</div>
      </div>
    </div>

    <div class="modal-content-pad">
      <span class="modal-cert">🏅 ${sp.certification}</span>
      <p style="margin:0 0 8px;font-weight:700;color:var(--primary);">${sp.tagline}</p>
      <p style="margin:0;color:var(--ink-muted);font-size:0.94rem;">${sp.description}</p>

      <div class="modal-section">
        <h4>💰 규격별 참고 시세</h4>
        <table class="price-table">
          <tbody>
            ${sp.prices.map((p) => `
              <tr>
                <td>${p.label}</td>
                <td>${p.price}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div class="modal-section">
        <h4>🏪 지자체 · 농협 · 수협 공식 판매처 및 연락처</h4>
        <div class="seller-list">
          ${sp.sellers.map((s) => `
            <div class="seller-item">
              <div>
                <span class="seller-type">${s.type}</span>
                <div class="seller-name">${s.name}</div>
                <div class="seller-note">${s.note} · 📞 ${s.phone}</div>
              </div>
              <div class="seller-btns">
                <a class="btn-primary" href="tel:${s.phone}">전화 걸기</a>
                <button class="btn-outline" data-copy-phone="${s.phone}" type="button">번호 복사</button>
                <a class="btn-outline" href="${s.url}" target="_blank" rel="noopener noreferrer">공식몰 ↗</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="modal-section">
        <h4>💡 보관법 및 맛있게 즐기는 팁</h4>
        <div class="tip-box">${sp.storageTip}</div>
      </div>

      ${relatedExp ? `
        <div class="modal-section">
          <h4>🚜 같은 권역 추천 체험장</h4>
          <div class="seller-item">
            <div>
              <span class="seller-type">${relatedExp.regionName}</span>
              <div class="seller-name">${relatedExp.name}</div>
              <div class="seller-note">${relatedExp.seasonLabel} · ${relatedExp.fee}</div>
            </div>
            <div class="seller-btns">
              <a class="btn-primary" href="tel:${relatedExp.phone}">예약 문의</a>
            </div>
          </div>
        </div>
      ` : ''}
    </div>
  `;

  els.detailModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDetailModal() {
  els.detailModal.hidden = true;
  document.body.style.overflow = '';
}

function renderExpSeasonTabs() {
  els.expSeasonTabs.innerHTML = SEASONS.map((s) => {
    const active = state.expSeason === s.id ? 'active' : '';
    return `
      <button class="pill-btn ${active}" data-exp-season="${s.id}" type="button">
        ${s.icon} ${s.name}
      </button>
    `;
  }).join('');
}

function renderExperiences() {
  const q = state.search.trim().toLowerCase();
  const list = EXPERIENCES.filter((ex) => {
    if (state.expSeason !== 'all' && !ex.seasons.includes(state.expSeason)) return false;
    if (q) {
      const hay = [ex.name, ex.regionName, ex.address, ex.summary, ...ex.programs].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (list.length === 0) {
    els.experienceGrid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <div class="empty-icon">🚜</div>
        <h3>조건에 맞는 체험장이 없습니다</h3>
        <p>계절 필터를 ‘전체 계절’로 바꾸거나 검색어를 지워보세요.</p>
      </div>
    `;
    return;
  }

  els.experienceGrid.innerHTML = list.map((ex) => {
    const faved = isFavorite('experience', ex.id);
    return `
      <article class="exp-card">
        <div class="exp-media">
          <img src="${ex.image}" alt="${ex.name}" loading="lazy" />
          <div class="card-badges">
            <span class="badge-region">${ex.regionName}</span>
          </div>
          <button
            class="btn-fav-card ${faved ? 'active' : ''}"
            data-fav-type="experience"
            data-fav-id="${ex.id}"
            type="button"
            aria-label="${ex.name} 찜하기"
          >${faved ? '♥' : '♡'}</button>
        </div>
        <div class="exp-body">
          <div class="exp-meta-top">
            <span>🗓️ ${ex.seasonLabel}</span>
            <span>👨‍👩‍👧 ${ex.target}</span>
          </div>
          <h3 class="exp-title">${ex.name}</h3>
          <p class="exp-summary">${ex.summary}</p>
          <div class="exp-programs">
            ${ex.programs.map((p) => `<span class="program-tag"># ${p}</span>`).join('')}
          </div>
          <ul class="exp-info-list">
            <li><strong>위치</strong>${ex.address}</li>
            <li><strong>체험비</strong>${ex.fee}</li>
            <li><strong>연락처</strong>${ex.phone}</li>
          </ul>
          <div class="exp-actions">
            <a class="btn-primary" href="tel:${ex.phone}">📞 예약 문의</a>
            <button class="btn-outline" data-copy-phone="${ex.phone}" type="button">번호 복사</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderPortals() {
  els.portalsGrid.innerHTML = OFFICIAL_PORTALS.map((p) => `
    <article class="portal-card">
      <span class="portal-region">${p.region}</span>
      <h3 class="portal-name">${p.name}</h3>
      <div class="portal-phone">📞 ${p.phone}</div>
      <div class="portal-links">
        <a class="portal-link-site" href="${p.url}" target="_blank" rel="noopener noreferrer">공식몰 ↗</a>
        <button class="portal-link-copy" data-copy-phone="${p.phone}" type="button">번호 복사</button>
      </div>
    </article>
  `).join('');
}

function renderFavoritesDrawer() {
  if (state.favorites.length === 0) {
    els.favListContainer.innerHTML = `
      <div class="empty-state" style="border:0;">
        <div class="empty-icon">♡</div>
        <h3>아직 찜한 항목이 없습니다</h3>
        <p>관심 있는 특산물이나 체험장의 하트 버튼을 눌러 나만의 장터 리스트를 만들어보세요.</p>
      </div>
    `;
    return;
  }

  els.favListContainer.innerHTML = state.favorites.map((fav) => {
    const item = fav.type === 'specialty'
      ? SPECIALTIES.find((s) => s.id === fav.id)
      : EXPERIENCES.find((e) => e.id === fav.id);
    if (!item) return '';
    const sub = fav.type === 'specialty'
      ? `${item.regionName} · ${item.priceSummary}`
      : `체험장 · ${item.regionName} · ${item.phone}`;
    return `
      <div class="fav-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="fav-item-info">
          <div class="fav-item-title">${item.name}</div>
          <div class="fav-item-sub">${sub}</div>
        </div>
        <button class="fav-remove-btn" data-fav-type="${fav.type}" data-fav-id="${fav.id}" type="button" aria-label="삭제">✕</button>
      </div>
    `;
  }).join('');
}

function resetAllFilters() {
  state.region = 'all';
  state.season = 'all';
  state.category = 'all';
  state.search = '';
  state.expSeason = 'all';
  els.globalSearch.value = '';
  els.clearSearchBtn.hidden = true;
  renderAll();
}

function renderAll() {
  renderSeasonTabs();
  renderRegionPills();
  renderCategoryPills();
  renderSpecialties();
  renderExpSeasonTabs();
  renderExperiences();
}

function bindEvents() {
  // Search
  els.globalSearch.addEventListener('input', (e) => {
    state.search = e.target.value;
    els.clearSearchBtn.hidden = !state.search;
    renderSpecialties();
    renderExperiences();
  });

  els.clearSearchBtn.addEventListener('click', () => {
    state.search = '';
    els.globalSearch.value = '';
    els.clearSearchBtn.hidden = true;
    renderSpecialties();
    renderExperiences();
  });

  // Quick season chips in Hero
  document.querySelectorAll('[data-quick-season]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.season = btn.dataset.quickSeason;
      renderSeasonTabs();
      renderSpecialties();
      document.getElementById('explorer').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Season tabs
  els.seasonTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-season]');
    if (!btn) return;
    state.season = btn.dataset.season;
    renderSeasonTabs();
    renderSpecialties();
  });

  // Region pills
  els.regionPills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-region]');
    if (!btn) return;
    state.region = btn.dataset.region;
    renderRegionPills();
    renderSpecialties();
  });

  // Interactive SVG Map
  document.querySelectorAll('#koreaMapSvg .map-region').forEach((g) => {
    const selectRegion = () => {
      const target = g.dataset.region;
      state.region = state.region === target ? 'all' : target;
      renderRegionPills();
      renderSpecialties();
    };
    g.addEventListener('click', selectRegion);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectRegion();
      }
    });
  });

  // Category pills
  els.categoryPills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.dataset.category;
    renderCategoryPills();
    renderSpecialties();
  });

  // Sort
  els.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderSpecialties();
  });

  // Reset
  els.resetFiltersBtn.addEventListener('click', resetAllFilters);
  els.emptyResetBtn.addEventListener('click', resetAllFilters);

  // Experience season filter
  els.expSeasonTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-exp-season]');
    if (!btn) return;
    state.expSeason = btn.dataset.expSeason;
    renderExpSeasonTabs();
    renderExperiences();
  });

  // Global delegated clicks (modal open, favorite toggle, phone copy)
  document.addEventListener('click', (e) => {
    const detailBtn = e.target.closest('[data-open-detail]');
    if (detailBtn) {
      openDetailModal(detailBtn.dataset.openDetail);
      return;
    }

    const favBtn = e.target.closest('[data-fav-type]');
    if (favBtn) {
      toggleFavorite(favBtn.dataset.favType, favBtn.dataset.favId);
      return;
    }

    const copyBtn = e.target.closest('[data-copy-phone]');
    if (copyBtn) {
      copyPhone(copyBtn.dataset.copyPhone);
      return;
    }
  });

  // Modal close
  els.closeModalBtn.addEventListener('click', closeDetailModal);
  els.detailModal.addEventListener('click', (e) => {
    if (e.target === els.detailModal) closeDetailModal();
  });

  // Favorites drawer
  els.openFavoritesBtn.addEventListener('click', () => {
    renderFavoritesDrawer();
    els.favDrawerBackdrop.hidden = false;
  });
  els.closeDrawerBtn.addEventListener('click', () => {
    els.favDrawerBackdrop.hidden = true;
  });
  els.favDrawerBackdrop.addEventListener('click', (e) => {
    if (e.target === els.favDrawerBackdrop) {
      els.favDrawerBackdrop.hidden = true;
    }
  });

  // Escape key closes modal/drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!els.detailModal.hidden) closeDetailModal();
      if (!els.favDrawerBackdrop.hidden) els.favDrawerBackdrop.hidden = true;
    }
  });
}

// Init
els.statSpecialtyCount.textContent = `${SPECIALTIES.length}종`;
els.statExpCount.textContent = `${EXPERIENCES.length}곳`;
updateFavBadge();
renderAll();
renderPortals();
bindEvents();
