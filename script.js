// ================================================
// 🔑 YOUR API KEY HERE
// ================================================
const API_KEY = "d9d23d03bf90f29db344b1dee9ee69c4"; // ← Replace this!

// ================================================
// ALL INDIA CITIES — Every State Covered (50+ cities)
// ================================================
const CITIES = [
  // Maharashtra
  { name:"Mumbai",       state:"Maharashtra",        lat:19.0760, lon:72.8777 },
  { name:"Pune",         state:"Maharashtra",        lat:18.5204, lon:73.8567 },
  { name:"Nagpur",       state:"Maharashtra",        lat:21.1458, lon:79.0882 },
  { name:"Nashik",       state:"Maharashtra",        lat:19.9975, lon:73.7898 },
  { name:"Aurangabad",   state:"Maharashtra",        lat:19.8762, lon:75.3433 },
  { name:"Solapur",      state:"Maharashtra",        lat:17.6599, lon:75.9064 },
  // Delhi & NCR
  { name:"Delhi",        state:"Delhi",              lat:28.6139, lon:77.2090 },
  { name:"Gurugram",     state:"Delhi",              lat:28.4595, lon:77.0266 },
  { name:"Noida",        state:"Delhi",              lat:28.5355, lon:77.3910 },
  // Uttar Pradesh
  { name:"Lucknow",      state:"Uttar Pradesh",      lat:26.8467, lon:80.9462 },
  { name:"Kanpur",       state:"Uttar Pradesh",      lat:26.4499, lon:80.3319 },
  { name:"Agra",         state:"Uttar Pradesh",      lat:27.1767, lon:78.0081 },
  { name:"Varanasi",     state:"Uttar Pradesh",      lat:25.3176, lon:82.9739 },
  { name:"Meerut",       state:"Uttar Pradesh",      lat:28.9845, lon:77.7064 },
  { name:"Allahabad",    state:"Uttar Pradesh",      lat:25.4358, lon:81.8463 },
  // Rajasthan
  { name:"Jaipur",       state:"Rajasthan",          lat:26.9124, lon:75.7873 },
  { name:"Jodhpur",      state:"Rajasthan",          lat:26.2389, lon:73.0243 },
  { name:"Udaipur",      state:"Rajasthan",          lat:24.5854, lon:73.7125 },
  { name:"Kota",         state:"Rajasthan",          lat:25.2138, lon:75.8648 },
  // Punjab & Haryana
  { name:"Chandigarh",   state:"Punjab",             lat:30.7333, lon:76.7794 },
  { name:"Amritsar",     state:"Punjab",             lat:31.6340, lon:74.8723 },
  { name:"Ludhiana",     state:"Punjab",             lat:30.9010, lon:75.8573 },
  { name:"Faridabad",    state:"Punjab",             lat:28.4089, lon:77.3178 },
  // Karnataka
  { name:"Bangalore",    state:"Karnataka",          lat:12.9716, lon:77.5946 },
  { name:"Mysore",       state:"Karnataka",          lat:12.2958, lon:76.6394 },
  { name:"Hubli",        state:"Karnataka",          lat:15.3647, lon:75.1240 },
  { name:"Mangalore",    state:"Karnataka",          lat:12.9141, lon:74.8560 },
  // Tamil Nadu
  { name:"Chennai",      state:"Tamil Nadu",         lat:13.0827, lon:80.2707 },
  { name:"Coimbatore",   state:"Tamil Nadu",         lat:11.0168, lon:76.9558 },
  { name:"Madurai",      state:"Tamil Nadu",         lat:9.9252,  lon:78.1198 },
  { name:"Salem",        state:"Tamil Nadu",         lat:11.6643, lon:78.1460 },
  // Telangana
  { name:"Hyderabad",    state:"Telangana",          lat:17.3850, lon:78.4867 },
  { name:"Warangal",     state:"Telangana",          lat:17.9689, lon:79.5941 },
  { name:"Nizamabad",    state:"Telangana",          lat:18.6725, lon:78.0941 },
  // Kerala
  { name:"Kochi",        state:"Kerala",             lat:9.9312,  lon:76.2673 },
  { name:"Thiruvananthapuram", state:"Kerala",       lat:8.5241,  lon:76.9366 },
  { name:"Kozhikode",    state:"Kerala",             lat:11.2588, lon:75.7804 },
  // Andhra Pradesh
  { name:"Visakhapatnam",state:"Andhra Pradesh",     lat:17.6868, lon:83.2185 },
  { name:"Vijayawada",   state:"Andhra Pradesh",     lat:16.5062, lon:80.6480 },
  // West Bengal
  { name:"Kolkata",      state:"West Bengal",        lat:22.5726, lon:88.3639 },
  { name:"Howrah",       state:"West Bengal",        lat:22.5958, lon:88.2636 },
  { name:"Durgapur",     state:"West Bengal",        lat:23.4800, lon:87.3200 },
  // Gujarat
  { name:"Ahmedabad",    state:"Gujarat",            lat:23.0225, lon:72.5714 },
  { name:"Surat",        state:"Gujarat",            lat:21.1702, lon:72.8311 },
  { name:"Vadodara",     state:"Gujarat",            lat:22.3072, lon:73.1812 },
  { name:"Rajkot",       state:"Gujarat",            lat:22.3039, lon:70.8022 },
  // Madhya Pradesh
  { name:"Indore",       state:"Madhya Pradesh",     lat:22.7196, lon:75.8577 },
  { name:"Bhopal",       state:"Madhya Pradesh",     lat:23.2599, lon:77.4126 },
  { name:"Jabalpur",     state:"Madhya Pradesh",     lat:23.1815, lon:79.9864 },
  // Bihar
  { name:"Patna",        state:"Bihar",              lat:25.5941, lon:85.1376 },
  { name:"Gaya",         state:"Bihar",              lat:24.7955, lon:85.0002 },
  // Odisha
  { name:"Bhubaneswar",  state:"Odisha",             lat:20.2961, lon:85.8245 },
  { name:"Cuttack",      state:"Odisha",             lat:20.4625, lon:85.8828 },
  // Jharkhand
  { name:"Ranchi",       state:"Jharkhand",          lat:23.3441, lon:85.3096 },
  { name:"Jamshedpur",   state:"Jharkhand",          lat:22.8046, lon:86.2029 },
  // Assam
  { name:"Guwahati",     state:"Assam",              lat:26.1445, lon:91.7362 },
  { name:"Dibrugarh",    state:"Assam",              lat:27.4728, lon:94.9120 },
  // Himachal & Uttarakhand
  { name:"Shimla",       state:"Himachal Pradesh",   lat:31.1048, lon:77.1734 },
  { name:"Dehradun",     state:"Uttarakhand",        lat:30.3165, lon:78.0322 },
  { name:"Haridwar",     state:"Uttarakhand",        lat:29.9457, lon:78.1642 },
  // Chhattisgarh
  { name:"Raipur",       state:"Chhattisgarh",       lat:21.2514, lon:81.6296 },
  // Goa
  { name:"Panaji",       state:"Goa",                lat:15.4909, lon:73.8278 },
  // Kashmir
  { name:"Srinagar",     state:"Jammu & Kashmir",    lat:34.0837, lon:74.7973 },
  { name:"Jammu",        state:"Jammu & Kashmir",    lat:32.7266, lon:74.8570 },
];

// ================================================
// AQI HELPER
// ================================================
const AQI_INFO = {
  1: { label:"Good",      color:"#4ade80", bg:"rgba(74,222,128,0.12)",  tip:"Air is clean and safe for all activities." },
  2: { label:"Fair",      color:"#facc15", bg:"rgba(250,204,21,0.12)",  tip:"Acceptable. Sensitive people take care." },
  3: { label:"Moderate",  color:"#fb923c", bg:"rgba(251,146,60,0.12)",  tip:"Limit prolonged outdoor activities." },
  4: { label:"Poor",      color:"#f87171", bg:"rgba(248,113,113,0.12)", tip:"Avoid outdoor exercise. Wear a mask!" },
  5: { label:"Very Poor", color:"#c084fc", bg:"rgba(192,132,252,0.12)", tip:"DANGER! Stay indoors. Health emergency." },
};

function getInfo(aqi) { return AQI_INFO[aqi] || { label:"--", color:"#64748b", bg:"transparent", tip:"No data" }; }

// ================================================
// FETCH HELPERS
// ================================================
async function fetchAQI(lat, lon) {
  const r = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`);
  const d = await r.json();
  return d.list[0];
}
async function fetchCoords(city) {
  const r = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city},India&limit=1&appid=${API_KEY}`);
  const d = await r.json();
  return d && d.length ? d[0] : null;
}

// ================================================
// MAP INIT
// ================================================
let map;
function initMap() {
  map = L.map('map').setView([22.5, 82.0], 5);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '© CartoDB'
  }).addTo(map);
}

function addMarker(lat, lon, name, aqi) {
  const info = getInfo(aqi);
  const marker = L.circleMarker([lat, lon], {
    radius: 9, color: info.color, fillColor: info.color,
    fillOpacity: 0.7, weight: 2
  }).addTo(map);
  marker.bindPopup(`
    <div style="font-family:'Space Grotesk',sans-serif;padding:4px">
      <strong style="font-size:1rem">${name}</strong><br/>
      <span style="font-size:1.5rem;font-weight:800;color:${info.color}">AQI ${aqi}</span><br/>
      <span style="color:#94a3b8;font-size:0.82rem">${info.label}</span>
    </div>
  `);
  marker.on('click', () => {
    const city = CITIES.find(c => c.name === name);
    if (city) showDetail(city);
  });
}

// ================================================
// SHOW ALERT BANNER
// ================================================
function showAlertBanner(cityName, aqi, info) {
  if (aqi >= 4) {
    const banner = document.getElementById('alertBanner');
    document.getElementById('alertText').innerHTML =
      `⚠️ <strong>HEALTH ALERT:</strong> Air quality in <strong>${cityName}</strong> is <strong>${info.label}</strong> (AQI ${aqi}). ${info.tip} Stay indoors and wear mask!`;
    banner.style.display = 'flex';
  }
}

// ================================================
// SHOW CITY DETAIL
// ================================================
async function showDetail(city) {
  const data = await fetchAQI(city.lat, city.lon);
  const aqi = data.main.aqi;
  const comp = data.components;
  const info = getInfo(aqi);

  document.getElementById('panelCity').textContent = `📍 ${city.name}`;
  document.getElementById('panelState').textContent = `${city.state}, India`;
  document.getElementById('detailPanel').style.display = 'block';

  // AQI Meter
  document.getElementById('meterNum').textContent = aqi;
  const arc = document.getElementById('meterArc');
  const pct = (aqi - 1) / 4;
  arc.style.stroke = info.color;
  arc.style.strokeDashoffset = 283 - (283 * pct);

  const badge = document.getElementById('aqiBadge');
  badge.textContent = info.label;
  badge.style.background = info.bg;
  badge.style.color = info.color;

  document.getElementById('aqiTip').textContent = info.tip;

  // Pollutants
  const pollData = [
    { n:"PM2.5", v:comp.pm2_5,  max:75  },
    { n:"PM10",  v:comp.pm10,   max:150 },
    { n:"NO₂",   v:comp.no2,    max:100 },
    { n:"O₃",    v:comp.o3,     max:180 },
    { n:"CO",    v:comp.co,     max:1000},
    { n:"SO₂",   v:comp.so2,    max:100 },
  ];
  document.getElementById('pollItems').innerHTML = pollData.map(p => {
    const pct = Math.min((p.v / p.max) * 100, 100).toFixed(0);
    return `<div class="poll-row">
      <div class="poll-top">
        <span class="poll-name">${p.n}</span>
        <span class="poll-val">${p.v.toFixed(1)} µg/m³</span>
      </div>
      <div class="poll-track"><div class="poll-fill" style="width:${pct}%"></div></div>
    </div>`;
  }).join('');

  // Personas
  const personas = [
    { icon:"🏃", name:"Runners",        msgs:["✅ Safe to run outside!","🟡 Short runs only.","🟠 Avoid running today.","🔴 Do NOT run outside!","☠️ Stay indoors!"] },
    { icon:"😮‍💨", name:"Asthma Patients", msgs:["✅ Air is safe.","🟡 Carry your inhaler.","🟠 Stay cautious!","🔴 Avoid going outside!","☠️ Emergency risk!"] },
    { icon:"👴", name:"Elderly People",  msgs:["✅ Good for a walk.","🟡 Short walks only.","🟠 Rest at home.","🔴 Do not go out!","☠️ Stay inside!"] },
    { icon:"👶", name:"Children",        msgs:["✅ Safe to play outside!","🟡 Limit outdoor time.","🟠 Indoor play only.","🔴 Keep them inside!","☠️ Do not allow outside!"] },
    { icon:"🤰", name:"Pregnant Women",  msgs:["✅ Air is safe.","🟡 Avoid heavy traffic.","🟠 Limit outdoor time.","🔴 Stay indoors!","☠️ Do not go outside!"] },
  ];
  document.getElementById('personaItems').innerHTML = personas.map(p => `
    <div class="persona-row">
      <span class="p-icon">${p.icon}</span>
      <div><div class="p-name">${p.name}</div><div class="p-msg">${p.msgs[aqi-1]}</div></div>
    </div>
  `).join('');

  // Map view
  map.setView([city.lat, city.lon], 10);

  // Alert banner for bad AQI
  showAlertBanner(city.name, aqi, info);

  // Scroll
  document.getElementById('detailPanel').scrollIntoView({ behavior:'smooth' });
}

// ================================================
// SEARCH
// ================================================
async function doSearch() {
  const val = document.getElementById('searchInput').value.trim();
  if (!val) { alert("Please enter a city name!"); return; }

  // Check in our list first
  const found = CITIES.find(c => c.name.toLowerCase() === val.toLowerCase());
  if (found) { showDetail(found); return; }

  // Otherwise geocode
  const coords = await fetchCoords(val);
  if (!coords) { alert("City not found! Try another name."); return; }
  showDetail({ name: coords.name, state: coords.state || "India", lat: coords.lat, lon: coords.lon });
}

async function quickLoad(name) {
  document.getElementById('searchInput').value = name;
  const city = CITIES.find(c => c.name === name);
  if (city) showDetail(city);
}

// ================================================
// FILTER BY STATE
// ================================================
let currentFilter = 'All';
function filterState(state, btn) {
  currentFilter = state;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.city-card').forEach(card => {
    if (state === 'All' || card.dataset.state === state) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

// ================================================
// LOAD ALL CITIES
// ================================================
async function loadAllCities() {
  const grid = document.getElementById('citiesGrid');
  const statusEl = document.getElementById('loadStatus');
  grid.innerHTML = '';

  // Build placeholder cards
  CITIES.forEach((city, i) => {
    const card = document.createElement('div');
    card.className = 'city-card';
    card.dataset.state = city.state;
    card.id = `cc-${i}`;
    card.innerHTML = `<div class="cc-name">${city.name}</div><div class="cc-state">${city.state}</div><div class="cc-loading">⏳</div>`;
    card.onclick = () => showDetail(city);
    grid.appendChild(card);
  });

  let loaded = 0;
  for (let i = 0; i < CITIES.length; i++) {
    const city = CITIES[i];
    try {
      const data = await fetchAQI(city.lat, city.lon);
      const aqi = data.main.aqi;
      const card = document.getElementById(`cc-${i}`);
      card.innerHTML = `
        <div class="cc-name">${city.name}</div>
        <div class="cc-state">${city.state}</div>
        <div class="cc-aqi c${aqi}">${aqi}</div>
        <div class="cc-badge bg${aqi}">${getInfo(aqi).label}</div>
      `;
      addMarker(city.lat, city.lon, city.name, aqi);
      loaded++;
      statusEl.textContent = `Loaded ${loaded} / ${CITIES.length} cities...`;
      document.getElementById('cityCountPill').textContent = `${loaded} Cities`;
    } catch {
      const card = document.getElementById(`cc-${i}`);
      if (card) card.innerHTML = `<div class="cc-name">${city.name}</div><div class="cc-state">${city.state}</div><div class="cc-loading" style="color:#f87171">⚠️</div>`;
    }
    await new Promise(r => setTimeout(r, 250));
  }
  statusEl.textContent = `✅ All ${loaded} cities loaded successfully!`;
}

// ================================================
// CLOCK
// ================================================
function updateClock() {
  const now = new Date();
  document.getElementById('timePill').textContent =
    now.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
}

// ================================================
// INIT
// ================================================
initMap();
updateClock();
setInterval(updateClock, 1000);
loadAllCities();