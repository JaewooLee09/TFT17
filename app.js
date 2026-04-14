// ======================================
// TFT Season 17 - Space Gods
// Main Application Logic
// ======================================

document.addEventListener('DOMContentLoaded', () => {
    initStars();
    initNavigation();
    renderGods();
    renderChampions();
    renderSynergies();
    initFilters();
    initSearch();
    initModal();
    initScrollAnimations();
});

// --- Stars Background ---
function initStars() {
    const container = document.getElementById('starsContainer');
    const starCount = 200;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        const size = Math.random() * 2.5 + 0.5;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.setProperty('--duration', `${Math.random() * 4 + 2}s`);
        star.style.setProperty('--max-opacity', `${Math.random() * 0.6 + 0.3}`);
        star.style.animationDelay = `${Math.random() * 5}s`;
        
        // Some stars have color
        if (Math.random() > 0.85) {
            const colors = ['#7b61ff', '#c471ed', '#12d8fa', '#f7c948'];
            star.style.background = colors[Math.floor(Math.random() * colors.length)];
        }
        
        container.appendChild(star);
    }
}

// --- Navigation ---
function initNavigation() {
    const nav = document.getElementById('mainNav');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // Active link tracking
    const sections = document.querySelectorAll('.section, .hero-section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-100px 0px -50% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                links.forEach(link => {
                    link.classList.toggle('active', link.dataset.section === id);
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    // Close mobile menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });
}



// --- Render Champions ---
function renderChampions(filterCost = 'all', searchQuery = '') {
    const grid = document.getElementById('championsGrid');
    grid.innerHTML = '';

    const champs = TFT_DATA.champions.filter(c => {
        const costMatch = filterCost === 'all' || c.cost === parseInt(filterCost);
        const searchMatch = searchQuery === '' || 
            c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.nameKr.includes(searchQuery) ||
            c.traits.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
        return costMatch && searchMatch;
    });

    champs.forEach((champ, index) => {
        const card = document.createElement('div');
        card.classList.add('champ-card', 'fade-in');
        card.dataset.cost = champ.cost;
        card.style.animationDelay = `${index * 0.02}s`;

        // Get first letter for icon
        const initial = champ.name.charAt(0);

        card.innerHTML = `
            <div class="champ-icon"><img src="${champ.icon}" alt="${champ.name}" onerror="this.style.display='none';this.parentElement.textContent='${champ.name.charAt(0)}'"></div>
            <div class="champ-name">${champ.name}</div>
            <div class="champ-name-kr">${champ.nameKr}</div>
            <div class="champ-cost">${champ.cost} COST</div>
            <div class="champ-traits">
                ${champ.traits.map(t => `<span class="champ-trait-tag">${getTraitKrName(t)}</span>`).join('')}
            </div>
        `;

        card.addEventListener('click', () => openChampModal(champ));
        grid.appendChild(card);

        // Trigger fade in
        requestAnimationFrame(() => {
            setTimeout(() => card.classList.add('visible'), index * 20);
        });
    });
}

function getTraitKrName(traitName) {
    const synergy = TFT_DATA.synergies.find(s => s.nameEn === traitName || s.name === traitName);
    return synergy ? synergy.name : traitName;
}

// --- Render Synergies ---
function renderSynergies(filterType = 'all') {
    const grid = document.getElementById('synergiesGrid');
    grid.innerHTML = '';

    const synergies = TFT_DATA.synergies.filter(s => {
        return filterType === 'all' || s.type === filterType;
    });

    synergies.forEach((syn, index) => {
        const card = document.createElement('div');
        card.classList.add('synergy-card', 'fade-in');
        card.dataset.type = syn.type;

        const isUrl = syn.icon && (syn.icon.startsWith('http') || syn.icon.startsWith('/'));
        card.innerHTML = `
            <div class="synergy-header">
                <div class="synergy-icon">${isUrl ? `<img src="${syn.icon}" alt="${syn.nameEn}" onerror="this.style.display='none';this.parentElement.textContent='${syn.nameEn.charAt(0)}'">` : syn.icon}</div>
                <div>
                    <div class="synergy-name">${syn.name} <span class="synergy-name-en">${syn.nameEn}</span></div>
                </div>
                <span class="synergy-type-badge">${syn.type === 'origin' ? '오리진' : '클래스'}</span>
            </div>
            <div class="synergy-desc">${syn.desc}</div>
            <div class="synergy-breakpoints">
                ${syn.breakpoints.map(bp => `<span class="breakpoint">${bp}</span>`).join('')}
            </div>
            <div class="synergy-champions">
                ${syn.champions.map(c => `<span class="synergy-champ">${getChampKrName(c)}</span>`).join('')}
            </div>
        `;

        grid.appendChild(card);

        requestAnimationFrame(() => {
            setTimeout(() => card.classList.add('visible'), index * 30);
        });
    });
}

function getChampKrName(champName) {
    const champ = TFT_DATA.champions.find(c => c.name === champName);
    return champ ? champ.nameKr : champName;
}

// --- Render Augments ---
function renderAugments(filterTier = 'all') {
    const grid = document.getElementById('augmentsGrid');
    grid.innerHTML = '';

    const augments = TFT_DATA.augments.filter(a => {
        return filterTier === 'all' || a.tier === filterTier;
    });

    augments.forEach((aug, index) => {
        const card = document.createElement('div');
        card.classList.add('augment-card', 'fade-in');
        card.dataset.tier = aug.tier;

        const tierLabel = { silver: '실버', gold: '골드', prismatic: '프리즘' };

        const isUrl = aug.icon && (aug.icon.startsWith('http') || aug.icon.startsWith('/'));
        card.innerHTML = `
            <div class="augment-header">
                <div class="augment-icon">${isUrl ? `<img src="${aug.icon}" alt="${aug.nameEn}" onerror="this.style.display='none';this.parentElement.textContent='${aug.nameEn.charAt(0)}'">` : aug.icon}</div>
                <div>
                    <div class="augment-name">${aug.name}</div>
                    <div style="font-size: 11px; color: var(--text-dim);">${aug.nameEn}</div>
                </div>
                <span class="augment-tier-badge">${tierLabel[aug.tier]}</span>
            </div>
            <div class="augment-desc">${aug.desc}</div>
        `;

        grid.appendChild(card);

        requestAnimationFrame(() => {
            setTimeout(() => card.classList.add('visible'), index * 20);
        });
    });
}

// --- Render Items ---
function renderItems(filterCategory = 'all') {
    const grid = document.getElementById('itemsGrid');
    grid.innerHTML = '';

    const items = TFT_DATA.items.filter(item => {
        return filterCategory === 'all' || item.category === filterCategory;
    });

    const categoryLabels = {
        component: '재료',
        normal: '조합',
        radiant: '래디언트',
        artifact: '아티팩트',
        special: '특수'
    };

    items.forEach((item, index) => {
        const card = document.createElement('div');
        card.classList.add('item-card', 'fade-in');
        card.dataset.category = item.category;

        const isUrl = item.icon && (item.icon.startsWith('http') || item.icon.startsWith('/'));
        card.innerHTML = `
            <div class="item-icon">${isUrl ? `<img src="${item.icon}" alt="${item.nameEn}" onerror="this.style.display='none';this.parentElement.textContent='${item.nameEn.charAt(0)}'">` : item.icon}</div>
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                ${item.recipe ? `<div class="item-recipe">${item.recipe}</div>` : ''}
                <div class="item-desc">${item.desc}</div>
            </div>
            <span class="item-category-badge">${categoryLabels[item.category]}</span>
        `;

        grid.appendChild(card);

        requestAnimationFrame(() => {
            setTimeout(() => card.classList.add('visible'), index * 15);
        });
    });
}

// --- Render Gods ---
function renderGods() {
    const grid = document.getElementById('godsGrid');
    grid.innerHTML = '';

    TFT_DATA.gods.forEach((god, index) => {
        const card = document.createElement('div');
        card.classList.add('god-card', 'fade-in');
        card.style.setProperty('--god-color', god.color);

        card.innerHTML = `
            <div class="god-header">
                <div class="god-icon" style="border-color: ${god.color}; background: ${god.color}15;"><img src="${god.icon}" alt="${god.nameEn}" onerror="this.style.display='none';this.parentElement.textContent='${god.nameEn.charAt(0)}'"></div>  
                <div>
                    <div class="god-name">${god.name} <span style="color: var(--text-dim); font-weight: 400; font-size: 12px;">${god.nameEn}</span></div>
                    <div class="god-title" style="color: ${god.color};">${god.title}</div>
                </div>
            </div>
            <div class="god-desc">${god.desc}</div>
            <div class="god-rewards">
                ${god.rewards.map(r => `<span class="god-reward-tag">${r}</span>`).join('')}
            </div>
        `;

        grid.appendChild(card);

        requestAnimationFrame(() => {
            setTimeout(() => card.classList.add('visible'), index * 60);
        });
    });
}

// --- Filters ---
function initFilters() {
    // Champion cost filter
    const champFilterBtns = document.querySelectorAll('#champFilter .filter-btn');
    champFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            champFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const searchQuery = document.getElementById('champSearch').value;
            renderChampions(btn.dataset.cost, searchQuery);
        });
    });

    // Synergy type filter
    const synergyFilterBtns = document.querySelectorAll('#synergyFilter .filter-btn');
    synergyFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            synergyFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderSynergies(btn.dataset.type);
        });
    });

    // Augment tier filter
    const augmentFilterBtns = document.querySelectorAll('#augmentFilter .filter-btn');
    augmentFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            augmentFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderAugments(btn.dataset.tier);
        });
    });

    // Item category filter
    const itemFilterBtns = document.querySelectorAll('#itemFilter .filter-btn');
    itemFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            itemFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderItems(btn.dataset.category);
        });
    });
}

// --- Search ---
function initSearch() {
    const searchInput = document.getElementById('champSearch');
    let debounceTimer;
    
    searchInput.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            const activeFilter = document.querySelector('#champFilter .filter-btn.active');
            renderChampions(activeFilter.dataset.cost, searchInput.value);
        }, 200);
    });
}

// --- Modal ---
function initModal() {
    const overlay = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('modalClose');

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function openChampModal(champ) {
    const overlay = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');

    const costColors = {
        1: 'var(--cost-1)',
        2: 'var(--cost-2)',
        3: 'var(--cost-3)',
        4: 'var(--cost-4)',
        5: 'var(--cost-5)'
    };

    const costBg = {
        1: 'rgba(158, 158, 158, 0.15)',
        2: 'rgba(76, 175, 80, 0.15)',
        3: 'rgba(33, 150, 243, 0.15)',
        4: 'rgba(171, 71, 188, 0.15)',
        5: 'rgba(247, 201, 72, 0.15)'
    };

    content.innerHTML = `
        <div class="modal-champ-header">
            <div class="modal-champ-icon" style="background: ${costBg[champ.cost]}; border: 2px solid ${costColors[champ.cost]}; color: ${costColors[champ.cost]};">
                <img src="${champ.icon}" alt="${champ.name}" onerror="this.style.display='none';this.parentElement.textContent='${champ.name.charAt(0)}'">
            </div>
            <div>
                <div class="modal-champ-name" style="color: ${costColors[champ.cost]};">${champ.name}</div>
                <div class="modal-champ-name-kr">${champ.nameKr} · ${champ.cost} 코스트</div>
            </div>
        </div>

        <div class="modal-section">
            <h4>특성</h4>
            <div class="modal-traits">
                ${champ.traits.map(t => `<span class="modal-trait">${getTraitKrName(t)} (${t})</span>`).join('')}
            </div>
        </div>

        <div class="modal-section">
            <h4>스킬 — ${champ.ability}</h4>
            <p>${champ.abilityDesc}</p>
        </div>

        <div class="modal-section">
            <h4>기본 스탯</h4>
            <div class="modal-stats">
                <div class="modal-stat">
                    <span class="modal-stat-label">❤️ 체력</span>
                    <span class="modal-stat-value">${champ.stats.hp}</span>
                </div>
                <div class="modal-stat">
                    <span class="modal-stat-label">⚔️ 공격력</span>
                    <span class="modal-stat-value">${champ.stats.atk}</span>
                </div>
                <div class="modal-stat">
                    <span class="modal-stat-label">🛡️ 방어력</span>
                    <span class="modal-stat-value">${champ.stats.armor}</span>
                </div>
                <div class="modal-stat">
                    <span class="modal-stat-label">🔮 마법저항</span>
                    <span class="modal-stat-value">${champ.stats.mr}</span>
                </div>
                <div class="modal-stat">
                    <span class="modal-stat-label">⚡ 공격속도</span>
                    <span class="modal-stat-value">${champ.stats.atkSpd}</span>
                </div>
                <div class="modal-stat">
                    <span class="modal-stat-label">📏 사거리</span>
                    <span class="modal-stat-value">${champ.stats.range}</span>
                </div>
                <div class="modal-stat">
                    <span class="modal-stat-label">💧 마나</span>
                    <span class="modal-stat-value">${champ.stats.mana}</span>
                </div>
            </div>
        </div>
    `;

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// --- Scroll Animations ---
function initScrollAnimations() {
    const options = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, options);

    // Observe section headers
    document.querySelectorAll('.section-header, .gods-info-card').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}
