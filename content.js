const storage = {
  user: 'be_user',
  users: 'be_users',
  token: 'be_token',
  orders: 'be_orders',
  feedback: 'be_feedback',
  cart: 'be_cart',
  theme: 'be_theme',
  timerEnd: 'be_timer_end'
};

const state = {
  screen: 'dashboard',
  location: 'Delhi',
  orderMode: 'buy',
  isExploded: false,
  activePartId: 'filter_layer',
  manualStep: 0,
  navOpen: false,
  rating: 5,
  loginCaptcha: null,
  signupCaptcha: null,
  exitPromptShown: false,
  timerEndsAt: Number(localStorage.getItem(storage.timerEnd) || 0),
  cart: JSON.parse(localStorage.getItem(storage.cart) || '{}'),
  user: JSON.parse(localStorage.getItem(storage.user) || 'null'),
  users: JSON.parse(localStorage.getItem(storage.users) || '[]'),
  orders: JSON.parse(localStorage.getItem(storage.orders) || '[]'),
  feedback: JSON.parse(localStorage.getItem(storage.feedback) || '[]')
};

const cities = ['Delhi', 'Mumbai', 'Bengaluru', 'Kolkata', 'Chennai', 'Pune', 'Hyderabad'];

const aqiProfiles = {
  Delhi: { base: 168, pm25: 91, pm10: 184, co: 1.7, humidity: 34 },
  Mumbai: { base: 96, pm25: 42, pm10: 92, co: 0.9, humidity: 68 },
  Bengaluru: { base: 74, pm25: 29, pm10: 61, co: 0.6, humidity: 56 },
  Kolkata: { base: 132, pm25: 68, pm10: 143, co: 1.2, humidity: 72 },
  Chennai: { base: 88, pm25: 36, pm10: 80, co: 0.8, humidity: 74 },
  Pune: { base: 82, pm25: 34, pm10: 72, co: 0.7, humidity: 48 },
  Hyderabad: { base: 105, pm25: 51, pm10: 102, co: 1.0, humidity: 46 }
};

const pollutantInfo = {
  pm25: {
    label: 'PM2.5',
    about: 'Fine particles smaller than 2.5 microns that stay suspended in the air for long periods.',
    danger: 'They can reach deep into the lungs and aggravate asthma, heart strain, and long-term inflammation.',
    safe: 'A practical indoor target is below 35 ug/m3 for short exposure, and much lower for sustained use.'
  },
  pm10: {
    label: 'PM10',
    about: 'Coarser dust and smoke particles that are still small enough to be inhaled.',
    danger: 'They irritate the nose, throat, and upper respiratory tract, especially in dusty or traffic-heavy zones.',
    safe: 'Try to keep indoor levels below 50 ug/m3 where people spend long hours.'
  },
  co: {
    label: 'CO',
    about: 'Carbon monoxide produced by incomplete combustion from traffic, generators, or indoor burning.',
    danger: 'It reduces oxygen delivery in the body and becomes more dangerous in enclosed rooms.',
    safe: 'Indoor CO should stay very low. Persistent readings near 2 ppm or above deserve investigation.'
  }
};

const purifierParts = [
  { id: 'top_cover', name: 'Top Cover', summary: 'Directs clean air out through the top grille.', function: 'Air outlet cap that smooths the final clean-air stream and protects the fan opening.', price: 120, className: 'top-cover', side: 'left' },
  { id: 'fan', name: 'Fan', summary: 'Pulls polluted air upward through the purifier.', function: 'Brushless fan motor that creates the suction needed to move air across each filtration layer.', price: 260, className: 'fan-part', side: 'right' },
  { id: 'filter_layer', name: 'Filter', summary: 'Captures dust and fine suspended particles.', function: 'Primary filter cartridge that traps larger debris and the finer particulate load before clean-air release.', price: 320, className: 'filter-part', side: 'left' },
  { id: 'charcoal_layer', name: 'Charcoal', summary: 'Absorbs odor, smoke, and gas-heavy air.', function: 'Activated charcoal stage that reduces smell, cooking residue, and some gaseous pollutants indoors.', price: 180, className: 'charcoal-layer', side: 'right' },
  { id: 'control_board', name: 'Control Board', summary: 'Regulates power flow and fan speed.', function: 'Electronic control module that stabilizes power delivery and manages consistent purifier operation.', price: 170, className: 'control-board', side: 'left' },
  { id: 'base_cover', name: 'Base', summary: 'Supports the purifier and channels intake air.', function: 'Bottom housing that keeps the build stable while allowing polluted air to enter from the lower intake.', price: 90, className: 'base-cover', side: 'right' }
];

const assemblySteps = [
  { title: 'Prepare housing', body: 'Clean the body shell and keep the air inlet holes open.' },
  { title: 'Place control board', body: 'Fix the board near the base and route the USB power safely.' },
  { title: 'Seat the filter', body: 'Place the 3-in-1 filter vertically so air cannot bypass it.' },
  { title: 'Mount fan', body: 'Align the DC fan above the filter to pull air upward.' },
  { title: 'Lock top cover', body: 'Snap the outlet grille into place and check for vibration.' },
  { title: 'Test airflow', body: 'Run for 10 minutes and confirm clean air exits from the top.' }
];

const products = [
  { value: 'diy_kit', label: 'Full DIY kit', buy: 899, rent: 249 },
  { value: 'custom_build', label: 'Custom Build', buy: 0, rent: 0 },
  { value: 'top_cover', label: 'Top Cover', buy: 120, rent: 35 },
  { value: 'fan', label: 'Fan', buy: 260, rent: 80 },
  { value: 'filter_layer', label: 'Filter', buy: 320, rent: 90 },
  { value: 'charcoal_layer', label: 'Charcoal', buy: 180, rent: 55 },
  { value: 'control_board', label: 'Control Board', buy: 170, rent: 50 },
  { value: 'base_cover', label: 'Base', buy: 90, rent: 30 },
  { value: 'rental_kit', label: 'Rental kit', buy: 0, rent: 299 }
];

const scenarios = [
  ['Hostel students', 'Shared rooms near traffic collect dust quickly.', 'One low-cost purifier per room.', 'Cleaner study spaces.'],
  ['Schools', 'Children need simple action plans on high AQI days.', 'Use kits as STEM projects.', 'Awareness becomes protection.'],
  ['Elderly people', 'Respiratory discomfort rises with dust and outdoor pollution.', 'Run filters during high AQI hours.', 'Lower exposure indoors.'],
  ['Offices', 'Small teams delay expensive air systems.', 'Deploy multiple DIY units near desks.', 'Affordable first response.'],
  ['Kitchens', 'Cooking smoke and odor linger.', 'Use charcoal-heavy layers.', 'Reduced odor and particles.']
];

const education = [
  {
    title: 'AQI made simple',
    body: 'AQI is a single score that tells you when the air needs a response.',
    takeaway: 'Check it, then change behavior the same day.'
  },
  {
    title: 'Indoor air matters',
    body: 'Outdoor pollution, cooking smoke, and dust all raise indoor exposure.',
    takeaway: 'A closed room is not automatically a safe room.'
  },
  {
    title: 'Use filtration smartly',
    body: 'Run the purifier during traffic peaks, dusty hours, and cooking periods.',
    takeaway: 'Target the hours that create the most exposure.'
  }
];

const team = [
  ['Ajisth Sharma', 'Tech & System Build'],
  ['Akshra Tripathi', 'User Experience'],
  ['Ajitesh Parashari', 'Visual Content & Influencing'],
  ['Aishwarya Singh', 'Research & Analysis'],
  ['Aditya Pratap Singh', 'Product Outreach']
];

const starterFeedback = [
  { id: 'demo-1', name: 'Aarav', rating: 5, location: 'Delhi', comment: 'The exploded purifier view made the build feel easy enough for a hostel room.' },
  { id: 'demo-2', name: 'Meera', rating: 4, location: 'Pune', comment: 'The AQI alerts helped us decide when to keep windows closed near traffic.' }
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
let trendChart = null;
let aqiAnimationFrame = null;
let timerInterval = null;

function getThemeMeta() {
  const dark = document.body.classList.contains('dark');
  return {
    dark,
    tick: dark ? 'rgba(226, 232, 240, 0.82)' : '#64748b',
    grid: 'rgba(148, 163, 184, 0.16)',
    tooltipBg: dark ? 'rgba(2, 6, 23, 0.94)' : 'rgba(15, 23, 42, 0.9)'
  };
}

function setText(selector, value) {
  const node = $(selector);
  if (node) node.textContent = value;
}

function save() {
  localStorage.setItem(storage.user, JSON.stringify(state.user));
  localStorage.setItem(storage.users, JSON.stringify(state.users));
  localStorage.setItem(storage.orders, JSON.stringify(state.orders));
  localStorage.setItem(storage.feedback, JSON.stringify(state.feedback));
  localStorage.setItem(storage.cart, JSON.stringify(state.cart));
}

function formatCurrency(value) {
  return `Rs. ${Number(value || 0).toLocaleString('en-IN')}`;
}

function getPart(partId = state.activePartId) {
  return purifierParts.find((part) => part.id === partId) || purifierParts[0];
}

function showToast(message, type = 'success') {
  const container = $('#toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 240);
  }, 2600);
}

function syncThemeToggle() {
  const toggle = $('#themeToggle');
  if (!toggle) return;
  const dark = document.body.classList.contains('dark');
  toggle.setAttribute('aria-pressed', String(dark));
  toggle.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
}

function renderNavState() {
  $('#appHeader')?.classList.toggle('nav-open', state.navOpen);
  $('#navBackdrop')?.classList.remove('active');
  $('#navBackdrop')?.setAttribute('aria-hidden', 'true');
  document.body.classList.toggle('nav-open', state.navOpen);
}

function migrateLegacyCart() {
  const map = {
    filter: 'filter_layer',
    base_body: 'base_cover',
    bottom_cover: 'base_cover'
  };

  let changed = false;
  const nextCart = {};
  Object.entries(state.cart).forEach(([id, quantity]) => {
    const nextId = map[id] || id;
    nextCart[nextId] = (nextCart[nextId] || 0) + Number(quantity || 0);
    if (nextId !== id) changed = true;
  });

  if (changed) {
    state.cart = nextCart;
    save();
  }
}

function formatTimerUnit(value) {
  return String(Math.max(0, value)).padStart(2, '0');
}

function renderTimerDisplay() {
  const display = $('#timerDisplay');
  const badge = $('#timerBadge');
  if (!display || !badge) return;

  const remainingMs = state.timerEndsAt ? Math.max(0, state.timerEndsAt - Date.now()) : 0;
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const active = remainingMs > 0;

  display.textContent = active ? `${formatTimerUnit(minutes)}:${formatTimerUnit(seconds)}` : '--:--';
  badge.classList.toggle('active', active);
  badge.classList.toggle('warning', active && remainingMs <= 10000);
}

function closeTimerModal() {
  $('#timerModal')?.classList.remove('active');
  $('#timerModal')?.setAttribute('aria-hidden', 'true');
}

function openTimerModal() {
  const minutesInput = $('#timerMinutes');
  const secondsInput = $('#timerSeconds');
  const remainingMs = state.timerEndsAt ? Math.max(0, state.timerEndsAt - Date.now()) : 0;

  if (minutesInput && secondsInput) {
    if (remainingMs > 0) {
      const totalSeconds = Math.ceil(remainingMs / 1000);
      minutesInput.value = String(Math.floor(totalSeconds / 60));
      secondsInput.value = String(totalSeconds % 60);
    } else {
      minutesInput.value = '15';
      secondsInput.value = '0';
    }
  }

  $('#timerModal')?.classList.add('active');
  $('#timerModal')?.setAttribute('aria-hidden', 'false');
}

function openTimerDoneModal() {
  $('#timerDoneModal')?.classList.add('active');
  $('#timerDoneModal')?.setAttribute('aria-hidden', 'false');
}

function closeTimerDoneModal() {
  $('#timerDoneModal')?.classList.remove('active');
  $('#timerDoneModal')?.setAttribute('aria-hidden', 'true');
}

function clearTimer({ keepPopup = false } = {}) {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
  state.timerEndsAt = 0;
  localStorage.removeItem(storage.timerEnd);
  renderTimerDisplay();
  if (!keepPopup) closeTimerModal();
}

function completeTimer() {
  clearTimer({ keepPopup: true });
  closeTimerModal();
  openTimerDoneModal();
}

function startTimerLoop() {
  if (timerInterval) clearInterval(timerInterval);
  renderTimerDisplay();

  timerInterval = setInterval(() => {
    if (!state.timerEndsAt) {
      clearTimer({ keepPopup: true });
      return;
    }

    const remainingMs = state.timerEndsAt - Date.now();
    if (remainingMs <= 0) {
      completeTimer();
      return;
    }

    renderTimerDisplay();
  }, 1000);
}

function startTimerFromModal() {
  const minutes = Math.max(0, Number($('#timerMinutes')?.value || 0));
  const seconds = Math.max(0, Number($('#timerSeconds')?.value || 0));
  const totalSeconds = minutes * 60 + seconds;

  if (!minutes) {
    showToast('Minutes are required for the purifier timer.', 'warning');
    return;
  }
  if (!totalSeconds) {
    showToast('Set a timer duration greater than 0 seconds.', 'warning');
    return;
  }

  state.timerEndsAt = Date.now() + totalSeconds * 1000;
  localStorage.setItem(storage.timerEnd, String(state.timerEndsAt));
  closeTimerDoneModal();
  closeTimerModal();
  startTimerLoop();
  showToast('Purifier timer started.');
}

function toggleProfileDropdown(forceValue) {
  const dropdown = $('#profileDropdown');
  if (!dropdown) return;
  if (!state.user && forceValue !== false) return;
  const next = typeof forceValue === 'boolean' ? forceValue : !dropdown.classList.contains('active');
  dropdown.classList.toggle('active', next);
  dropdown.setAttribute('aria-hidden', String(!next));
}

function logoutUser() {
  state.user = null;
  state.exitPromptShown = false;
  localStorage.removeItem(storage.token);
  save();
  toggleProfileDropdown(false);
  renderAuthState();
  switchScreen('dashboard');
  openAuth();
  showToast('Logged out.');
}

function switchScreen(id) {
  state.screen = id;
  state.navOpen = false;
  toggleProfileDropdown(false);
  renderNavState();
  $$('.screen').forEach((screen) => screen.classList.toggle('active', screen.id === id));
  $$('.tab').forEach((tab) => tab.classList.toggle('active', tab.dataset.screen === id));
  const activeScreen = document.getElementById(id);
  if (activeScreen) activeScreen.scrollTop = 0;
  runEntranceAnimations();
}

function runEntranceAnimations() {
  $$('.screen.active .animate-in').forEach((node, index) => {
    node.style.animationDelay = node.style.getPropertyValue('--delay') || `${index * 0.06}s`;
    node.classList.remove('visible');
    requestAnimationFrame(() => node.classList.add('visible'));
  });
}

function setupParticles() {
  const field = $('.particles');
  if (!field) return;
  field.innerHTML = Array.from({ length: 40 }, (_, index) => {
    const left = (index * 29) % 100;
    const delay = (index % 10) * 0.45;
    const duration = 9 + (index % 8);
    const size = 4 + (index % 8);
    return `<span class="particle" style="left:${left}%; bottom:${(index * 17) % 120}px; width:${size}px; height:${size}px; animation-delay:${delay}s; animation-duration:${duration}s"></span>`;
  }).join('');
}

function classifyAqi(aqi) {
  if (aqi <= 50) return { category: 'Good', color: '#16a34a', health: 'Air quality is healthy for most people.' };
  if (aqi <= 100) return { category: 'Moderate', color: '#f59e0b', health: 'Sensitive groups should reduce prolonged outdoor exertion.' };
  if (aqi <= 150) return { category: 'Sensitive Risk', color: '#f97316', health: 'Children, elderly people, and asthma patients should reduce exposure.' };
  return { category: aqi > 200 ? 'Hazardous' : 'Unhealthy', color: '#ef4444', health: 'Reduce outdoor exposure and run filtration indoors.' };
}

function getAqi(location) {
  const profile = aqiProfiles[location] || aqiProfiles.Delhi;
  const hour = new Date().getHours();
  const wave = Math.sin((hour / 24) * Math.PI * 2) * 14;
  const aqi = Math.round(Math.max(28, Math.min(260, profile.base + wave)));
  const meta = classifyAqi(aqi);
  const trend = Array.from({ length: 7 }, (_, index) => {
    const dailyWave = Math.round(Math.sin((index + hour / 24) * 1.2) * 18);
    return { day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index], aqi: Math.max(24, Math.min(280, aqi + dailyWave + (index - 3) * 3)) };
  });
  const purifierHours = aqi > 200 ? 8 : aqi > 150 ? 6 : aqi > 100 ? 4 : 2;

  return {
    location,
    aqi,
    ...meta,
    pollutants: {
      pm25: Math.round(profile.pm25 + aqi * 0.05),
      pm10: Math.round(profile.pm10 + aqi * 0.08),
      co: Number((profile.co + aqi * 0.002).toFixed(2))
    },
    trend,
    suggestions: [
      aqi > 150 ? 'Avoid outdoor activity during peak traffic hours.' : 'Outdoor activity is acceptable if symptoms are low.',
      `Use your DIY purifier for ${purifierHours} hours today.`,
      aqi < 100 ? 'Ventilate the room when traffic is low.' : 'Keep windows closed near busy roads and run filtration indoors.'
    ],
    alert: aqi > 150 ? 'High AQI alert: indoor filtration and reduced exposure are recommended right now.' : ''
  };
}

function animateValue(selector, endValue) {
  const node = $(selector);
  if (!node) return;
  const startValue = Number(node.dataset.value || 0);
  const duration = 720;
  const startTime = performance.now();
  if (aqiAnimationFrame) cancelAnimationFrame(aqiAnimationFrame);

  const tick = (now) => {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const next = Math.round(startValue + (endValue - startValue) * eased);
    node.textContent = String(next);
    node.dataset.value = String(next);
    if (progress < 1) aqiAnimationFrame = requestAnimationFrame(tick);
  };

  aqiAnimationFrame = requestAnimationFrame(tick);
}

function renderAqi() {
  const data = getAqi(state.location);
  const meter = $('#aqiMeter');
  if (meter) {
    meter.style.setProperty('--meter-color', data.color);
    meter.style.setProperty('--meter-fill', `${Math.min(100, (data.aqi / 260) * 100)}%`);
    meter.setAttribute('aria-label', `${data.location} AQI ${data.aqi}, ${data.category}`);
  }
  animateValue('#aqiValue', data.aqi);
  setText('#aqiCategory', data.category);
  setText('#aqiHealth', data.health);

  const pollutants = [
    ['pm25', 'PM2.5', data.pollutants.pm25, 160, 'ug/m3'],
    ['pm10', 'PM10', data.pollutants.pm10, 260, 'ug/m3'],
    ['co', 'CO', data.pollutants.co, 4, 'ppm']
  ];
  const pollutantList = $('#pollutantList');
  if (pollutantList) {
    pollutantList.innerHTML = pollutants.map(([id, label, value, max, unit]) => `
      <article class="pollutant hover-lift" data-pollutant="${id}" tabindex="0" role="button" aria-label="Open ${label} details">
        <header><span>${label}</span><strong>${value} ${unit}</strong></header>
        <div class="bar"><span style="width:${Math.min(100, (value / max) * 100)}%"></span></div>
      </article>
    `).join('');
  }

  const insightGrid = $('#insightGrid');
  if (insightGrid) insightGrid.innerHTML = data.suggestions.map((suggestion) => `<article class="hover-lift">${suggestion}</article>`).join('');

  const alert = $('#aqiAlert');
  if (alert) {
    alert.classList.toggle('active', Boolean(data.alert));
    alert.textContent = data.alert;
  }

  drawTrendChart(data.trend, data.color);
}

function drawTrendChart(points, color) {
  const canvas = $('#trendChart');
  if (!canvas || !window.Chart) return;
  const context = canvas.getContext('2d');
  const theme = getThemeMeta();
  const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, `${color}55`);
  gradient.addColorStop(1, `${color}05`);

  if (trendChart) {
    trendChart.data.labels = points.map((point) => point.day);
    trendChart.data.datasets[0].data = points.map((point) => point.aqi);
    trendChart.data.datasets[0].borderColor = color;
    trendChart.data.datasets[0].backgroundColor = gradient;
    trendChart.options.plugins.tooltip.backgroundColor = theme.tooltipBg;
    trendChart.options.scales.x.ticks.color = theme.tick;
    trendChart.options.scales.y.ticks.color = theme.tick;
    trendChart.options.scales.y.grid.color = theme.grid;
    trendChart.update();
    return;
  }

  trendChart = new window.Chart(context, {
    type: 'line',
    data: {
      labels: points.map((point) => point.day),
      datasets: [{
        data: points.map((point) => point.aqi),
        tension: 0.42,
        fill: true,
        borderColor: color,
        backgroundColor: gradient,
        borderWidth: 3,
        pointRadius: 0,
        pointHitRadius: 28,
        pointHoverRadius: 7,
        pointHoverBackgroundColor: color,
        pointHoverBorderColor: '#ffffff',
        pointHoverBorderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 850, easing: 'easeOutCubic' },
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          displayColors: false,
          backgroundColor: theme.tooltipBg,
          titleColor: '#fff',
          bodyColor: '#fff',
          intersect: false,
          callbacks: {
            label(context) {
              return `AQI ${context.parsed.y}`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { color: theme.tick, font: { weight: 700 } }
        },
        y: {
          grid: { color: theme.grid },
          border: { display: false },
          ticks: { color: theme.tick, font: { weight: 700 } }
        }
      }
    }
  });
}

function renderExplodedStack() {
  const stack = $('#explodedStack');
  if (!stack) return;
  stack.innerHTML = purifierParts.map((part, index) => `
    <button class="exploded-part ${part.className} side-${part.side}" type="button" data-part="${part.id}" style="--row:${index}">
      <span class="part-model">
        <span class="model-detail"></span>
      </span>
      <span class="part-copy">
        <strong class="part-name">${part.name}</strong>
        <small class="part-summary">${part.summary}</small>
      </span>
    </button>
  `).join('');
  renderPartInspector();
  renderPurifierAssemblyState();
}

function renderPurifierAssemblyState() {
  const stage = $('#explodedStage');
  const toggle = $('#toggleAssemblyBtn');
  const message = $('#assemblyModeText');
  const reassemble = $('#reassembleBtn');
  if (!stage || !toggle || !message || !reassemble) return;

  stage.classList.toggle('exploded', state.isExploded);
  toggle.textContent = state.isExploded ? 'Reassemble purifier' : 'Explode purifier';
  message.textContent = state.isExploded
    ? 'Hover over separated parts to inspect each layer. Click a part to add it to the cart.'
    : 'Click the purifier to trigger a real exploded view.';
  reassemble.hidden = !state.isExploded;
}

function toggleAssemblyState(forceValue) {
  state.isExploded = typeof forceValue === 'boolean' ? forceValue : !state.isExploded;
  renderPurifierAssemblyState();
}

function setActivePart(partId, statusText = 'Hover a layer to inspect it.') {
  if (!purifierParts.some((part) => part.id === partId)) return;
  state.activePartId = partId;
  renderPartInspector(statusText);
  $$('#explodedStack [data-part]').forEach((node) => node.classList.toggle('active', node.dataset.part === partId));
}

function renderPartInspector(statusText = 'Hover a layer to inspect it.') {
  const part = getPart();
  setText('#activePartName', part.name);
  setText('#activePartFunction', `${part.summary} ${part.function}`);
  setText('#activePartPrice', formatCurrency(part.price));
  setText('#activePartStatus', statusText);
  const addButton = $('#detailAddPart');
  if (addButton) addButton.textContent = `Add ${part.name}`;
  setText('#selectedPartCount', `${cartItems().reduce((sum, item) => sum + item.quantity, 0)} items`);
}

function cartItems() {
  return Object.entries(state.cart)
    .map(([id, quantity]) => ({ ...purifierParts.find((part) => part.id === id), quantity }))
    .filter((item) => item.id);
}

function cartTotal() {
  return cartItems().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function addPart(partId, sourceNode) {
  state.cart[partId] = (state.cart[partId] || 0) + 1;
  if (sourceNode) {
    sourceNode.classList.remove('part-pulse');
    requestAnimationFrame(() => sourceNode.classList.add('part-pulse'));
  }
  save();
  renderCart();
  renderBuildProgress();
  renderSelectedParts();
  renderPricing();
  renderImpact();
  flyToCart(sourceNode);
  const part = purifierParts.find((item) => item.id === partId);
  showToast(`${part.name} added to cart`);
}

function changeCart(partId, delta) {
  const next = (state.cart[partId] || 0) + delta;
  if (next <= 0) delete state.cart[partId];
  else state.cart[partId] = next;
  save();
  renderCart();
  renderBuildProgress();
  renderSelectedParts();
  renderPricing();
  renderImpact();
}

function flyToCart(sourceNode) {
  if (!sourceNode) return;
  const rect = sourceNode.getBoundingClientRect();
  const chip = document.createElement('span');
  chip.className = 'fly-chip';
  chip.textContent = '+';
  chip.style.left = `${rect.left + rect.width / 2}px`;
  chip.style.top = `${rect.top + rect.height / 2}px`;
  document.body.appendChild(chip);
  requestAnimationFrame(() => chip.classList.add('fly'));
  setTimeout(() => chip.remove(), 820);
}

function renderCart() {
  const items = cartItems();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  setText('#cartBadge', count);
  setText('#cartTotal', formatCurrency(cartTotal()));

  const cart = $('#cartItems');
  if (!cart) return;
  cart.innerHTML = items.length ? items.map((item) => `
    <article class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <span>${formatCurrency(item.price)} each</span>
      </div>
      <div class="qty-controls">
        <button type="button" data-cart-minus="${item.id}">-</button>
        <b>${item.quantity}</b>
        <button type="button" data-cart-plus="${item.id}">+</button>
      </div>
      <button class="remove-cart-item" type="button" data-cart-remove="${item.id}">Remove</button>
    </article>
  `).join('') : '<p class="empty-state">Your cart is empty. Click purifier parts to add them.</p>';
}

function renderSelectedParts() {
  const selected = cartItems();
  const target = $('#selectedParts');
  if (!target) return;
  target.innerHTML = selected.length ? selected.map((item) => `
    <article>
      <span>${item.name} x ${item.quantity}</span>
      <strong>${formatCurrency(item.price * item.quantity)}</strong>
    </article>
  `).join('') : '<p class="small-note">Hover and click parts in the exploded view to build your purifier.</p>';
  setText('#buildTotal', formatCurrency(cartTotal()));
  setText('#selectedPartCount', `${selected.reduce((sum, item) => sum + item.quantity, 0)} items`);
}

function renderBuildProgress() {
  const selectedCount = Object.keys(state.cart).length;
  const percent = Math.round((selectedCount / purifierParts.length) * 100);
  setText('#buildPercent', `${percent}%`);
  const bar = $('#buildProgressBar');
  if (bar) bar.style.width = `${percent}%`;
  setText('#buildProgressLabel', percent === 100 ? 'Complete purifier kit selected' : `${selectedCount} of ${purifierParts.length} core parts selected`);
}

function renderManualBlueprint() {
  const blueprint = $('#manualBlueprint');
  if (!blueprint) return;
  const step = assemblySteps[state.manualStep];
  blueprint.innerHTML = `
    <header class="manual-blueprint-head">
      <p class="kicker">Blueprint manual</p>
      <h3>DIY purifier field notes</h3>
      <span>Step ${state.manualStep + 1} of ${assemblySteps.length}</span>
    </header>
    <div class="manual-blueprint-grid single-step">
      <article class="manual-step active">
        <span class="manual-step-no">0${state.manualStep + 1}</span>
        <div class="manual-step-copy">
          <h4>${step.title}</h4>
          <p>${step.body}</p>
          <em>${state.manualStep < assemblySteps.length - 1 ? 'Arrow to next stage' : 'Run airflow test and monitor noise'}</em>
        </div>
      </article>
      <div class="manual-step-nav">
        <button class="secondary-action ripple-btn" id="manualPrev" type="button" ${state.manualStep === 0 ? 'disabled' : ''}>Previous</button>
        <button class="primary-action ripple-btn" id="manualNext" type="button" ${state.manualStep === assemblySteps.length - 1 ? 'disabled' : ''}>Next</button>
      </div>
    </div>
  `;
}

function priceOrder() {
  const product = products.find((item) => item.value === $('#productType')?.value) || products[0];
  const quantity = Math.max(1, Number($('#quantity')?.value || 1));
  const customUnit = Math.max(cartTotal(), 0);
  const unit = product.value === 'custom_build'
    ? customUnit
    : state.orderMode === 'rent'
      ? product.rent
      : product.buy;
  const subtotal = unit * quantity;
  const service = state.orderMode === 'rent' ? Math.round(subtotal * 0.08) : 0;
  const delivery = subtotal >= 1000 ? 0 : 60;
  const total = subtotal + service + delivery;
  const deliveryTime = state.orderMode === 'rent' ? '1-2 days' : quantity > 3 ? '5-6 days' : '3-4 days';
  return { product, quantity, unit, subtotal, service, delivery, total, deliveryTime };
}

function renderPricing() {
  const price = priceOrder();
  setText('#priceProduct', price.product.label);
  setText('#deliveryTime', price.deliveryTime);
  const target = $('#priceLines');
  if (!target) return;
  target.innerHTML = [
    ['Unit price', formatCurrency(price.unit)],
    ['Subtotal', formatCurrency(price.subtotal)],
    ['Service fee', formatCurrency(price.service)],
    ['Delivery', price.delivery ? formatCurrency(price.delivery) : 'Free'],
    ['Total', formatCurrency(price.total), 'total']
  ].map(([label, value, className]) => `<div class="${className || ''}"><span>${label}</span><strong>${value}</strong></div>`).join('');
  renderOrderCartSummary();
}

function renderOrderCartSummary() {
  const target = $('#customCartSummary');
  if (!target) return;
  const items = cartItems();
  const isCustom = $('#productType')?.value === 'custom_build';
  target.classList.toggle('active', isCustom);
  if (!isCustom) {
    target.innerHTML = '';
    return;
  }
  target.innerHTML = `
    <div class="custom-summary-head">
      <p class="kicker">Custom build checkout</p>
      <strong>${items.length ? formatCurrency(cartTotal()) : 'No parts selected'}</strong>
    </div>
    ${items.length ? items.map((item) => `
      <article>
        <span>${item.name} x ${item.quantity}</span>
        <strong>${formatCurrency(item.price * item.quantity)}</strong>
      </article>
    `).join('') : '<p class="small-note">Add parts from the DIY screen to create a custom order.</p>'}
  `;
}

function renderOrders() {
  const table = $('#ordersTable');
  if (!table) return;
  table.innerHTML = state.orders.length ? state.orders.map((order) => `
    <tr>
      <td>${order.name}</td>
      <td>${order.product}</td>
      <td>${order.mode}</td>
      <td>${order.quantity}</td>
      <td>Rs. ${order.total}</td>
      <td>${order.delivery}</td>
    </tr>
  `).join('') : '<tr><td colspan="6">No orders yet. Submit the form to store one locally.</td></tr>';
}

function renderImpact() {
  const hours = Number($('#usageHours')?.value || 4);
  const room = Number($('#roomSize')?.value || 120);
  const reduction = Math.round(hours * room * 0.42);
  const aqiReduction = Math.min(68, Math.round(hours * 4.2 + room * 0.08));
  const health = Math.min(96, Math.round(55 + hours * 4 + Math.min(room / 30, 8)));
  const saved = Math.min(94, Math.round(aqiReduction * 1.2));
  const purifiers = Math.max(128, state.orders.length + Object.keys(state.cart).length);
  setText('#hoursLabel', hours);
  setText('#pollutionReduced', `${aqiReduction} AQI pts`);
  setText('#healthEstimate', `${health}% cleaner indoor exposure estimate. ${reduction} g pollutants reduced.`);
  const fill = $('#healthLevelFill');
  if (fill) fill.style.width = `${health}%`;
  setText('#impactScore', `You saved ${saved}% pollution today`);
  setText('#airSimCount', `${saved}% reduced`);

  const metrics = [
    ['Users impacted', Math.max(342, state.users.length + 342), 'users'],
    ['Purifiers built', purifiers, 'kits'],
    ['Pollution reduced', purifiers * 38, 'g']
  ];
  const metricGrid = $('#metricGrid');
  if (metricGrid) {
    metricGrid.innerHTML = metrics.map(([label, value, suffix]) => `
      <article class="metric-card hover-lift">
        <span>${label}</span>
        <strong data-count="${value}">0</strong>
        <em>${suffix}</em>
      </article>
    `).join('');
    animateCounters();
  }

  const badges = [
    ['Starter Builder', saved >= 20],
    ['Air Guardian', saved >= 45],
    ['Clean Air Champion', saved >= 70]
  ];
  const badgeGrid = $('#badgeGrid');
  if (badgeGrid) {
    badgeGrid.innerHTML = badges.map(([label, unlocked]) => `
      <span class="impact-badge ${unlocked ? 'unlocked' : ''}">${unlocked ? 'Unlocked' : 'Locked'}: ${label}</span>
    `).join('');
  }
}

function animateCounters() {
  $$('[data-count]').forEach((node) => {
    const target = Number(node.dataset.count || 0);
    const start = performance.now();
    const duration = 900;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = Math.round(target * eased).toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function renderScenarios() {
  const grid = $('#scenarioGrid');
  if (!grid) return;
  grid.innerHTML = scenarios.map(([title, problem, solution, impact]) => `
    <article class="hover-lift">
      <h4>${title}</h4>
      <p><b>Problem:</b> ${problem}</p>
      <p><b>Solution:</b> ${solution}</p>
      <p><b>Impact:</b> ${impact}</p>
    </article>
  `).join('');
}

function renderEducation() {
  const grid = $('#educationGrid');
  if (!grid) return;
  grid.innerHTML = education.map((item) => `
    <article class="hover-lift">
      <h3>${item.title}</h3>
      <p>${item.body}</p>
      <strong>${item.takeaway}</strong>
    </article>
  `).join('');
}

function renderStars() {
  const picker = $('#starPicker');
  if (!picker) return;
  picker.innerHTML = Array.from({ length: 5 }, (_, index) => {
    const value = index + 1;
    return `<button class="${value <= state.rating ? 'active' : ''}" type="button" data-rating="${value}" aria-label="${value} stars">&#9733;</button>`;
  }).join('');
}


function renderFeedback() {
  const list = $('#feedbackList');
  if (!list) return;
  const items = [...state.feedback, ...starterFeedback];
  setText('#feedbackCount', `${items.length} entries`);
  list.innerHTML = items.map((item) => `
    <article class="feedback-item hover-lift">
      <div class="card-head">
        <div><strong>${item.name}</strong><p>${item.location}</p></div>
        <div class="feedback-meta">
          <span>${'&#9733;'.repeat(item.rating)}</span>
          ${String(item.id).startsWith('demo-') ? '' : `<button class="delete-feedback" type="button" data-feedback-delete="${item.id}">Delete</button>`}
        </div>
      </div>
      <p>${item.comment}</p>
    </article>
  `).join('');
}

function renderTeam() {
  const grid = $('#teamGrid');
  if (!grid) return;
  grid.innerHTML = team.map(([name, role], index) => `
    <article class="hover-lift team-card" style="--team-hue:${index * 18}deg">
      <span class="avatar">${name.split(' ').map((part) => part[0]).join('')}</span>
      <h3>${name}</h3>
      <p>${role}</p>
    </article>
  `).join('');
}

function renderAuthState() {
  const authText = $('#authButtonText');
  if (authText) authText.textContent = state.user ? state.user.name.split(' ')[0] : 'Login';
  setText('#profileName', state.user?.name || 'Breathe Easy User');
  setText('#profileEmail', state.user?.email || 'user@example.com');
  $('#authButton')?.classList.toggle('logged-in', Boolean(state.user));
  if (state.user) {
    const orderName = $('#orderName');
    const feedbackName = $('#feedbackName');
    const feedbackLocation = $('#feedbackLocation');
    if (orderName && !orderName.value) orderName.value = state.user.name;
    if (feedbackName && !feedbackName.value) feedbackName.value = state.user.name;
    if (feedbackLocation) feedbackLocation.value = state.user.location || 'Delhi';
    state.location = state.user.location || state.location;
    const location = $('#locationSelect');
    if (location) location.value = state.location;
  }
  if (!state.user) toggleProfileDropdown(false);
  updateAuthGate();
}

function hydrateSelects() {
  const location = $('#locationSelect');
  const signupLocation = $('#signupLocation');
  const productType = $('#productType');
  if (location) location.innerHTML = cities.map((city) => `<option>${city}</option>`).join('');
  if (signupLocation) signupLocation.innerHTML = cities.map((city) => `<option>${city}</option>`).join('');
  if (productType) productType.innerHTML = products.map((product) => `<option value="${product.value}">${product.label}</option>`).join('');
  if (location) location.value = state.location;
}

function createCaptcha() {
  const left = 2 + Math.floor(Math.random() * 8);
  const right = 2 + Math.floor(Math.random() * 8);
  return { left, right, answer: left + right };
}

function refreshCaptchas() {
  state.loginCaptcha = createCaptcha();
  state.signupCaptcha = createCaptcha();
  setText('#loginCaptchaQ', `${state.loginCaptcha.left} + ${state.loginCaptcha.right} =`);
  setText('#signupCaptchaQ', `${state.signupCaptcha.left} + ${state.signupCaptcha.right} =`);
}

function passwordHash(email, password) {
  return btoa(unescape(encodeURIComponent(`${email.trim().toLowerCase()}::${password}`)));
}

function fakeJwt(user) {
  return btoa(JSON.stringify({ sub: user.email, name: user.name, iat: Date.now() }));
}

function openAuth() {
  setText('#loginError', '');
  setText('#signupError', '');
  toggleProfileDropdown(false);
  $('#authModal')?.classList.add('active');
  $('#authModal')?.setAttribute('aria-hidden', 'false');
  refreshCaptchas();
}

function closeAuth() {
  if (!state.user) return;
  $('#authModal')?.classList.remove('active');
  $('#authModal')?.setAttribute('aria-hidden', 'true');
}

function updateAuthGate() {
  const locked = !state.user;
  document.body.classList.toggle('auth-locked', locked);
  if (locked) {
    state.navOpen = false;
    renderNavState();
    toggleProfileDropdown(false);
    setAuthMode('login');
    $('#authModal')?.classList.add('active');
    $('#authModal')?.setAttribute('aria-hidden', 'false');
  } else {
    $('#authModal')?.classList.remove('active');
    $('#authModal')?.setAttribute('aria-hidden', 'true');
  }
}

function setAuthMode(mode) {
  $$('.auth-tab').forEach((tab) => tab.classList.toggle('active', tab.dataset.auth === mode));
  $('#loginForm')?.classList.toggle('hidden', mode !== 'login');
  $('#signupForm')?.classList.toggle('hidden', mode !== 'signup');
  refreshCaptchas();
}

function openManual() {
  state.manualStep = 0;
  renderManualBlueprint();
  $('#manualModal')?.classList.add('active');
  $('#manualModal')?.setAttribute('aria-hidden', 'false');
}

function closeManual() {
  $('#manualModal')?.classList.remove('active');
  $('#manualModal')?.setAttribute('aria-hidden', 'true');
}

function openPollutantInfo(id) {
  const meta = pollutantInfo[id];
  if (!meta) return;
  setText('#pollutantTitle', meta.label);
  setText('#pollutantAbout', meta.about);
  setText('#pollutantDanger', meta.danger);
  setText('#pollutantSafe', meta.safe);
  $('#pollutantModal')?.classList.add('active');
  $('#pollutantModal')?.setAttribute('aria-hidden', 'false');
}

function closePollutantInfo() {
  $('#pollutantModal')?.classList.remove('active');
  $('#pollutantModal')?.setAttribute('aria-hidden', 'true');
}

function openExitModal() {
  if (state.exitPromptShown || !state.user || $('#manualModal')?.classList.contains('active') || $('#pollutantModal')?.classList.contains('active')) return;
  state.exitPromptShown = true;
  $('#exitModal')?.classList.add('active');
  $('#exitModal')?.setAttribute('aria-hidden', 'false');
}

function closeExitModal() {
  $('#exitModal')?.classList.remove('active');
  $('#exitModal')?.setAttribute('aria-hidden', 'true');
  state.exitPromptShown = false;
}

function bindEvents() {
  $$('.tab').forEach((tab) => tab.addEventListener('click', () => switchScreen(tab.dataset.screen)));
  $$('[data-go]').forEach((button) => button.addEventListener('click', () => switchScreen(button.dataset.go)));
  $('.brand')?.addEventListener('click', (event) => {
    event.preventDefault();
    const nextState = !state.navOpen;
    switchScreen('dashboard');
    state.navOpen = nextState;
    renderNavState();
  });
  $('#themeToggle')?.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem(storage.theme, document.body.classList.contains('dark') ? 'dark' : 'light');
    syncThemeToggle();
    renderAqi();
  });
  $('#timerBadge')?.addEventListener('click', openTimerModal);
  $$('[data-action="timer"]').forEach((button) => button.addEventListener('click', openTimerModal));
  $('#cancelTimer')?.addEventListener('click', closeTimerModal);
  $('#timerOverlay')?.addEventListener('click', closeTimerModal);
  $('#startTimerConfirm')?.addEventListener('click', startTimerFromModal);
  $('#closeTimerDone')?.addEventListener('click', closeTimerDoneModal);
  $('#timerDoneOverlay')?.addEventListener('click', closeTimerDoneModal);

  $('#authButton')?.addEventListener('click', (event) => {
    event.stopPropagation();
    if (!state.user) {
      openAuth();
      return;
    }
    toggleProfileDropdown();
  });
  $('#logoutButton')?.addEventListener('click', logoutUser);
  $('#closeAuth')?.addEventListener('click', closeAuth);
  $('#authOverlay')?.addEventListener('click', closeAuth);
  $$('.auth-tab').forEach((tab) => tab.addEventListener('click', () => setAuthMode(tab.dataset.auth)));

  $$('.password-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.target);
      if (!input) return;
      input.type = input.type === 'password' ? 'text' : 'password';
      button.textContent = input.type === 'password' ? 'Show' : 'Hide';
    });
  });

  $('#signupForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = $('#signupName').value.trim();
    const email = $('#signupEmail').value.trim().toLowerCase();
    const password = $('#signupPassword').value;
    const location = $('#signupLocation').value;
    const answer = Number($('#signupCaptchaA').value);

    if (answer !== state.signupCaptcha.answer) {
      setText('#signupError', 'Captcha answer is incorrect.');
      refreshCaptchas();
      return;
    }
    if (state.users.some((user) => user.email === email)) {
      setText('#signupError', 'This email is already registered.');
      return;
    }
    if (password.length < 6) {
      setText('#signupError', 'Password must be at least 6 characters.');
      return;
    }

    const user = { name, email, location, passwordHash: passwordHash(email, password) };
    state.users.push(user);
    state.user = { name, email, location };
    state.exitPromptShown = false;
    localStorage.setItem(storage.token, fakeJwt(user));
    save();
    renderAuthState();
    renderImpact();
    renderAqi();
    switchScreen('dashboard');
    closeAuth();
    showToast('Account created and session saved.');
  });

  $('#loginForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = $('#loginEmail').value.trim().toLowerCase();
    const password = $('#loginPassword').value;
    const answer = Number($('#loginCaptchaA').value);

    if (answer !== state.loginCaptcha.answer) {
      setText('#loginError', 'Captcha answer is incorrect.');
      refreshCaptchas();
      return;
    }

    const user = state.users.find((item) => item.email === email && item.passwordHash === passwordHash(email, password));
    if (!user) {
      setText('#loginError', 'Invalid email or password.');
      return;
    }

    state.user = { name: user.name, email: user.email, location: user.location };
    state.exitPromptShown = false;
    localStorage.setItem(storage.token, fakeJwt(user));
    save();
    renderAuthState();
    renderImpact();
    renderAqi();
    switchScreen('dashboard');
    closeAuth();
    showToast('Logged in successfully.');
  });

  $('#locationSelect')?.addEventListener('change', (event) => {
    state.location = event.target.value;
    renderAqi();
    showToast(`AQI updated for ${state.location}`);
  });

  $('#assembledPurifier')?.addEventListener('click', () => toggleAssemblyState(true));
  $('#toggleAssemblyBtn')?.addEventListener('click', () => toggleAssemblyState());
  $('#reassembleBtn')?.addEventListener('click', () => toggleAssemblyState(false));
  $('#detailAddPart')?.addEventListener('click', () => addPart(state.activePartId, $('#explodedStack [data-part].active')));

  $('#explodedStack')?.addEventListener('click', (event) => {
    if (!state.isExploded) return;
    const part = event.target.closest('[data-part]');
    if (!part) return;
    setActivePart(part.dataset.part, 'Selected in the part details panel.');
  });
  $('#explodedStack')?.addEventListener('mouseover', (event) => {
    const part = event.target.closest('[data-part]');
    if (!part) return;
    setActivePart(part.dataset.part, 'Layer focused in the inspection panel.');
  });
  $('#explodedStack')?.addEventListener('focusin', (event) => {
    const part = event.target.closest('[data-part]');
    if (!part) return;
    setActivePart(part.dataset.part, 'Layer focused in the inspection panel.');
  });

  $('#selectFullBuild')?.addEventListener('click', () => {
    purifierParts.forEach((part) => {
      if (!state.cart[part.id]) state.cart[part.id] = 1;
    });
    save();
    renderCart();
    renderSelectedParts();
    renderBuildProgress();
    renderPricing();
    renderImpact();
    showToast('Full purifier build selected.');
  });

  $('#floatingCart')?.addEventListener('click', () => {
    $('#cartDrawer')?.classList.add('active');
    $('#cartDrawer')?.setAttribute('aria-hidden', 'false');
  });
  $('#closeCart')?.addEventListener('click', closeCart);
  $('#cartOverlay')?.addEventListener('click', closeCart);
  $('#checkoutBtn')?.addEventListener('click', () => {
    closeCart();
    switchScreen('order');
    state.orderMode = 'buy';
    const select = $('#productType');
    if (select) select.value = 'custom_build';
    $$('.toggle-group button').forEach((item) => item.classList.toggle('active', item.dataset.mode === 'buy'));
    renderPricing();
    showToast('Complete the order form to continue.');
  });
  $('#cartItems')?.addEventListener('click', (event) => {
    const plus = event.target.closest('[data-cart-plus]');
    const minus = event.target.closest('[data-cart-minus]');
    const remove = event.target.closest('[data-cart-remove]');
    if (plus) changeCart(plus.dataset.cartPlus, 1);
    if (minus) changeCart(minus.dataset.cartMinus, -1);
    if (remove) {
      delete state.cart[remove.dataset.cartRemove];
      save();
      renderCart();
      renderSelectedParts();
      renderBuildProgress();
      renderPricing();
      renderImpact();
    }
  });

  $('#openManual')?.addEventListener('click', openManual);
  $('#openManual')?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openManual();
    }
  });
  $('#closeManual')?.addEventListener('click', closeManual);
  $('#manualOverlay')?.addEventListener('click', closeManual);
  $('#manualBlueprint')?.addEventListener('click', (event) => {
    if (event.target.closest('#manualPrev')) {
      state.manualStep = Math.max(0, state.manualStep - 1);
      renderManualBlueprint();
    }
    if (event.target.closest('#manualNext')) {
      state.manualStep = Math.min(assemblySteps.length - 1, state.manualStep + 1);
      renderManualBlueprint();
    }
  });

  $$('.toggle-group button').forEach((button) => {
    button.addEventListener('click', () => {
      state.orderMode = button.dataset.mode;
      $$('.toggle-group button').forEach((item) => item.classList.toggle('active', item === button));
      renderPricing();
    });
  });
  $('#productType')?.addEventListener('change', () => {
    if ($('#productType')?.value === 'custom_build') {
      state.orderMode = 'buy';
      $$('.toggle-group button').forEach((item) => item.classList.toggle('active', item.dataset.mode === 'buy'));
    }
    renderPricing();
  });
  $('#quantity')?.addEventListener('input', renderPricing);

  $('#orderForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const price = priceOrder();
    const order = {
      id: Date.now(),
      name: $('#orderName').value,
      phone: $('#orderPhone').value,
      address: $('#orderAddress').value,
      product: price.product.label,
      mode: state.orderMode,
      quantity: price.quantity,
      total: price.total,
      delivery: price.deliveryTime
    };
    state.orders.unshift(order);
    save();
    setText('#orderStatus', `Order stored. Estimated delivery: ${order.delivery}.`);
    renderOrders();
    renderImpact();
    showToast('Order saved locally.');
  });

  $('#clearOrders')?.addEventListener('click', () => {
    state.orders = [];
    save();
    renderOrders();
    renderImpact();
  });

  $('#usageHours')?.addEventListener('input', renderImpact);
  $('#roomSize')?.addEventListener('input', renderImpact);
  $('#pollutantList')?.addEventListener('click', (event) => {
    const card = event.target.closest('[data-pollutant]');
    if (!card) return;
    openPollutantInfo(card.dataset.pollutant);
  });
  $('#pollutantList')?.addEventListener('keydown', (event) => {
    const card = event.target.closest('[data-pollutant]');
    if (!card) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openPollutantInfo(card.dataset.pollutant);
    }
  });
  $('#closePollutant')?.addEventListener('click', closePollutantInfo);
  $('#pollutantOverlay')?.addEventListener('click', closePollutantInfo);

  $('#starPicker')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-rating]');
    if (!button) return;
    state.rating = Number(button.dataset.rating);
    renderStars();
  });

  $('#feedbackForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    state.feedback.unshift({
      id: Date.now(),
      name: $('#feedbackName').value,
      rating: state.rating,
      location: $('#feedbackLocation').value,
      comment: $('#feedbackComment').value
    });
    $('#feedbackComment').value = '';
    save();
    renderFeedback();
    showToast('Feedback submitted.');
  });

  $('#feedbackList')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-feedback-delete]');
    if (!button) return;
    state.feedback = state.feedback.filter((item) => String(item.id) !== button.dataset.feedbackDelete);
    save();
    renderFeedback();
    showToast('Feedback deleted.');
  });

  $$('.ripple-btn').forEach((button) => {
    button.addEventListener('click', (event) => {
      const ripple = document.createElement('span');
      const rect = button.getBoundingClientRect();
      ripple.className = 'ripple';
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      button.appendChild(ripple);
      setTimeout(() => ripple.remove(), 620);
    });
  });

  $('#dismissExit')?.addEventListener('click', closeExitModal);
  $('#closeExitNote')?.addEventListener('click', closeExitModal);
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.header-actions')) toggleProfileDropdown(false);
    if (state.navOpen && !event.target.closest('#appHeader')) {
      state.navOpen = false;
      renderNavState();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    closeManual();
    closePollutantInfo();
    closeExitModal();
    closeTimerModal();
    closeTimerDoneModal();
    closeAuth();
    toggleProfileDropdown(false);
    state.navOpen = false;
    renderNavState();
  });
  window.addEventListener('beforeunload', (event) => {
    if (!state.user || state.exitPromptShown) return;
    state.exitPromptShown = true;
    $('#exitModal')?.classList.add('active');
    $('#exitModal')?.setAttribute('aria-hidden', 'false');
    event.preventDefault();
    event.returnValue = '';
  });
}

function closeCart() {
  $('#cartDrawer')?.classList.remove('active');
  $('#cartDrawer')?.setAttribute('aria-hidden', 'true');
}

function init() {
  if (localStorage.getItem(storage.theme) === 'dark') document.body.classList.add('dark');
  migrateLegacyCart();
  if (state.timerEndsAt && state.timerEndsAt <= Date.now()) {
    state.timerEndsAt = 0;
    localStorage.removeItem(storage.timerEnd);
  }
  syncThemeToggle();
  renderNavState();
  renderTimerDisplay();
  if (state.timerEndsAt) startTimerLoop();
  setupParticles();
  hydrateSelects();
  refreshCaptchas();
  renderExplodedStack();
  setActivePart(state.activePartId);
  renderCart();
  renderSelectedParts();
  renderBuildProgress();
  renderManualBlueprint();
  renderAqi();
  renderPricing();
  renderOrders();
  renderImpact();
  renderScenarios();
  renderEducation();
  renderStars();
  renderFeedback();
  renderTeam();
  renderAuthState();
  bindEvents();
  runEntranceAnimations();
  if (state.user) setTimeout(() => showToast('AQI is high today. Check smart recommendations.'), 900);
}

document.addEventListener('DOMContentLoaded', init);
