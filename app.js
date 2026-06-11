// StockVision AI - Application Controller and Mock Database

// ==========================================
// 1. DATA STORE (MOCK DATABASE)
// ==========================================

let appState = {
  currentUser: {
    name: "Felipe Rivas",
    role: "Gerente de Operaciones"
  },
  
  // Real-Time monitored stores
  stores: [
    { id: "st-1", name: "Local Chicureo", status: "CRITICAL", stockRate: 65, lowStockItems: 18, lastUpdate: "Hace 4 min" },
    { id: "st-2", name: "Local Vitacura", status: "NORMAL", stockRate: 98, lowStockItems: 2, lastUpdate: "Hace 12 min" },
    { id: "st-3", name: "Local La Dehesa", status: "WARNING", stockRate: 85, lowStockItems: 9, lastUpdate: "Hace 18 min" },
    { id: "st-4", name: "Local Las Condes", status: "NORMAL", stockRate: 96, lowStockItems: 3, lastUpdate: "Hace 22 min" },
    { id: "st-5", name: "Local Providencia", status: "WARNING", stockRate: 82, lowStockItems: 11, lastUpdate: "Hace 30 min" },
    { id: "st-6", name: "Local Santiago Centro", status: "CRITICAL", stockRate: 58, lowStockItems: 24, lastUpdate: "Hace 35 min" },
    { id: "st-7", name: "Local Viña del Mar", status: "NORMAL", stockRate: 95, lowStockItems: 4, lastUpdate: "Hace 45 min" },
    { id: "st-8", name: "Local Concepción", status: "NORMAL", stockRate: 94, lowStockItems: 5, lastUpdate: "Hace 1 hora" },
    { id: "st-9", name: "Local Antofagasta", status: "WARNING", stockRate: 89, lowStockItems: 7, lastUpdate: "Hace 1 hora" }
  ],
  
  // Photo Feed (Instagram layout)
  feed: [
    {
      id: "f-1",
      storeName: "Local Chicureo",
      employeeName: "Roberto Gomez",
      avatarInitials: "RG",
      time: "Hace 4 min",
      imageSrc: "assets/shelf_empty.png",
      aiStatus: "red",
      analysis: "Quiebre Crítico Detectado: Góndola de Bebidas (0% Stock)",
      comment: "Pasillo 3 (Líquidos) sin reposición. Carga agotada en bodega también."
    },
    {
      id: "f-2",
      storeName: "Local La Dehesa",
      employeeName: "Ana Maria Lopez",
      avatarInitials: "AL",
      time: "Hace 18 min",
      imageSrc: "assets/shelf_low.png",
      aiStatus: "yellow",
      analysis: "Stock Bajo (15%): Góndola de Snacks & Patatas Fritas",
      comment: "Afluencia alta por víspera de festivo. Repositor en camino."
    },
    {
      id: "f-3",
      storeName: "Local Vitacura",
      employeeName: "Cristian Soto",
      avatarInitials: "CS",
      time: "Hace 12 min",
      imageSrc: "assets/shelf_full.png",
      aiStatus: "green",
      analysis: "Stock Óptimo (98%): Góndola de Cervezas y Licores",
      comment: "Góndolas completamente ordenadas y repuestas según planograma corporativo."
    }
  ],
  
  // Critical active alerts
  alerts: [
    { id: "alt-1", store: "Local Chicureo", message: "Góndola de Bebidas sin stock disponible.", time: "17:48" },
    { id: "alt-2", store: "Local Santiago Centro", message: "Quiebre Crítico en pasillo de Aceites y Abarrotes.", time: "17:16" }
  ],

  selectedFilter: "ALL"
};

// ==========================================
// 2. CHART CONFIGURATIONS & INITIALIZATION
// ==========================================
let trendChartInstance = null;
let storeChartInstance = null;
let categoryChartInstance = null;

function initCharts() {
  const ctxTrend = document.getElementById('trendChart').getContext('2d');
  const ctxStore = document.getElementById('storeChart').getContext('2d');
  const ctxCategory = document.getElementById('categoryChart').getContext('2d');

  // Common options
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#B3B3B3',
          font: { family: 'Inter', size: 11 }
        }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: '#737373', font: { family: 'Inter', size: 10 } }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: '#737373', font: { family: 'Inter', size: 10 } }
      }
    }
  };

  // 1. Trend Chart (Line)
  const goldGradient = ctxTrend.createLinearGradient(0, 0, 0, 200);
  goldGradient.addColorStop(0, 'rgba(214, 170, 125, 0.4)');
  goldGradient.addColorStop(1, 'rgba(214, 170, 125, 0)');

  trendChartInstance = new Chart(ctxTrend, {
    type: 'line',
    data: {
      labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Hoy'],
      datasets: [{
        label: 'Disponibilidad %',
        data: [94.5, 93.8, 92.1, 93.0, 89.2, 91.6, 88.5],
        borderColor: '#D4AA7D',
        borderWidth: 2,
        backgroundColor: goldGradient,
        fill: true,
        tension: 0.4
      }]
    },
    options: commonOptions
  });

  // 2. Outages by Store (Bar)
  storeChartInstance = new Chart(ctxStore, {
    type: 'bar',
    data: {
      labels: ['Chicureo', 'Stgo. Centro', 'La Dehesa', 'Providencia', 'Vitacura'],
      datasets: [{
        label: 'Items en Quiebre',
        data: [18, 24, 9, 11, 2],
        backgroundColor: [
          '#D9534F', // Critical
          '#D9534F', // Critical
          '#E5A93C', // Warning
          '#E5A93C', // Warning
          '#4EAD73'  // Normal
        ],
        borderRadius: 4
      }]
    },
    options: {
      ...commonOptions,
      plugins: {
        legend: { display: false }
      }
    }
  });

  // 3. Shortage by Product Category (Doughnut)
  categoryChartInstance = new Chart(ctxCategory, {
    type: 'doughnut',
    data: {
      labels: ['Bebidas', 'Snacks', 'Abarrotes', 'Lácteos', 'Limpieza'],
      datasets: [{
        data: [40, 25, 15, 12, 8],
        backgroundColor: [
          '#D4AA7D',
          '#C29B70',
          '#A68057',
          '#7F5E3D',
          '#594027'
        ],
        borderWidth: 1,
        borderColor: '#1E1E1E'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: '#B3B3B3',
            font: { family: 'Inter', size: 10 }
          }
        }
      }
    }
  });
}

function updateChartsData() {
  if (!trendChartInstance || !storeChartInstance || !categoryChartInstance) return;

  // Recalculate store outages based on state
  const criticalOrWarningStores = appState.stores.filter(s => s.status !== "NORMAL");
  const labels = criticalOrWarningStores.map(s => s.name.replace("Local ", ""));
  const data = criticalOrWarningStores.map(s => s.lowStockItems);
  const colors = criticalOrWarningStores.map(s => s.status === "CRITICAL" ? '#D9534F' : '#E5A93C');

  storeChartInstance.data.labels = labels.slice(0, 5);
  storeChartInstance.data.datasets[0].data = data.slice(0, 5);
  storeChartInstance.data.datasets[0].backgroundColor = colors.slice(0, 5);
  storeChartInstance.update();

  // Dynamic category adjustments or mock changes
  categoryChartInstance.data.datasets[0].data = [
    appState.feed.filter(f => f.aiStatus === 'red').length * 20 + 20,
    25,
    15,
    12,
    8
  ];
  categoryChartInstance.update();
}

// ==========================================
// 3. RUNTIME / NAVIGATION UTILITIES
// ==========================================

function updateClock() {
  const clockEl = document.getElementById("live-clock");
  if (clockEl) {
    const now = new Date();
    clockEl.innerText = now.toLocaleTimeString('es-CL', { hour12: false });
  }
}
setInterval(updateClock, 1000);
updateClock();

function showView(viewId) {
  document.querySelectorAll('.app-view').forEach(view => {
    view.classList.remove('active');
  });
  
  const targetView = document.getElementById(viewId);
  if (targetView) {
    targetView.classList.add('active');
    
    // Initialize charts when entering dashboard
    if (viewId === 'dashboard-view' && !trendChartInstance) {
      // Delay slightly to ensure canvas is rendered
      setTimeout(initCharts, 100);
    }
  }
}

// Check session storage for persisting login state
if (localStorage.getItem("stockvision_logged_in") === "true") {
  showView("dashboard-view");
}

// ==========================================
// 4. AUTHENTICATION FLOW
// ==========================================

function handleLogin() {
  const usernameInput = document.getElementById("username").value.trim();
  const passwordInput = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("auth-error-msg");
  
  // Premium simulation login: accepts admin / password123
  if (usernameInput.toLowerCase() === "admin" && passwordInput === "password123") {
    errorMsg.style.display = "none";
    localStorage.setItem("stockvision_logged_in", "true");
    
    // Visual transition
    const authCard = document.querySelector(".auth-card");
    authCard.style.transform = "scale(0.95)";
    authCard.style.opacity = "0";
    
    setTimeout(() => {
      showView("dashboard-view");
      renderAll();
    }, 300);
  } else {
    errorMsg.style.display = "block";
    errorMsg.classList.add("fade-in");
    
    // Shake animation on inputs
    const authInputs = document.querySelectorAll(".auth-input");
    authInputs.forEach(input => {
      input.style.borderColor = "var(--status-red)";
      setTimeout(() => {
        input.style.borderColor = "var(--border-color)";
      }, 2000);
    });
  }
}

function handleLogout() {
  localStorage.setItem("stockvision_logged_in", "false");
  
  // Clean charts state
  if (trendChartInstance) trendChartInstance.destroy();
  if (storeChartInstance) storeChartInstance.destroy();
  if (categoryChartInstance) categoryChartInstance.destroy();
  trendChartInstance = null;
  storeChartInstance = null;
  categoryChartInstance = null;

  // Reset inputs
  document.getElementById("username").value = "admin";
  document.getElementById("password").value = "password123";
  document.getElementById("auth-error-msg").style.display = "none";
  
  // Reset transitions
  const authCard = document.querySelector(".auth-card");
  if (authCard) {
    authCard.style.transform = "scale(1)";
    authCard.style.opacity = "1";
  }

  showView("auth-view");
}

// ==========================================
// 5. STORE & FEED DYNAMIC RENDERING
// ==========================================

function filterStores(statusFilter) {
  appState.selectedFilter = statusFilter;
  
  // Toggle active class on filter buttons
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  
  const activeBtnMap = {
    "ALL": "filter-all",
    "CRITICAL": "filter-critical",
    "WARNING": "filter-warning",
    "NORMAL": "filter-normal"
  };
  
  const activeBtnId = activeBtnMap[statusFilter];
  if (activeBtnId) {
    document.getElementById(activeBtnId).classList.add("active");
  }
  
  renderStoresList();
}

function renderStoresList() {
  const storeListEl = document.getElementById("store-list");
  if (!storeListEl) return;
  
  storeListEl.innerHTML = "";
  
  const filtered = appState.stores.filter(store => {
    if (appState.selectedFilter === "ALL") return true;
    return store.status === appState.selectedFilter;
  });
  
  if (filtered.length === 0) {
    storeListEl.innerHTML = `
      <div style="text-align: center; padding: 40px 20px; color: var(--text-muted); font-size: 13px;">
        No hay locales en esta categoría.
      </div>
    `;
    return;
  }
  
  filtered.forEach(store => {
    const card = document.createElement("div");
    
    let alertClass = "normal-status";
    let statusLabel = "Óptimo";
    let statusClass = "status-green-ui";
    
    if (store.status === "CRITICAL") {
      alertClass = "critical-alert";
      statusLabel = "Crítico";
      statusClass = "status-red-ui";
    } else if (store.status === "WARNING") {
      alertClass = "warning-alert";
      statusLabel = "Bajo Stock";
      statusClass = "status-yellow-ui";
    }
    
    card.className = `store-card ${alertClass} fade-in`;
    card.onclick = () => {
      // Zoom into store reports in the feed
      highlightStoreInFeed(store.name);
    };
    
    card.innerHTML = `
      <div class="store-card-header">
        <div>
          <h3 class="store-name">${store.name}</h3>
          <span class="store-meta">${store.lastUpdate}</span>
        </div>
        <div class="store-status-badge ${statusClass}">
          <span class="status-dot"></span>
          <span>${statusLabel}</span>
        </div>
      </div>
      <div class="store-card-body">
        <span class="store-info-label">Stock General</span>
        <span class="store-info-val" style="color: ${store.status === "CRITICAL" ? 'var(--status-red)' : store.status === "WARNING" ? 'var(--status-yellow)' : 'var(--status-green)'}">${store.stockRate}%</span>
        
        <span class="store-info-label">Ítems Críticos</span>
        <span class="store-info-val">${store.lowStockItems}</span>
      </div>
    `;
    
    storeListEl.appendChild(card);
  });
}

function renderPhotoFeed() {
  const feedEl = document.getElementById("photo-feed");
  if (!feedEl) return;
  
  feedEl.innerHTML = "";
  
  appState.feed.forEach(item => {
    const card = document.createElement("div");
    card.className = "feed-card fade-in";
    card.id = `feed-item-${item.id}`;
    
    let statusDotColor = "green";
    if (item.aiStatus === "red") statusDotColor = "red";
    else if (item.aiStatus === "yellow") statusDotColor = "yellow";
    
    card.innerHTML = `
      <div class="feed-card-header">
        <div class="feed-user-details">
          <div class="feed-avatar">${item.avatarInitials}</div>
          <div>
            <span class="feed-user-name">${item.employeeName}</span>
            <span class="feed-store-tag">${item.storeName}</span>
          </div>
        </div>
        <span class="feed-time">${item.time}</span>
      </div>
      <div class="feed-image-wrapper">
        <img class="feed-image" src="${item.imageSrc}" alt="Reposición Góndola">
        <div class="ai-overlay-tag">
          <span class="ai-status-indicator ${statusDotColor}"></span>
          <span>${item.analysis}</span>
        </div>
      </div>
      <div class="feed-card-body">
        <p class="feed-comment">
          <strong>${item.employeeName}</strong> ${item.comment}
        </p>
      </div>
    `;
    
    feedEl.appendChild(card);
  });
}

function highlightStoreInFeed(storeName) {
  // Find items related to this store and scroll them into view
  const match = appState.feed.find(f => f.storeName === storeName);
  if (match) {
    const element = document.getElementById(`feed-item-${match.id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      element.style.borderColor = 'var(--accent)';
      setTimeout(() => {
        element.style.borderColor = 'var(--border-color)';
      }, 2000);
    }
  }
}

// ==========================================
// 6. AI ALERTS MANAGEMENT
// ==========================================

function renderAlerts() {
  const banner = document.getElementById("alerts-banner");
  const alertText = document.getElementById("alert-text");
  const alertTime = document.getElementById("alert-time");
  
  if (appState.alerts.length > 0) {
    // Show top/latest alert
    const currentAlert = appState.alerts[0];
    alertText.innerText = `🚨 ALERTA CRÍTICA: ${currentAlert.store} sin stock disponible. (${currentAlert.message})`;
    alertTime.innerText = currentAlert.time;
    banner.style.display = "block";
  } else {
    banner.style.display = "none";
  }
  
  // Update stats counters
  updateOverviewStats();
}

function acknowledgeAlert() {
  if (appState.alerts.length > 0) {
    // Remove the acknowledged alert
    const resolvedAlert = appState.alerts.shift();
    
    // Update store state of the resolved alert if applicable
    const targetStore = appState.stores.find(s => s.name === resolvedAlert.store);
    if (targetStore && resolvedAlert.store === "Local Chicureo" && appState.alerts.length === 0) {
      // Simulate that staff started loading stock, transitioning status
      targetStore.status = "WARNING";
      targetStore.stockRate = 84;
      targetStore.lowStockItems = 8;
    }
    
    // Show premium notification toast
    showToastNotification(`Alerta resuelta para ${resolvedAlert.store}`);
    
    // Re-render
    renderAlerts();
    renderStoresList();
    updateChartsData();
  }
}

function updateOverviewStats() {
  const totalStoresEl = document.getElementById("stat-stores");
  const productsEl = document.getElementById("stat-products");
  const lowStockEl = document.getElementById("stat-low-stock");
  const alertsEl = document.getElementById("stat-alerts");
  
  if (totalStoresEl) totalStoresEl.innerText = appState.stores.length;
  if (productsEl) productsEl.innerText = "2,845"; // Static catalog
  
  // Count stores with status WARNING or CRITICAL
  const lowStockCount = appState.stores.reduce((acc, curr) => acc + (curr.status !== "NORMAL" ? 1 : 0), 0);
  if (lowStockEl) {
    lowStockEl.innerText = lowStockCount;
  }
  
  if (alertsEl) {
    alertsEl.innerText = appState.alerts.length;
  }
}

// ==========================================
// 7. REAL-TIME FIELD UPLOAD SIMULATOR
// ==========================================

const simulationScenarios = [
  {
    storeName: "Local Peñalolén",
    employeeName: "Marcos Diaz",
    avatarInitials: "MD",
    imageSrc: "assets/shelf_empty.png",
    aiStatus: "red",
    analysis: "Quiebre Crítico Detectado: Góndola de Aceite Vegetal",
    comment: "Sección Abarrotes completamente agotada. Reposición demorada por problemas en central de distribución.",
    critical: true,
    alertMsg: "Quiebre crítico en góndola de aceites.",
    lowStockItems: 19,
    stockRate: 55
  },
  {
    storeName: "Local Vitacura",
    employeeName: "Cristian Soto",
    avatarInitials: "CS",
    imageSrc: "assets/shelf_low.png",
    aiStatus: "yellow",
    analysis: "Stock Bajo (20%): Sección Conservas & Enlatados",
    comment: "Poco stock disponible en estanterías. Bodega cuenta con 3 cajas listas para reposición manual.",
    critical: false,
    lowStockItems: 10,
    stockRate: 81
  },
  {
    storeName: "Local San Miguel",
    employeeName: "Valeria Ponce",
    avatarInitials: "VP",
    imageSrc: "assets/shelf_empty.png",
    aiStatus: "red",
    analysis: "Quiebre Crítico Detectado: Góndola de Leche Entera 1L",
    comment: "Gran demanda matutina. Sin producto disponible en góndola 1 de lácteos.",
    critical: true,
    alertMsg: "Falta stock absoluto de Leche Entera.",
    lowStockItems: 28,
    stockRate: 48
  }
];

let currentScenarioIndex = 0;

function triggerSimulation() {
  const scenario = simulationScenarios[currentScenarioIndex];
  currentScenarioIndex = (currentScenarioIndex + 1) % simulationScenarios.length;
  
  const now = new Date();
  const timeStr = now.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
  
  // 1. Check if store already exists in store list, else add/update it
  let targetStore = appState.stores.find(s => s.name === scenario.storeName);
  if (targetStore) {
    targetStore.status = scenario.critical ? "CRITICAL" : "WARNING";
    targetStore.lowStockItems = scenario.lowStockItems;
    targetStore.stockRate = scenario.stockRate;
    targetStore.lastUpdate = "Hace 1 min";
  } else {
    // Dynamically insert new stores if needed
    appState.stores.unshift({
      id: `st-sim-${Date.now()}`,
      name: scenario.storeName,
      status: scenario.critical ? "CRITICAL" : "WARNING",
      stockRate: scenario.stockRate,
      lowStockItems: scenario.lowStockItems,
      lastUpdate: "Hace instantes"
    });
  }
  
  // 2. Add item to Feed
  appState.feed.unshift({
    id: `feed-sim-${Date.now()}`,
    storeName: scenario.storeName,
    employeeName: scenario.employeeName,
    avatarInitials: scenario.avatarInitials,
    time: "Hace 1 min",
    imageSrc: scenario.imageSrc,
    aiStatus: scenario.aiStatus,
    analysis: scenario.analysis,
    comment: scenario.comment
  });
  
  // 3. Trigger alert if critical
  if (scenario.critical) {
    appState.alerts.unshift({
      id: `alt-sim-${Date.now()}`,
      store: scenario.storeName,
      message: scenario.alertMsg,
      time: timeStr
    });
  }
  
  // 4. Render updates
  renderStoresList();
  renderPhotoFeed();
  renderAlerts();
  updateChartsData();
  
  // Toast notification
  showToastNotification(`Nuevo reporte visual de ${scenario.employeeName} (${scenario.storeName})`);
}

// ==========================================
// 8. NOTIFICATION TOAST UTILITY
// ==========================================

function showToastNotification(message) {
  let toastContainer = document.getElementById("toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toast-container";
    toastContainer.style.position = "fixed";
    toastContainer.style.bottom = "24px";
    toastContainer.style.right = "24px";
    toastContainer.style.zIndex = "200";
    toastContainer.style.display = "flex";
    toastContainer.style.flexDirection = "column";
    toastContainer.style.gap = "10px";
    document.body.appendChild(toastContainer);
  }
  
  const toast = document.createElement("div");
  toast.className = "card-premium fade-in";
  toast.style.background = "rgba(30, 30, 30, 0.95)";
  toast.style.backdropFilter = "blur(10px)";
  toast.style.borderColor = "var(--accent)";
  toast.style.padding = "14px 20px";
  toast.style.borderRadius = "10px";
  toast.style.fontSize = "13px";
  toast.style.boxShadow = "0 10px 25px rgba(0,0,0,0.5)";
  toast.style.display = "flex";
  toast.style.alignItems = "center";
  toast.style.gap = "10px";
  toast.style.minWidth = "280px";
  
  toast.innerHTML = `
    <svg style="width: 18px; height: 18px; color: var(--accent); flex-shrink: 0;" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
      <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <span>${message}</span>
  `;
  
  toastContainer.appendChild(toast);
  
  // Automatic fadeout
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.5s ease";
    setTimeout(() => {
      toast.remove();
    }, 500);
  }, 4000);
}

function downloadReport(reportName) {
  showToastNotification(`Generando y descargando ${reportName}...`);
}

// ==========================================
// 9. APP ENTRY INITIALIZATION
// ==========================================

function renderAll() {
  renderStoresList();
  renderPhotoFeed();
  renderAlerts();
}

// Init execution
if (localStorage.getItem("stockvision_logged_in") === "true") {
  renderAll();
}
