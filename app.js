(() => {
  // Entry Intro Overlay
  const introOverlay = document.getElementById('intro-overlay');
  const skipIntroBtn = document.getElementById('skip-intro-btn');
  const dismissIntro = () => {
    if (introOverlay && !introOverlay.classList.contains('fade-out')) {
      introOverlay.classList.add('fade-out');
    }
  };
  if (skipIntroBtn) {
    skipIntroBtn.addEventListener('click', dismissIntro);
  }
  setTimeout(dismissIntro, 2800);

  const defaultDeals = [
    { name: 'Deal Slot 01', category: 'Featured slot', mrr: null, price: null, multiple: null },
    { name: 'Deal Slot 02', category: 'Listing slot', mrr: null, price: null, multiple: null },
    { name: 'Deal Slot 03', category: 'Listing slot', mrr: null, price: null, multiple: null },
    { name: 'Deal Slot 04', category: 'Listing slot', mrr: null, price: null, multiple: null }
  ];

  const defaultListings = [
    { name: 'udaar-khata', category: 'SaaS', owner: 'Founder', desc: 'Digital udhaar khata for small shops. Track who owes you, add payments and send WhatsApp reminders in one tap.', mrr: null, price: null, multiple: null, badge: 'Visit & Use →', url: 'udaar-khata.html' },
    { name: 'Listing Card Slot 01', category: 'AI', owner: 'Owner Slot 01', desc: 'Neutral listing description slot — ready for verified product details.', mrr: null, price: null, multiple: null, badge: 'View / Offer' },
    { name: 'Listing Card Slot 02', category: 'SaaS', owner: 'Owner Slot 02', desc: 'Neutral listing description slot — ready for verified product details.', mrr: null, price: null, multiple: null, badge: 'View / Offer' },
    { name: 'Listing Card Slot 03', category: 'Mobile apps', owner: 'Owner Slot 03', desc: 'Neutral listing description slot — ready for verified product details.', mrr: null, price: null, multiple: null, badge: 'View / Offer' },
    { name: 'Listing Card Slot 04', category: 'Productivity', owner: 'Owner Slot 04', desc: 'Neutral listing description slot — ready for verified product details.', mrr: null, price: null, multiple: null, badge: 'View / Offer' },
    { name: 'Listing Card Slot 05', category: 'Marketing', owner: 'Owner Slot 05', desc: 'Neutral listing description slot — ready for verified product details.', mrr: null, price: null, multiple: null, badge: 'View / Offer' },
    { name: 'Listing Card Slot 06', category: 'Developer tools', owner: 'Owner Slot 06', desc: 'Neutral listing description slot — ready for verified product details.', mrr: null, price: null, multiple: null, badge: 'View / Offer' }
  ];

  const defaultLeaderboard = [
    { rank: 1, medal: '🥇', name: 'Product Slot 01', owner: 'Owner Slot 01', mrr: null, growth: null, forSale: true },
    { rank: 2, medal: '🥈', name: 'Product Slot 02', owner: 'Owner Slot 02', mrr: null, growth: null, forSale: false },
    { rank: 3, medal: '🥉', name: 'Product Slot 03', owner: 'Owner Slot 03', mrr: null, growth: null, forSale: true },
    { rank: 4, medal: '4', name: 'Product Slot 04', owner: 'Owner Slot 04', mrr: null, growth: null, forSale: false },
    { rank: 5, medal: '5', name: 'Product Slot 05', owner: 'Owner Slot 05', mrr: null, growth: null, forSale: false }
  ];

  const testimonials = [
    {
      quote: '“Seller testimonial quote slot — verified revenue metrics and transparent handoff.”',
      author: 'Seller Slot 01',
      exit: 'Exit Slot —'
    },
    {
      quote: '“Seller testimonial quote slot 02 — direct buyer conversations with live MRR proof.”',
      author: 'Seller Slot 02',
      exit: 'Exit Slot —'
    },
    {
      quote: '“Seller testimonial quote slot 03 — clean due diligence and fast closing workflow.”',
      author: 'Seller Slot 03',
      exit: 'Exit Slot —'
    }
  ];

  let userListings = [];
  let activeCategory = 'All';
  let searchQuery = '';
  let sortMode = 'default';

  const fmtCurrency = (val) => (val === null || val === undefined || val === '' ? '—' : `$${Number(val).toLocaleString()}`);
  const fmtMultiple = (mrr, price) => {
    if (!mrr || !price) return '—';
    return `${(price / (mrr * 12)).toFixed(1)}x`;
  };

  function renderDeals() {
    const grid = document.getElementById('deals-grid');
    const items = [...userListings.slice(0, 4), ...defaultDeals].slice(0, 4);
    grid.innerHTML = items
      .map(
        (item, idx) => `
      <article class="deal-card ${idx === 0 ? 'deal-card-featured' : ''}">
        <div class="deal-card-top">
          <div>
            <h3 class="deal-title">${escapeHtml(item.name)}</h3>
            <p class="deal-sub">${escapeHtml(item.category)}</p>
          </div>
          <span class="badge-sale">FOR SALE</span>
        </div>
        <div class="metrics-3">
          <div>
            <span class="metric-label">REVENUE</span>
            <span class="metric-value">${fmtCurrency(item.mrr)}</span>
          </div>
          <div>
            <span class="metric-label">PRICE</span>
            <span class="metric-value">${fmtCurrency(item.price)}</span>
          </div>
          <div>
            <span class="metric-label">MULTIPLE</span>
            <span class="metric-value">${item.multiple || fmtMultiple(item.mrr, item.price)}</span>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  function renderDirectory() {
    const grid = document.getElementById('directory-grid');
    let items = [...userListings, ...defaultListings];

    if (activeCategory !== 'All') {
      items = items.filter((item) => item.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q)
      );
    }

    if (sortMode === 'mrr-desc') {
      items.sort((a, b) => (b.mrr || 0) - (a.mrr || 0));
    } else if (sortMode === 'price-asc') {
      items.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    }

    grid.innerHTML = items
      .map(
        (item, i) => `
      <article class="listing-card">
        ${item.url ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener" class="corner-badge">${escapeHtml(item.badge || 'Visit & Use →')}</a>` : `<span class="corner-badge">${escapeHtml(item.badge || 'View / Offer')}</span>`}
        <div class="listing-head">
          <div class="icon-box-48">${String(i + 1).padStart(2, '0')}</div>
          <div>
            <h3 class="listing-name">${escapeHtml(item.name)}</h3>
            <span class="category-pill">${escapeHtml(item.category)}</span>
          </div>
        </div>
        <p class="listing-desc">${escapeHtml(item.desc)}</p>
        <div class="metrics-3">
          <div>
            <span class="metric-label">REVENUE</span>
            <span class="metric-value">${fmtCurrency(item.mrr)}</span>
          </div>
          <div>
            <span class="metric-label">PRICE</span>
            <span class="metric-value">${fmtCurrency(item.price)}</span>
          </div>
          <div>
            <span class="metric-label">MULTIPLE</span>
            <span class="metric-value">${fmtMultiple(item.mrr, item.price)}</span>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  function renderLeaderboard() {
    const tbody = document.getElementById('leaderboard-body');
    const customRows = userListings.map((item, idx) => ({
      rank: idx + 1,
      medal: idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : String(idx + 1),
      name: item.name,
      owner: item.owner || 'Owner',
      mrr: item.mrr,
      growth: item.growth,
      forSale: item.forSale !== false
    }));

    const rows = [...customRows, ...defaultLeaderboard].slice(0, 50);

    tbody.innerHTML = rows
      .map((row, idx) => {
        const growthVal = row.growth;
        let growthHtml = '—';
        if (growthVal !== null && growthVal !== undefined && growthVal !== '') {
          const num = Number(growthVal);
          const cls = num >= 0 ? 'growth-pos' : 'growth-neg';
          growthHtml = `<span class="${cls}">${num >= 0 ? '+' : ''}${num}%</span>`;
        }
        const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : String(idx + 1);
        return `
          <tr>
            <td>${medal}</td>
            <td>
              <span>${escapeHtml(row.name)}</span>
              ${row.forSale ? '<span class="badge-sale" style="margin-left:8px;">FOR SALE</span>' : ''}
            </td>
            <td>${escapeHtml(row.owner)}</td>
            <td class="text-right">${fmtCurrency(row.mrr)}</td>
            <td class="text-right">${growthHtml}</td>
          </tr>
        `;
      })
      .join('');
  }

  function updateCalloutStats() {
    const countEl = document.getElementById('stat-listings');
    const mrrEl = document.getElementById('stat-mrr');
    const dealsEl = document.getElementById('stat-deals');

    countEl.textContent = String(userListings.length);
    const totalMrr = userListings.reduce((sum, item) => sum + (Number(item.mrr) || 0), 0);
    mrrEl.textContent = totalMrr > 0 ? `$${totalMrr.toLocaleString()}` : '—';
    dealsEl.textContent = userListings.length > 0 ? String(userListings.length) : '—';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Dropdowns
  document.querySelectorAll('[data-dropdown]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetId = `dropdown-${btn.dataset.dropdown}`;
      const menu = document.getElementById(targetId);
      const isOpen = menu.classList.contains('open');
      document.querySelectorAll('.dropdown-menu').forEach((m) => m.classList.remove('open'));
      if (!isOpen) menu.classList.add('open');
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-menu').forEach((m) => m.classList.remove('open'));
  });

  // Category Tabs
  document.querySelectorAll('.tab-btn').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeCategory = tab.dataset.category;
      renderDirectory();
    });
  });

  // Search & Sort
  const syncSearch = (val) => {
    searchQuery = val;
    document.getElementById('hero-search').value = val;
    document.getElementById('callout-search').value = val;
    renderDirectory();
  };

  document.getElementById('hero-search').addEventListener('input', (e) => syncSearch(e.target.value));
  document.getElementById('callout-search').addEventListener('input', (e) => syncSearch(e.target.value));
  document.getElementById('sort-select').addEventListener('change', (e) => {
    sortMode = e.target.value;
    renderDirectory();
  });

  // Testimonial Carousel Dots
  document.querySelectorAll('.dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.slide);
      document.querySelectorAll('.dot').forEach((d) => {
        d.classList.remove('active');
        d.setAttribute('aria-selected', 'false');
      });
      dot.classList.add('active');
      dot.setAttribute('aria-selected', 'true');
      document.getElementById('testimonial-quote').textContent = testimonials[idx].quote;
      document.getElementById('testimonial-author').textContent = testimonials[idx].author;
      document.getElementById('testimonial-exit').textContent = testimonials[idx].exit;
    });
  });

  // Copy MCP Endpoint
  document.getElementById('copy-mcp-btn').addEventListener('click', async () => {
    const endpoint = document.getElementById('mcp-endpoint').textContent;
    const btn = document.getElementById('copy-mcp-btn');
    try {
      await navigator.clipboard.writeText(endpoint);
      btn.textContent = 'Copied';
      setTimeout(() => {
        btn.textContent = 'Copy';
      }, 1500);
    } catch {
      btn.textContent = 'Copy';
    }
  });

  // Theme Toggle
  const themeBtn = document.getElementById('theme-toggle');
  themeBtn.addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    themeBtn.textContent = `Theme: ${next === 'dark' ? 'Dark' : 'Light'}`;
  });

  // Add Listing Modal
  const modal = document.getElementById('add-listing-modal');
  const openModal = () => {
    modal.hidden = false;
    document.getElementById('listing-name').focus();
  };
  const closeModal = () => {
    modal.hidden = true;
  };

  document.querySelectorAll('[data-open-modal="add-listing"]').forEach((btn) => {
    btn.addEventListener('click', openModal);
  });
  document.getElementById('close-modal-btn').addEventListener('click', closeModal);
  document.getElementById('cancel-modal-btn').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.getElementById('add-listing-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('listing-name').value.trim();
    if (!name) return;

    const isForSale = document.getElementById('listing-status').value === 'for-sale';
    const newItem = {
      name,
      category: document.getElementById('listing-category').value,
      owner: document.getElementById('listing-owner').value.trim() || 'Owner',
      desc: document.getElementById('listing-desc').value.trim() || 'User-submitted listing.',
      mrr: document.getElementById('listing-mrr').value ? Number(document.getElementById('listing-mrr').value) : null,
      price: isForSale && document.getElementById('listing-price').value ? Number(document.getElementById('listing-price').value) : null,
      growth: document.getElementById('listing-growth').value ? Number(document.getElementById('listing-growth').value) : null,
      forSale: isForSale,
      badge: isForSale ? 'FOR SALE' : 'SHOWCASE'
    };

    userListings.unshift(newItem);
    e.target.reset();
    closeModal();
    renderDeals();
    renderDirectory();
    renderLeaderboard();
    updateCalloutStats();
  });

  // Initial Render
  renderDeals();
  renderDirectory();
  renderLeaderboard();
  updateCalloutStats();
})();
