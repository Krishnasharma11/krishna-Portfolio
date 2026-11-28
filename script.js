/**
 * Interactive Logic for Krishna Sharma Portfolio
 * Powered by Canvas Particles, Chart.js, and Gemini Copilot AI Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initCursorGlow();
  renderStats();
  renderProjects('all');
  renderSkills();
  renderExperience();
  renderCertifications();
  renderEducation();
  initGeminiCopilot();
  initAnalyticsPlayground();
  initProjectModals();
  initContactActions();
  initMobileNav();
  initTypewriter();
  initLucideIcons();
});

/* ==========================================================================
   1. Canvas Particle Simulation (Veo & Gemini Stardust Effect)
   ========================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = [];
  const particleCount = Math.min(Math.floor((width * height) / 14000), 75);
  let mouse = { x: null, y: null, radius: 140 };

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.6;
      this.baseX = this.x;
      this.baseY = this.y;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.alpha = Math.random() * 0.5 + 0.2;
      this.color = Math.random() > 0.5 ? '129, 140, 248' : '56, 189, 248'; // Indigo or Cyan
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
      ctx.fill();
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse repulsion/attraction field
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * force * 2;
          this.y -= Math.sin(angle) * force * 2;
        }
      }
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Connect close particles with subtle iridescent threads
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          const opacity = (1 - dist / 110) * 0.16;
          ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
      particles[a].update();
      particles[a].draw();
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   2. Cursor Glow Follower
   ========================================================================== */
function initCursorGlow() {
  const glow = document.querySelector('.cursor-glow');
  if (!glow) return;

  let mouseX = -500;
  let mouseY = -500;
  let currentX = -500;
  let currentY = -500;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function renderCursor() {
    currentX += (mouseX - currentX) * 0.15;
    currentY += (mouseY - currentY) * 0.15;
    glow.style.left = `${currentX}px`;
    glow.style.top = `${currentY}px`;
    requestAnimationFrame(renderCursor);
  }
  renderCursor();
}

/* ==========================================================================
   3. Render Core Stats
   ========================================================================== */
function renderStats() {
  const container = document.getElementById('hero-stats-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.stats
    .map(
      (stat) => `
    <div class="glass-panel p-4 md:p-5 text-center border-beam">
      <div class="text-2xl md:text-3xl font-display font-bold gemini-text-gradient mb-1">${stat.value}</div>
      <div class="text-xs md:text-sm font-semibold text-slate-200">${stat.label}</div>
      <div class="text-[11px] text-slate-400 mt-0.5">${stat.sub}</div>
    </div>
  `
    )
    .join('');
}

/* ==========================================================================
   4. Render Projects with Category Filters
   ========================================================================== */
function renderProjects(filter = 'all') {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  const filtered =
    filter === 'all'
      ? PORTFOLIO_DATA.projects
      : filter === 'data'
      ? PORTFOLIO_DATA.projects.filter((p) => p.category === 'data' || p.category === 'ml')
      : PORTFOLIO_DATA.projects.filter((p) => p.category === 'backend' || p.category === 'web' || p.category === 'tech');

  container.innerHTML = filtered
    .map((project) => {
      const isDataOrML = project.category === 'data' || project.category === 'ml';
      return `
      <div class="project-card glass-panel p-6 flex flex-col justify-between group relative overflow-hidden" data-id="${project.id}">
        <div class="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all pointer-events-none"></div>

        <div>
          <div class="flex items-center justify-between mb-4">
            <span class="text-xs font-mono px-2.5 py-1 rounded-full ${
              isDataOrML
                ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                : 'bg-purple-500/10 text-purple-300 border border-purple-500/30'
            }">
              ${project.badge}
            </span>
            <span class="text-xs text-slate-500 font-mono">${project.year}</span>
          </div>

          <h3 class="text-xl font-display font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
            ${project.title}
          </h3>

          <p class="text-sm text-slate-300 line-clamp-2 mb-4 leading-relaxed">
            ${project.summary}
          </p>

          <div class="p-3 rounded-lg bg-slate-900/60 border border-slate-800/80 mb-4">
            <div class="text-[11px] font-mono text-cyan-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <i data-lucide="zap" class="w-3.5 h-3.5"></i> Key Impact
            </div>
            <p class="text-xs text-slate-300 font-medium">${project.metrics}</p>
          </div>

          <div class="flex flex-wrap gap-1.5 mb-6">
            ${project.tags
              .map(
                (tag) =>
                  `<span class="text-[11px] px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 font-mono">${tag}</span>`
              )
              .join('')}
          </div>
        </div>

        <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between">
          <button onclick="openProjectModal('${project.id}')" class="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors">
            Deep-Dive Case Study <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </button>
          <div class="flex items-center gap-2">
            <a href="${project.codeUrl}" target="_blank" rel="noopener noreferrer" class="p-2 rounded-lg bg-slate-800/60 hover:bg-slate-700/80 text-slate-300 hover:text-white transition-colors" title="View Source Code">
              <i data-lucide="github" class="w-4 h-4"></i>
            </a>
            ${
              project.demoUrl.startsWith('#')
                ? `<a href="${project.demoUrl}" class="p-2 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 transition-colors" title="Jump to Interactive Preview"><i data-lucide="play" class="w-4 h-4"></i></a>`
                : `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="p-2 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 transition-colors" title="Live Preview"><i data-lucide="external-link" class="w-4 h-4"></i></a>`
            }
          </div>
        </div>
      </div>
    `;
    })
    .join('');

  initLucideIcons();

  // Attach filter tab buttons logic
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.remove('bg-indigo-600', 'text-white', 'shadow-lg');
        b.classList.add('text-slate-400');
      });
      btn.classList.add('bg-indigo-600', 'text-white', 'shadow-lg');
      btn.classList.remove('text-slate-400');
      renderProjects(btn.dataset.filter);
    });
  });
}

/* ==========================================================================
   5. Render Skills Radar & Categories
   ========================================================================== */
function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.skillsData
    .map(
      (cat) => `
    <div class="glass-panel p-6 flex flex-col justify-between">
      <div>
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-cyan-400">
            <i data-lucide="${cat.icon}" class="w-5 h-5"></i>
          </div>
          <h3 class="text-base font-display font-bold text-white">${cat.category}</h3>
        </div>

        <div class="space-y-2.5">
          ${cat.skills
            .map(
              (s) => `
            <div class="flex items-center justify-between p-2 rounded-lg bg-slate-900/50 border border-slate-800/80 skill-tag">
              <span class="text-xs text-slate-200 font-medium">${s.name}</span>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded-full ${
                s.level === 'Expert' || s.level === 'Advanced' || s.level === 'Certified'
                  ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                  : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/30'
              }">${s.level}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </div>
  `
    )
    .join('');

  initLucideIcons();
}

/* ==========================================================================
   6. Render Experience Timeline
   ========================================================================== */
function renderExperience() {
  const container = document.getElementById('experience-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.experience
    .map(
      (exp, idx) => `
    <div class="relative pl-8 md:pl-10 pb-12 last:pb-2 group">
      <!-- Vertical line marker -->
      <div class="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center">
        <div class="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
      </div>
      ${
        idx !== PORTFOLIO_DATA.experience.length - 1
          ? '<div class="absolute left-[7px] top-6 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400/50 to-indigo-600/20"></div>'
          : ''
      }

      <div class="glass-panel p-6 md:p-7">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
          <div>
            <h3 class="text-lg font-display font-bold text-white group-hover:text-cyan-300 transition-colors">${exp.role}</h3>
            <div class="text-sm font-semibold text-indigo-400 flex items-center gap-2">
              <span>${exp.company}</span>
              <span class="text-slate-500">•</span>
              <span class="text-xs text-slate-400">${exp.type}</span>
            </div>
          </div>
          <div class="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 w-fit">
            <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
            ${exp.period}
          </div>
        </div>

        <ul class="space-y-2 mb-4 text-xs md:text-sm text-slate-300">
          ${exp.highlights
            .map(
              (h) => `
            <li class="flex items-start gap-2">
              <span class="text-cyan-400 mt-1">▹</span>
              <span class="leading-relaxed">${h}</span>
            </li>
          `
            )
            .join('')}
        </ul>

        <div class="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800">
          ${exp.skills
            .map(
              (s) =>
                `<span class="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-800/80 text-slate-300">${s}</span>`
            )
            .join('')}
        </div>
      </div>
    </div>
  `
    )
    .join('');

  initLucideIcons();
}

/* ==========================================================================
   7. Render Certifications & Education
   ========================================================================== */
function renderCertifications() {
  const container = document.getElementById('certifications-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.certifications
    .map(
      (cert) => `
    <div class="glass-panel p-5 border ${cert.border} relative overflow-hidden group hover:scale-[1.01] transition-all">
      <div class="flex items-start gap-4">
        <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-cyan-300 shrink-0">
          <i data-lucide="${cert.icon}" class="w-6 h-6"></i>
        </div>
        <div class="w-full">
          <div class="flex items-center justify-between gap-2">
            <h4 class="text-sm md:text-base font-bold text-white group-hover:text-cyan-300 transition-colors">${cert.name}</h4>
            <span class="text-[11px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">${cert.year}</span>
          </div>
          <div class="text-xs font-semibold text-indigo-400 mb-2.5">${cert.issuer}</div>
          ${
            cert.bulletPoints && cert.bulletPoints.length
              ? `<ul class="space-y-1.5 text-xs text-slate-300">
                  ${cert.bulletPoints.map((bp) => `<li class="flex items-start gap-2"><span class="text-cyan-400 mt-0.5">▹</span><span class="leading-relaxed">${bp}</span></li>`).join('')}
                </ul>`
              : `<p class="text-xs text-slate-300 leading-relaxed">${cert.details || ''}</p>`
          }
        </div>
      </div>
    </div>
  `
    )
    .join('');

  initLucideIcons();
}

function renderEducation() {
  const container = document.getElementById('education-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.education
    .map(
      (edu) => `
    <div class="glass-panel p-6 flex flex-col justify-between">
      <div>
        <div class="flex items-start justify-between gap-2 mb-2">
          <h4 class="text-base font-display font-bold text-white">${edu.degree}</h4>
          <span class="text-xs font-mono text-cyan-300 px-2.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 whitespace-nowrap">${edu.period}</span>
        </div>
        <div class="text-sm text-indigo-400 font-semibold mb-1">${edu.institution}</div>
        <div class="text-xs text-emerald-400 font-mono mb-4 flex items-center gap-1">
          <i data-lucide="check-circle" class="w-3.5 h-3.5"></i> ${edu.status}
        </div>

        <div class="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Key Focus Areas:</div>
        <div class="flex flex-wrap gap-1.5">
          ${edu.coursework
            .map(
              (c) =>
                `<span class="text-[11px] px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/50">${c}</span>`
            )
            .join('')}
        </div>
      </div>
    </div>
  `
    )
    .join('');

  initLucideIcons();
}

/* ==========================================================================
   8. Interactive Gemini Copilot AI Bar
   ========================================================================== */
function initGeminiCopilot() {
  const input = document.getElementById('gemini-input');
  const sendBtn = document.getElementById('gemini-send-btn');
  const responseBox = document.getElementById('gemini-response-box');
  const responseTitle = document.getElementById('gemini-response-title');
  const responseText = document.getElementById('gemini-response-text');
  const closeBtn = document.getElementById('gemini-response-close');
  const chips = document.querySelectorAll('.prompt-chip');

  if (!input || !sendBtn) return;

  function askQuery(query) {
    if (!query || query.trim() === '') return;
    const cleanQuery = query.toLowerCase().trim();

    // Find best match in knowledge base
    let bestMatch = null;
    let maxScore = 0;

    PORTFOLIO_DATA.copilotQA.forEach((qa) => {
      let score = 0;
      qa.keywords.forEach((keyword) => {
        if (cleanQuery.includes(keyword)) score += 2;
      });
      if (score > maxScore) {
        maxScore = score;
        bestMatch = qa;
      }
    });

    if (!bestMatch || maxScore === 0) {
      bestMatch = {
        title: `Response for: "${query}"`,
        response: `Krishna Sharma is a Technical Business Analyst with expertise in Exploratory Data Analysis (EDA), Python, Pandas, and REST API development (FastAPI, MERN). He has built flagship projects including a Sales Data Analytics Dashboard, Student Exam Predictor, and Task Manager API, and holds AWS Cloud and Red Hat certifications.`
      };
    }

    // Display with simulated streaming effect
    responseBox.classList.remove('hidden');
    responseTitle.textContent = bestMatch.title;
    responseText.innerHTML = '';
    responseText.classList.add('typing-cursor');

    let charIdx = 0;
    const fullText = bestMatch.response;
    const speed = 14;

    const interval = setInterval(() => {
      responseText.textContent = fullText.slice(0, charIdx++);
      if (charIdx > fullText.length) {
        clearInterval(interval);
        responseText.classList.remove('typing-cursor');
      }
    }, speed);

    input.value = '';
  }

  sendBtn.addEventListener('click', () => askQuery(input.value));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') askQuery(input.value);
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const prompt = chip.dataset.prompt;
      input.value = prompt;
      askQuery(prompt);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      responseBox.classList.add('hidden');
    });
  }
}

/* ==========================================================================
   9. Live Interactive Business Analytics Visualizer (Sales Data Dashboard)
   ========================================================================== */
function initAnalyticsPlayground() {
  const ctx = document.getElementById('analyticsChart');
  if (!ctx) return;

  const datasetConfig = {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    categories: {
      all: {
        revenue: [42, 48, 55, 63, 59, 74, 82, 88, 95, 110, 128, 142], // in $K
        conversion: [2.8, 3.1, 3.0, 3.4, 3.2, 3.8, 4.1, 4.0, 4.4, 4.7, 5.2, 5.6], // %
        profitMargin: [18.5, 19.2, 20.1, 21.0, 20.5, 22.4, 23.1, 23.8, 24.5, 25.2, 26.8, 27.5], // %
        kpiRevenue: '$142.0K',
        kpiConversion: '5.6%',
        kpiMargin: '27.5%',
        insight:
          'Exploratory analysis identified a +38% surge in Q4 holiday basket sizes. Automated category pruning boosted cumulative operating margin from 18.5% to 27.5%.'
      },
      electronics: {
        revenue: [22, 25, 29, 34, 31, 41, 46, 50, 56, 68, 82, 94],
        conversion: [3.4, 3.7, 3.5, 4.0, 3.8, 4.5, 4.8, 4.7, 5.3, 5.9, 6.4, 6.9],
        profitMargin: [22.0, 22.8, 23.5, 24.2, 23.9, 25.8, 26.4, 27.0, 27.8, 28.6, 30.1, 31.2],
        kpiRevenue: '$94.0K',
        kpiConversion: '6.9%',
        kpiMargin: '31.2%',
        insight:
          'Electronics showed the highest customer lifetime value (LTV) and lowest discount sensitivity, driving 66% of net revenue growth.'
      },
      apparel: {
        revenue: [12, 14, 16, 18, 17, 21, 23, 24, 25, 27, 30, 31],
        conversion: [2.1, 2.3, 2.2, 2.5, 2.4, 2.8, 3.0, 3.1, 3.2, 3.4, 3.7, 3.9],
        profitMargin: [14.0, 14.5, 15.2, 15.8, 15.5, 16.9, 17.4, 18.0, 18.5, 19.1, 20.2, 21.0],
        kpiRevenue: '$31.0K',
        kpiConversion: '3.9%',
        kpiMargin: '21.0%',
        insight:
          'Seasonal trend lines revealed peak returns in mid-summer. Targeted sizing filters and revised imagery reduced apparel return rates by 14%.'
      },
      supplies: {
        revenue: [8, 9, 10, 11, 11, 12, 13, 14, 14, 15, 16, 17],
        conversion: [3.0, 3.2, 3.1, 3.3, 3.3, 3.5, 3.6, 3.7, 3.7, 3.8, 4.0, 4.1],
        profitMargin: [24.0, 24.2, 24.8, 25.1, 25.0, 25.8, 26.1, 26.5, 26.8, 27.1, 27.9, 28.3],
        kpiRevenue: '$17.0K',
        kpiConversion: '4.1%',
        kpiMargin: '28.3%',
        insight:
          'Office Supplies maintain ultra-steady month-over-month recurring demand with stable 28% margin, forming a predictable revenue anchor.'
      }
    }
  };

  let activeMetric = 'revenue'; // 'revenue', 'conversion', 'profitMargin'
  let activeCategory = 'all';

  const chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: datasetConfig.months,
      datasets: [
        {
          label: 'Monthly Trend',
          data: datasetConfig.categories[activeCategory][activeMetric],
          borderColor: '#22d3ee',
          backgroundColor: 'rgba(34, 211, 238, 0.12)',
          fill: true,
          tension: 0.4,
          borderWidth: 3,
          pointRadius: 4,
          pointHoverRadius: 7,
          pointBackgroundColor: '#6366f1',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(15, 23, 42, 0.9)',
          borderColor: 'rgba(99, 102, 241, 0.4)',
          borderWidth: 1,
          titleFont: { family: 'Space Grotesk', size: 13 },
          bodyFont: { family: 'Plus Jakarta Sans', size: 12 },
          padding: 10,
          displayColors: false,
          callbacks: {
            label: function (context) {
              const val = context.parsed.y;
              if (activeMetric === 'revenue') return ` Revenue: $${val}K`;
              if (activeMetric === 'conversion') return ` Conversion Rate: ${val}%`;
              return ` Profit Margin: ${val}%`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#94a3b8', font: { family: 'JetBrains Mono', size: 11 } }
        },
        y: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: {
            color: '#94a3b8',
            font: { family: 'JetBrains Mono', size: 11 },
            callback: function (val) {
              if (activeMetric === 'revenue') return `$${val}k`;
              return `${val}%`;
            }
          }
        }
      }
    }
  });

  function updateDashboard() {
    const dataObj = datasetConfig.categories[activeCategory];
    chart.data.datasets[0].data = dataObj[activeMetric];

    // Change line color depending on metric
    if (activeMetric === 'revenue') {
      chart.data.datasets[0].borderColor = '#22d3ee';
      chart.data.datasets[0].backgroundColor = 'rgba(34, 211, 238, 0.12)';
    } else if (activeMetric === 'conversion') {
      chart.data.datasets[0].borderColor = '#a855f7';
      chart.data.datasets[0].backgroundColor = 'rgba(168, 85, 247, 0.12)';
    } else {
      chart.data.datasets[0].borderColor = '#10b981';
      chart.data.datasets[0].backgroundColor = 'rgba(16, 185, 129, 0.12)';
    }

    chart.update();

    // Update KPI card numbers
    document.getElementById('kpi-revenue-val').textContent = dataObj.kpiRevenue;
    document.getElementById('kpi-conversion-val').textContent = dataObj.kpiConversion;
    document.getElementById('kpi-margin-val').textContent = dataObj.kpiMargin;
    document.getElementById('analytics-insight-text').textContent = dataObj.insight;
  }

  // Metric Switch Buttons
  document.querySelectorAll('.metric-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.metric-btn').forEach((b) => {
        b.classList.remove('bg-indigo-600/40', 'border-indigo-400', 'text-white');
        b.classList.add('text-slate-400', 'border-slate-800');
      });
      btn.classList.add('bg-indigo-600/40', 'border-indigo-400', 'text-white');
      btn.classList.remove('text-slate-400', 'border-slate-800');
      activeMetric = btn.dataset.metric;
      updateDashboard();
    });
  });

  // Category Selector Dropdown / Pills
  document.querySelectorAll('.category-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.category-pill').forEach((p) => {
        p.classList.remove('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40');
        p.classList.add('text-slate-400', 'border-transparent');
      });
      pill.classList.add('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40');
      pill.classList.remove('text-slate-400', 'border-transparent');
      activeCategory = pill.dataset.category;
      updateDashboard();
    });
  });
}

/* ==========================================================================
   10. Project Deep-Dive Modal Drawer
   ========================================================================== */
function initProjectModals() {
  const overlay = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!overlay || !closeBtn) return;

  closeBtn.addEventListener('click', () => {
    overlay.classList.remove('active');
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      overlay.classList.remove('active');
    }
  });
}

window.openProjectModal = function (projectId) {
  const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
  if (!project) return;

  const overlay = document.getElementById('project-modal');
  const title = document.getElementById('modal-title');
  const badge = document.getElementById('modal-badge');
  const year = document.getElementById('modal-year');
  const desc = document.getElementById('modal-desc');
  const metrics = document.getElementById('modal-metrics');
  const highlights = document.getElementById('modal-highlights');
  const tags = document.getElementById('modal-tags');
  const codeLink = document.getElementById('modal-code-link');
  const demoLink = document.getElementById('modal-demo-link');

  title.textContent = project.title;
  badge.textContent = project.badge;
  year.textContent = project.year;
  desc.textContent = project.description;
  metrics.textContent = project.metrics;

  highlights.innerHTML = project.highlights
    .map(
      (h) => `
    <li class="flex items-start gap-2.5 text-xs md:text-sm text-slate-300">
      <span class="text-cyan-400 font-bold mt-0.5">✔</span>
      <span>${h}</span>
    </li>
  `
    )
    .join('');

  tags.innerHTML = project.tags
    .map(
      (t) =>
        `<span class="text-xs px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-slate-200 font-mono">${t}</span>`
    )
    .join('');

  codeLink.href = project.codeUrl;
  demoLink.href = project.demoUrl;

  overlay.classList.add('active');
  initLucideIcons();
};

/* ==========================================================================
   11. Contact Actions & Toast Alerts
   ========================================================================== */
function initContactActions() {
  const copyBtn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('toast');
  const contactForm = document.getElementById('contact-form');

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard
        .writeText(PORTFOLIO_DATA.personal.email)
        .then(() => {
          showToast(`Copied ${PORTFOLIO_DATA.personal.email} to clipboard!`);
        })
        .catch(() => {
          showToast(`Email: ${PORTFOLIO_DATA.personal.email}`);
        });
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const message = document.getElementById('form-message').value;

      const mailtoUri = `mailto:${PORTFOLIO_DATA.personal.email}?subject=Portfolio Inquiry from ${encodeURIComponent(
        name
      )}&body=${encodeURIComponent(`From: ${name} (${email})\n\nMessage:\n${message}`)}`;

      window.location.href = mailtoUri;
      showToast('Opening your email client...');
      contactForm.reset();
    });
  }
}

/* ==========================================================================
   12. Mobile Nav & Smooth Scroll
   ========================================================================== */
function initMobileNav() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const menu = document.getElementById('mobile-menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
    });
  });
}

/* Helper to re-run Lucide icons on dynamically created DOM */
function initLucideIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/* ==========================================================================
   13. Animated Typewriter Subtitle for Hero Section
   ========================================================================== */
function initTypewriter() {
  const el = document.getElementById('typewriter-text');
  if (!el) return;

  const roles = [
    'Web Developer',
    'Backend Engineer',
    'Python & Data Analysis',
    'Machine Learning',
    'FastAPI & MERN Stack'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const typeSpeed = 90;
  const deleteSpeed = 45;
  const pauseEnd = 1800;
  const pauseStart = 350;

  function tick() {
    const current = roles[roleIdx];

    if (isDeleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
    }

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIdx === current.length) {
      delay = pauseEnd;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = pauseStart;
    }

    setTimeout(tick, delay);
  }

  tick();
}
