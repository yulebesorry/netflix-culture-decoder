/* ============================================================
   Netflix Culture Decoder — Script
   ============================================================ */

/* ── Evidence Data ──────────────────────────────────────────
   Types: official | reviews | news | jobs | product
   ─────────────────────────────────────────────────────────── */
const EVIDENCE = [
  {
    id: 1,
    title: 'Netflix Culture Memo — The Dream Team & Core Principles',
    type: 'official',
    typeLabel: 'Official Source',
    evidence: 'Netflix defines four core principles: The Dream Team, People Over Process, Uncomfortably Exciting, and Great & Always Better. Every role is expected to be filled by a "stunning colleague."',
    framework: 'Schein — Espoused Values / Artifacts',
    interpretation: 'Netflix publicly treats talent density as non-negotiable. The Dream Team framing makes high performance a structural expectation, not just an aspiration.',
    link: 'https://jobs.netflix.com/culture'
  },
  {
    id: 2,
    title: 'Netflix Culture Memo — The Keeper Test',
    type: 'official',
    typeLabel: 'Official Source',
    evidence: 'Managers are explicitly instructed: "If this person told me they were leaving, would I fight to keep them?" If the answer is no, Netflix expects that person to be let go with a generous severance.',
    framework: 'Schein — Tacit Assumptions',
    interpretation: 'The Keeper Test institutionalizes high performance as a constant — it is the cultural mechanism behind the low tolerance for mediocrity.',
    link: 'https://jobs.netflix.com/culture'
  },
  {
    id: 3,
    title: 'Netflix Culture Memo — Informed Captains & Radical Candor',
    type: 'official',
    typeLabel: 'Official Source',
    evidence: '"Informed Captains" explicitly bans decision-making by committee. Radical Candor is expected at all levels: employees must willingly give and receive continuous, direct feedback.',
    framework: 'Goffee & Jones — Solidarity / Artifacts',
    interpretation: 'These two policies define Netflix\'s high-solidarity operating model — fast, aligned, non-bureaucratic, and blunt. Warmth is secondary to clarity and execution.',
    link: 'https://jobs.netflix.com/culture'
  },
  {
    id: 4,
    title: '2024 Culture Update — People Over Process',
    type: 'news',
    typeLabel: 'News / Articles',
    evidence: 'Chief Talent Officer Sergio Ezama explains why Netflix replaced "Freedom & Responsibility" with "People Over Process" — to clarify that good process is necessary, but people and judgment always come first.',
    framework: 'Schein — Espoused Values (Evolution)',
    interpretation: 'The 2024 update reveals deliberate, iterative culture design. Netflix actively re-authors how it describes itself as the company and industry mature.',
    link: 'https://about.netflix.com/news/sharing-our-latest-culture-memo'
  },
  {
    id: 5,
    title: '2024 Culture Update — Uncomfortably Exciting',
    type: 'news',
    typeLabel: 'News / Articles',
    evidence: 'The 2024 memo adds "Uncomfortably Exciting" as a core principle, explicitly signaling that employees must not merely tolerate constant change — they must thrive in it.',
    framework: 'Schein — Tacit Assumptions',
    interpretation: 'This addition confirms the deep cultural assumption: comfort-seeking behavior is structurally incompatible with how Netflix operates in modern entertainment.',
    link: 'https://about.netflix.com/news/sharing-our-latest-culture-memo'
  },
  {
    id: 6,
    title: '2024 Culture Update — Sports Team, Not a Family',
    type: 'news',
    typeLabel: 'News / Articles',
    evidence: 'Ezama explicitly states that Netflix models itself on a "professional sports team, not a family" — providing direct, quotable evidence for the Mercenary/Communal boundary on the Goffee & Jones grid.',
    framework: 'Goffee & Jones — High Solidarity',
    interpretation: 'The sports team framing explains why solidarity is high but sociability is conditional. Loyalty is to performance and mission, not to individuals.',
    link: 'https://about.netflix.com/news/sharing-our-latest-culture-memo'
  },
  {
    id: 7,
    title: 'Netflix Work-Life Philosophy — No Vacation Policy',
    type: 'official',
    typeLabel: 'Official Source',
    evidence: 'Netflix states explicitly: there is no prescribed 9-to-5 workday and no set holiday schedule. "Our vacation policy is \'take vacation.\'" Employees manage their own time entirely.',
    framework: 'Artifacts / Tacit Assumptions',
    interpretation: 'This is the most visible Artifact of Netflix\'s autonomy culture. Freedom from structure is paired with the tacit assumption that you are judged solely on output, not hours.',
    link: 'https://jobs.netflix.com/work-life-philosophy'
  },
  {
    id: 8,
    title: 'Glassdoor Employee Reviews — Sentiment Analysis',
    type: 'reviews',
    typeLabel: 'Employee Reviews',
    evidence: 'Pros: "top of market pay," "stunning colleagues," and "autonomy." Cons: "anxiety-inducing," "imposter syndrome," and explicit fear of the Keeper Test. High ratings coexist with high stress.',
    framework: 'Schein — Tacit Assumptions',
    interpretation: 'Employee sentiment confirms the tacit assumption in practice: the freedom that attracts people is structurally inseparable from the pressure that strains them.',
    link: 'https://www.glassdoor.com/Reviews/Netflix-Reviews-E11891.htm'
  }
];

const BADGE_CLASS = {
  official: 'b-official',
  reviews:  'b-reviews',
  news:     'b-news',
  jobs:     'b-jobs',
  product:  'b-product'
};

/* ── Render Evidence Cards ─────────────────────────────────── */
function renderCards(filter) {
  const grid = document.getElementById('evidenceGrid');
  if (!grid) return;

  const data = (!filter || filter === 'all')
    ? EVIDENCE
    : EVIDENCE.filter(d => d.type === filter);

  grid.innerHTML = data.map(d => `
    <div class="ev-card" data-type="${d.type}">
      <span class="ev-badge ${BADGE_CLASS[d.type]}">${d.typeLabel}</span>
      <div class="ev-title">${d.title}</div>
      <div class="ev-rows">
        <div class="ev-row">
          <span class="ev-row-label">Key Evidence</span>
          <span class="ev-row-val">${d.evidence}</span>
        </div>
        <div class="ev-row">
          <span class="ev-row-label">Framework</span>
          <span class="ev-row-val ev-framework">${d.framework}</span>
        </div>
        <div class="ev-row">
          <span class="ev-row-label">Interpretation</span>
          <span class="ev-row-val">${d.interpretation}</span>
        </div>
      </div>
      <a href="${d.link}" class="ev-link" target="_blank" rel="noopener noreferrer">
        View source
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
      </a>
    </div>
  `).join('');
}

/* ── Fade-stagger in a NodeList ────────────────────────────── */
function fadeIn(nodes) {
  nodes.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
    el.style.transition = 'none';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transition = `opacity 0.35s ease ${i * 55}ms, transform 0.35s ease ${i * 55}ms`;
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
    });
  });
}

/* ── Evidence Filters ──────────────────────────────────────── */
function setupFilters() {
  const bar = document.querySelector('.filter-bar');
  if (!bar) return;

  bar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    bar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Fade out existing
    const grid = document.getElementById('evidenceGrid');
    [...grid.querySelectorAll('.ev-card')].forEach(c => {
      c.style.transition = 'opacity 0.18s ease, transform 0.18s ease';
      c.style.opacity = '0';
      c.style.transform = 'translateY(6px)';
    });

    setTimeout(() => {
      renderCards(btn.dataset.filter);
      fadeIn([...grid.querySelectorAll('.ev-card')]);
    }, 200);
  });
}

/* ── Schein Tabs ───────────────────────────────────────────── */
function setupTabs() {
  const bar = document.querySelector('.tab-bar');
  if (!bar) return;

  bar.addEventListener('click', e => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;

    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    const panel = document.getElementById(`panel-${btn.dataset.tab}`);
    if (panel) panel.classList.add('active');
  });
}

/* ── Snapshot Card Expand / Collapse ──────────────────────── */
function setupCards() {
  document.querySelectorAll('.snapshot-card').forEach(card => {
    card.querySelector('.card-toggle')?.addEventListener('click', () => {
      const open = card.dataset.expanded === 'true';
      card.dataset.expanded = String(!open);
    });
  });
}

/* ── Design Maturity Animation ────────────────────────────── */
const TARGET  = 4.5;
// Stop dots sit at 10%, 30%, 50%, 70%, 90% (centers of flex:1 cells).
// Formula: 10 + (N - 1) × 20  → level 4.5 = 80%, midway between stops 4 and 5.
const PERCENT = 10 + (TARGET - 1) * 20; // 80

function animateMaturity() {
  const fill  = document.getElementById('matFill');
  const pin   = document.getElementById('matPin');
  const score = document.getElementById('scoreNum');
  if (!fill || !pin || !score) return;

  // Animate track
  setTimeout(() => {
    fill.style.width = `${PERCENT}%`;
    pin.style.left   = `${PERCENT}%`;
  }, 150);

  // Mark reached stops
  setTimeout(() => {
    document.querySelectorAll('.mat-stop').forEach(s => {
      if (parseFloat(s.dataset.n) <= TARGET) s.classList.add('reached');
    });
  }, 300);

  // Counter
  const dur = 1500;
  let start = null;
  function tick(ts) {
    if (!start) start = ts;
    const p    = Math.min((ts - start) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    score.textContent = (ease * TARGET).toFixed(1);
    if (p < 1) requestAnimationFrame(tick);
    else score.textContent = TARGET.toFixed(1);
  }
  setTimeout(() => requestAnimationFrame(tick), 250);
}

function setupMaturity() {
  let fired = false;
  const section = document.getElementById('maturity');
  if (!section) return;

  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !fired) {
      fired = true;
      animateMaturity();
    }
  }, { threshold: 0.25 }).observe(section);
}

/* ── Scroll Reveal ─────────────────────────────────────────── */
function setupReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ── Nav: Scrollspy + hamburger ───────────────────────────── */
function setupNav() {
  const nav        = document.getElementById('nav');
  const hamburger  = document.getElementById('navHamburger');
  const linksWrap  = document.getElementById('navLinks');
  const navLinks   = document.querySelectorAll('.nav-link');
  const sections   = document.querySelectorAll('section[id]');

  // Hamburger toggle
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    linksWrap.classList.toggle('open');
  });
  navLinks.forEach(l => {
    l.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      linksWrap?.classList.remove('open');
    });
  });

  // Scrolled class
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // Scrollspy
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l =>
          l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`)
        );
      }
    });
  }, { threshold: 0.35, rootMargin: '-62px 0px 0px 0px' }).observe;

  // Simpler scrollspy via scroll event (more reliable for tall sections)
  const sectionIds = [...sections].map(s => s.id);
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 120;
    let current = sectionIds[0];
    sections.forEach(s => {
      if (scrollY >= s.offsetTop) current = s.id;
    });
    navLinks.forEach(l =>
      l.classList.toggle('active', l.getAttribute('href') === `#${current}`)
    );
  }, { passive: true });
}

/* ── Init ──────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderCards('all');
  setupFilters();
  setupTabs();
  setupCards();
  setupReveal();
  setupMaturity();
  setupNav();
});
