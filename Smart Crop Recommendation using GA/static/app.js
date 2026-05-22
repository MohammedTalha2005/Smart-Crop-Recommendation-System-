// ============================================================================
// AGRI-AI APPLICATION CONSTANTS (CROP STATISTICS & STYLES)
// ============================================================================
const CROP_STATS = {"rice":{"N":{"min":60,"max":99,"mean":79.9,"std":11.92},"P":{"min":35,"max":60,"mean":47.6,"std":7.9},"K":{"min":35,"max":45,"mean":39.9,"std":2.95},"temperature":{"min":20.0,"max":26.9,"mean":23.69,"std":2.03},"humidity":{"min":80.1,"max":85.0,"mean":82.27,"std":1.42},"ph":{"min":5.01,"max":7.87,"mean":6.425,"std":0.769},"rainfall":{"min":182.6,"max":298.6,"mean":236.18,"std":34.29}},"maize":{"N":{"min":60,"max":100,"mean":77.8,"std":11.95},"P":{"min":35,"max":60,"mean":48.4,"std":8.01},"K":{"min":15,"max":25,"mean":19.8,"std":2.94},"temperature":{"min":18.0,"max":26.5,"mean":22.39,"std":2.68},"humidity":{"min":55.3,"max":74.8,"mean":65.09,"std":5.45},"ph":{"min":5.51,"max":7.0,"mean":6.245,"std":0.413},"rainfall":{"min":60.7,"max":109.8,"mean":84.77,"std":15.55}},"chickpea":{"N":{"min":20,"max":60,"mean":40.1,"std":12.15},"P":{"min":55,"max":80,"mean":67.8,"std":7.5},"K":{"min":75,"max":85,"mean":79.9,"std":3.26},"temperature":{"min":17.0,"max":21.0,"mean":18.87,"std":1.17},"humidity":{"min":14.3,"max":20.0,"mean":16.86,"std":1.71},"ph":{"min":5.99,"max":8.87,"mean":7.337,"std":0.801},"rainfall":{"min":65.1,"max":94.8,"mean":80.06,"std":7.94}},"kidneybeans":{"N":{"min":0,"max":40,"mean":20.8,"std":10.83},"P":{"min":55,"max":80,"mean":67.5,"std":7.57},"K":{"min":15,"max":25,"mean":20.0,"std":3.1},"temperature":{"min":15.3,"max":24.9,"mean":20.12,"std":2.6},"humidity":{"min":18.1,"max":25.0,"mean":21.61,"std":2.17},"ph":{"min":5.5,"max":6.0,"mean":5.749,"std":0.145},"rainfall":{"min":60.3,"max":149.7,"mean":105.92,"std":26.11}},"pigeonpeas":{"N":{"min":0,"max":40,"mean":20.7,"std":11.85},"P":{"min":55,"max":80,"mean":67.7,"std":7.29},"K":{"min":15,"max":25,"mean":20.3,"std":2.82},"temperature":{"min":18.3,"max":37.0,"mean":27.74,"std":5.72},"humidity":{"min":30.4,"max":69.7,"mean":48.06,"std":10.96},"ph":{"min":4.55,"max":7.45,"mean":5.794,"std":0.83},"rainfall":{"min":90.1,"max":198.8,"mean":149.46,"std":32.99}},"mothbeans":{"N":{"min":0,"max":40,"mean":21.4,"std":11.34},"P":{"min":35,"max":60,"mean":48.0,"std":7.55},"K":{"min":15,"max":25,"mean":20.2,"std":3.05},"temperature":{"min":24.0,"max":32.0,"mean":28.19,"std":2.21},"humidity":{"min":40.0,"max":65.0,"mean":53.16,"std":6.99},"ph":{"min":3.5,"max":9.94,"mean":6.831,"std":1.862},"rainfall":{"min":30.9,"max":74.4,"mean":51.2,"std":13.75}},"mungbean":{"N":{"min":0,"max":40,"mean":21.0,"std":11.51},"P":{"min":35,"max":60,"mean":47.3,"std":7.87},"K":{"min":15,"max":25,"mean":19.9,"std":3.15},"temperature":{"min":27.0,"max":29.9,"mean":28.53,"std":0.84},"humidity":{"min":80.0,"max":90.0,"mean":85.5,"std":2.85},"ph":{"min":6.22,"max":7.2,"mean":6.724,"std":0.287},"rainfall":{"min":36.1,"max":59.9,"mean":48.4,"std":7.12}},"blackgram":{"N":{"min":20,"max":60,"mean":40.0,"std":12.66},"P":{"min":55,"max":80,"mean":67.5,"std":7.15},"K":{"min":15,"max":25,"mean":19.2,"std":3.19},"temperature":{"min":25.1,"max":34.9,"mean":29.97,"std":2.69},"humidity":{"min":60.1,"max":70.0,"mean":65.12,"std":2.8},"ph":{"min":6.5,"max":7.78,"mean":7.134,"std":0.373},"rainfall":{"min":60.4,"max":74.9,"mean":67.88,"std":4.18}},"lentil":{"N":{"min":0,"max":40,"mean":18.8,"std":12.2},"P":{"min":55,"max":80,"mean":68.4,"std":7.34},"K":{"min":15,"max":25,"mean":19.4,"std":2.97},"temperature":{"min":18.1,"max":29.9,"mean":24.51,"std":3.32},"humidity":{"min":60.1,"max":69.9,"mean":64.8,"std":2.94},"ph":{"min":5.92,"max":7.84,"mean":6.928,"std":0.549},"rainfall":{"min":35.0,"max":54.9,"mean":45.68,"std":5.63}},"pomegranate":{"N":{"min":0,"max":40,"mean":18.9,"std":12.62},"P":{"min":5,"max":30,"mean":18.8,"std":7.39},"K":{"min":35,"max":45,"mean":40.2,"std":3.03},"temperature":{"min":18.1,"max":25.0,"mean":21.84,"std":2.21},"humidity":{"min":85.1,"max":95.0,"mean":90.13,"std":2.83},"ph":{"min":5.56,"max":7.2,"mean":6.429,"std":0.492},"rainfall":{"min":102.5,"max":112.5,"mean":107.53,"std":2.9}},"banana":{"N":{"min":80,"max":120,"mean":100.2,"std":11.11},"P":{"min":70,"max":95,"mean":82.0,"std":7.69},"K":{"min":45,"max":55,"mean":50.0,"std":3.38},"temperature":{"min":25.0,"max":29.9,"mean":27.38,"std":1.43},"humidity":{"min":75.0,"max":85.0,"mean":80.36,"std":2.81},"ph":{"min":5.51,"max":6.49,"mean":5.984,"std":0.271},"rainfall":{"min":90.1,"max":119.8,"mean":104.63,"std":9.4}},"mango":{"N":{"min":0,"max":40,"mean":20.1,"std":12.33},"P":{"min":15,"max":40,"mean":27.2,"std":7.66},"K":{"min":25,"max":35,"mean":29.9,"std":3.1},"temperature":{"min":27.0,"max":36.0,"mean":31.21,"std":2.65},"humidity":{"min":45.0,"max":55.0,"mean":50.16,"std":2.76},"ph":{"min":4.51,"max":6.97,"mean":5.766,"std":0.704},"rainfall":{"min":89.3,"max":100.8,"mean":94.7,"std":3.34}},"grapes":{"N":{"min":0,"max":40,"mean":23.2,"std":12.47},"P":{"min":120,"max":145,"mean":132.5,"std":7.62},"K":{"min":195,"max":205,"mean":200.1,"std":3.27},"temperature":{"min":8.8,"max":41.9,"mean":23.85,"std":9.74},"humidity":{"min":80.0,"max":84.0,"mean":81.88,"std":1.18},"ph":{"min":5.51,"max":6.5,"mean":6.026,"std":0.298},"rainfall":{"min":65.0,"max":74.9,"mean":69.61,"std":2.95}},"watermelon":{"N":{"min":80,"max":120,"mean":99.4,"std":12.57},"P":{"min":5,"max":30,"mean":17.0,"std":7.54},"K":{"min":45,"max":55,"mean":50.2,"std":3.26},"temperature":{"min":24.0,"max":27.0,"mean":25.59,"std":0.85},"humidity":{"min":80.0,"max":90.0,"mean":85.16,"std":2.96},"ph":{"min":6.0,"max":6.96,"mean":6.496,"std":0.281},"rainfall":{"min":40.1,"max":59.8,"mean":50.79,"std":5.87}},"muskmelon":{"N":{"min":80,"max":120,"mean":100.3,"std":12.18},"P":{"min":5,"max":30,"mean":17.7,"std":7.19},"K":{"min":45,"max":55,"mean":50.1,"std":3.22},"temperature":{"min":27.0,"max":29.9,"mean":28.66,"std":0.86},"humidity":{"min":90.0,"max":95.0,"mean":92.34,"std":1.51},"ph":{"min":6.0,"max":6.78,"mean":6.359,"std":0.232},"rainfall":{"min":20.2,"max":29.9,"mean":24.69,"std":2.77}},"apple":{"N":{"min":0,"max":40,"mean":20.8,"std":11.86},"P":{"min":120,"max":145,"mean":134.2,"std":8.14},"K":{"min":195,"max":205,"mean":199.9,"std":3.32},"temperature":{"min":21.0,"max":24.0,"mean":22.63,"std":0.83},"humidity":{"min":90.0,"max":94.9,"mean":92.33,"std":1.46},"ph":{"min":5.51,"max":6.5,"mean":5.93,"std":0.269},"rainfall":{"min":100.1,"max":125.0,"mean":112.65,"std":7.1}},"orange":{"N":{"min":0,"max":40,"mean":19.6,"std":11.94},"P":{"min":5,"max":30,"mean":16.6,"std":7.69},"K":{"min":5,"max":15,"mean":10.0,"std":3.06},"temperature":{"min":10.0,"max":34.9,"mean":22.77,"std":7.34},"humidity":{"min":90.0,"max":95.0,"mean":92.17,"std":1.43},"ph":{"min":6.01,"max":8.0,"mean":7.017,"std":0.576},"rainfall":{"min":100.2,"max":119.7,"mean":110.47,"std":5.72}},"papaya":{"N":{"min":31,"max":70,"mean":49.9,"std":12.22},"P":{"min":46,"max":70,"mean":59.0,"std":7.06},"K":{"min":45,"max":55,"mean":50.0,"std":3.1},"temperature":{"min":23.0,"max":43.7,"mean":33.72,"std":6.26},"humidity":{"min":90.0,"max":94.9,"mean":92.4,"std":1.42},"ph":{"min":6.5,"max":6.99,"mean":6.741,"std":0.147},"rainfall":{"min":40.4,"max":248.9,"mean":142.63,"std":64.4}},"coconut":{"N":{"min":0,"max":40,"mean":22.0,"std":11.76},"P":{"min":5,"max":30,"mean":16.9,"std":8.36},"K":{"min":25,"max":35,"mean":30.6,"std":3.0},"temperature":{"min":25.0,"max":29.9,"mean":27.41,"std":1.39},"humidity":{"min":90.0,"max":100.0,"mean":94.84,"std":2.69},"ph":{"min":5.5,"max":6.47,"mean":5.977,"std":0.288},"rainfall":{"min":131.1,"max":225.6,"mean":175.69,"std":29.47}},"cotton":{"N":{"min":100,"max":140,"mean":117.8,"std":11.63},"P":{"min":35,"max":60,"mean":46.2,"std":7.35},"K":{"min":15,"max":25,"mean":19.6,"std":3.17},"temperature":{"min":22.0,"max":26.0,"mean":23.99,"std":1.14},"humidity":{"min":75.0,"max":84.9,"mean":79.84,"std":3.05},"ph":{"min":5.8,"max":7.99,"mean":6.913,"std":0.627},"rainfall":{"min":60.7,"max":99.9,"mean":80.4,"std":11.23}},"jute":{"N":{"min":60,"max":100,"mean":78.4,"std":10.97},"P":{"min":35,"max":60,"mean":46.9,"std":7.2},"K":{"min":35,"max":45,"mean":40.0,"std":3.31},"temperature":{"min":23.1,"max":27.0,"mean":24.96,"std":1.19},"humidity":{"min":70.9,"max":89.9,"mean":79.64,"std":5.51},"ph":{"min":6.0,"max":7.49,"mean":6.733,"std":0.446},"rainfall":{"min":150.2,"max":199.8,"mean":174.79,"std":15.08}},"coffee":{"N":{"min":80,"max":120,"mean":101.2,"std":12.35},"P":{"min":15,"max":40,"mean":28.7,"std":7.28},"K":{"min":25,"max":35,"mean":29.9,"std":3.25},"temperature":{"min":23.1,"max":27.9,"mean":25.54,"std":1.5},"humidity":{"min":50.0,"max":69.9,"mean":58.87,"std":5.84},"ph":{"min":6.02,"max":7.49,"mean":6.79,"std":0.417},"rainfall":{"min":115.2,"max":199.5,"mean":158.07,"std":25.7}}};

const FEATURES = ['N','P','K','temperature','humidity','ph','rainfall'];
const CROPS = Object.keys(CROP_STATS);

const CROP_EMOJI = {
  rice:'🌾', maize:'🌽', chickpea:'🫘', kidneybeans:'🫘', pigeonpeas:'🌿', 
  mothbeans:'🌱', mungbean:'🌱', blackgram:'🌿', lentil:'🫘', pomegranate:'🍎', 
  banana:'🍌', mango:'🥭', grapes:'🍇', watermelon:'🍉', muskmelon:'🍈', 
  apple:'🍏', orange:'🍊', papaya:'🍈', coconut:'🥥', cotton:'🌸', 
  jute:'🌿', coffee:'☕'
};

const COLORS = ['#1D9E75','#378ADD','#BA7517','#D85A30','#7F77DD','#D4537E'];

// PRESET SOIL & CLIMATE TEMPLATES DATA
const PRESETS = {
  "monsoon-rice": { N: 90, P: 42, K: 43, temperature: 23.5, humidity: 82, ph: 6.4, rainfall: 236 },
  "arid-mothbean": { N: 21, P: 48, K: 20, temperature: 28.0, humidity: 53, ph: 6.8, rainfall: 51 },
  "banana-orchard": { N: 100, P: 82, K: 50, temperature: 27.5, humidity: 80, ph: 6.0, rainfall: 105 },
  "grapes-vineyard": { N: 23, P: 133, K: 200, temperature: 24.0, humidity: 82, ph: 6.0, rainfall: 70 },
  "coffee-hills": { N: 101, P: 29, K: 30, temperature: 25.5, humidity: 59, ph: 6.8, rainfall: 158 }
};

// State Variables
let currentTab = 'dashboard';
let gaResultsData = null;

// ============================================================================
// RANGE SLIDERS DYNAMIC INITIALIZATION
// ============================================================================
const sliders = {};
const displayValues = {};

FEATURES.forEach(f => {
  const slider = document.getElementById('s-' + f);
  const valDisplay = document.getElementById('v-' + f);
  sliders[f] = slider;
  displayValues[f] = valDisplay;

  // Track initial highlight fill percentage
  updateSliderFill(slider);

  slider.addEventListener('input', () => {
    // Format displays
    valDisplay.textContent = parseFloat(slider.value).toFixed(f === 'temperature' || f === 'ph' ? 1 : 0);
    updateSliderFill(slider);
  });
});

function updateSliderFill(slider) {
  const min = parseFloat(slider.min);
  const max = parseFloat(slider.max);
  const val = parseFloat(slider.value);
  const pct = ((val - min) / (max - min)) * 100;
  
  // Highlight track element next to target range
  const fill = slider.parentElement.querySelector('.slider-fill');
  if (fill) {
    fill.style.width = pct + '%';
  }
}

// Preset Action Buttons Listener
document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from others
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const presetName = btn.dataset.preset;
    const preset = PRESETS[presetName];
    if (preset) {
      // Load values into sliders with a neat visual update
      FEATURES.forEach(f => {
        const slider = sliders[f];
        slider.value = preset[f];
        displayValues[f].textContent = preset[f].toFixed(f === 'temperature' || f === 'ph' ? 1 : 0);
        updateSliderFill(slider);
      });
      // Automatically trigger calculations
      triggerRecommendation();
    }
  });
});

// ============================================================================
// LOCAL GAUSSIAN NAIVE BAYES ENGINE (CLIENT-SIDE)
// ============================================================================


// ============================================================================
// MAIN RECOMMENDATION TRIGGER (DOCKER / API WRAPPER)
// ============================================================================
const predictBtn = document.getElementById('predict-btn');

predictBtn.addEventListener('click', triggerRecommendation);

function triggerRecommendation() {
  const inputs = {};
  FEATURES.forEach(f => {
    inputs[f] = parseFloat(sliders[f].value);
  });

  // 1. Show loading state on button
  predictBtn.disabled = true;
  const btnTextSpan = predictBtn.querySelector('.btn-content span');
  const originalBtnText = btnTextSpan.textContent;
  btnTextSpan.textContent = "Evolving GA Population...";
  predictBtn.querySelector('i').className = "ti ti-loader rotate-animation";

  // 2. Query Flask API to execute PyTorch GA
  fetch('/api/recommend', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(inputs)
  })
  .then(res => {
    if (!res.ok) throw new Error("Flask Server Response Failure");
    return res.json();
  })
  .then(data => {
    if (!data.success) throw new Error(data.error);

    gaResultsData = data;
    
    // Load requested tab view
    renderCurrentTab();
  })
  .catch(err => {
    console.error(err);
    alert("Agri-AI Connection Failure: " + err.message);
  })
  .finally(() => {
    // Restore Predict button styling
    predictBtn.disabled = false;
    btnTextSpan.textContent = originalBtnText;
    predictBtn.querySelector('i').className = "ti ti-brain";
  });
}

// ============================================================================
// RESULT RENDER ROUTER
// ============================================================================

function renderCurrentTab() {
  if (!gaResultsData) return;

  const resultArea = document.getElementById('result-area');
  resultArea.innerHTML = ''; // Wipe panel

  // 1. Clone dashboard template
  const temp = document.getElementById('dashboard-template').content.cloneNode(true);
  resultArea.appendChild(temp);

    // 2. Populate main GA result data
    const bestCrop = gaResultsData.best_crop;
    const confidence = gaResultsData.confidence;
    const confidencePct = Math.round(confidence * 100);

    document.getElementById('best-crop-emoji').textContent = CROP_EMOJI[bestCrop] || '🌿';
    document.getElementById('best-crop-name').textContent = bestCrop;
    document.getElementById('best-crop-percent').textContent = confidencePct;
    document.getElementById('best-crop-progress-bar').style.width = confidencePct + '%';

    // Set confidence badge levels
    const badge = document.getElementById('best-crop-confidence-badge');
    badge.className = 'badge';
    if (confidencePct > 70) {
      badge.classList.add('badge-green');
      badge.textContent = 'High Compatibility';
    } else if (confidencePct > 40) {
      badge.classList.add('badge-amber');
      badge.textContent = 'Moderate Compatibility';
    } else {
      badge.classList.add('badge-red');
      badge.textContent = 'Low Compatibility';
    }

    // 4. Render alternative crop list
    const rankingsArea = document.getElementById('rankings-area');
    rankingsArea.innerHTML = '';
    gaResultsData.top_recommendations.forEach((item, index) => {
      const itemScorePct = Math.round(item.score * 100);
      const col = COLORS[index] || '#999';
      
      const row = document.createElement('div');
      row.className = 'rank-item';
      row.innerHTML = `
        <span class="rank-idx">${index + 1}</span>
        <span class="rank-icon">${CROP_EMOJI[item.crop] || '🌿'}</span>
        <span class="rank-name">${item.crop}</span>
        <div class="rank-bar-wrap">
          <div class="rank-bar" style="width: ${itemScorePct}%; background-color: ${col}"></div>
        </div>
        <span class="rank-val">${itemScorePct}%</span>
      `;
      rankingsArea.appendChild(row);
    });

    // 5. Render Fit Diagnostics Comparison
    renderSoilDiagnostics(bestCrop);

}



// ============================================================================
// PARAMETER COMPATIBILITY DIAGNOSTICS & ADVISORY WRAPPER
// ============================================================================
function renderSoilDiagnostics(crop) {
  const diagArea = document.getElementById('diagnostics-area');
  diagArea.innerHTML = '';
  document.getElementById('diagnostics-crop-name').textContent = crop.charAt(0).toUpperCase() + crop.slice(1);

  const cropStats = CROP_STATS[crop];
  if (!cropStats) return;

  const labels = {
    N: 'Nitrogen (N)', P: 'Phosphorus (P)', K: 'Potassium (K)',
    temperature: 'Temperature', humidity: 'Humidity',
    ph: 'pH level', rainfall: 'Rainfall'
  };

  const units = {
    N: 'kg/ha', P: 'kg/ha', K: 'kg/ha',
    temperature: '°C', humidity: '%',
    ph: '', rainfall: 'mm'
  };

  FEATURES.forEach(f => {
    const stats = cropStats[f];
    const userVal = parseFloat(sliders[f].value);

    // Calculate percentage coordinates mapping
    // We map relative to the absolute boundaries of the slider range
    const sliderMin = parseFloat(sliders[f].min);
    const sliderMax = parseFloat(sliders[f].max);
    const sliderRange = sliderMax - sliderMin;

    const optMinPct = ((stats.min - sliderMin) / sliderRange) * 100;
    const optMaxPct = ((stats.max - sliderMin) / sliderRange) * 100;
    const userPct = ((userVal - sliderMin) / sliderRange) * 100;

    // 1. Diagnose status levels
    let statusClass = 'green';
    let statusLabel = 'Optimal Fit';
    let advice = `Ideal parameter fit for ${crop}. Near optimal mean value of ${stats.mean} ${units[f]}.`;
    let icon = '<i class="ti ti-circle-check"></i>';

    if (userVal < stats.min) {
      statusClass = 'amber';
      statusLabel = 'Too Low';
      advice = getDeficiencyAdvice(f, stats.min, userVal, crop, units[f]);
      icon = '<i class="ti ti-circle-alert"></i>';
    } else if (userVal > stats.max) {
      statusClass = 'amber';
      statusLabel = 'Too High';
      advice = getExcessAdvice(f, stats.max, userVal, crop, units[f]);
      icon = '<i class="ti ti-circle-alert"></i>';
    }

    // Critical levels indicators
    if (userVal < stats.min - (stats.max - stats.min) * 0.35 || userVal > stats.max + (stats.max - stats.min) * 0.35) {
      statusClass = 'red';
      statusLabel = 'Critical Level';
      icon = '<i class="ti ti-circle-x"></i>';
    }

    const diagItem = document.createElement('div');
    diagItem.className = `diag-item ${statusClass}`;
    
    // Limit bounds rendering within 0-100
    const clampedUserPct = Math.max(0, Math.min(100, userPct));
    const clampedOptMinPct = Math.max(0, Math.min(100, optMinPct));
    const clampedOptMaxPct = Math.max(0, Math.min(100, optMaxPct));
    const optWidth = clampedOptMaxPct - clampedOptMinPct;

    diagItem.innerHTML = `
      <div class="diag-header">
        <span class="diag-name">${labels[f]}</span>
        <span class="diag-badge" style="color: ${statusClass === 'green' ? 'var(--color-mint)' : statusClass === 'amber' ? 'var(--color-amber)' : 'var(--color-red)'}">
          ${statusLabel}: ${userVal.toFixed(f === 'temperature' || f === 'ph' ? 1 : 0)} ${units[f]}
        </span>
      </div>
      <div class="diag-fit-bar-wrap">
        <div class="diag-optimal-range" style="left: ${clampedOptMinPct}%; width: ${optWidth}%;"></div>
        <div class="diag-val-pin ${statusClass}" style="left: ${clampedUserPct}%;"></div>
      </div>
      <div class="diag-bounds-lbl">
        <span>Min ideal: ${stats.min}</span>
        <span>Max ideal: ${stats.max}</span>
      </div>
      <div class="diag-advice">
        ${icon}
        <span>${advice}</span>
      </div>
    `;

    diagArea.appendChild(diagItem);
  });
}

// Visual advisors database
function getDeficiencyAdvice(f, min, current, crop, unit) {
  const diff = (min - current).toFixed(0);
  switch (f) {
    case 'N': return `Soil Nitrogen is ${diff} ${unit} short. Consider feeding with organic manure or applying a nitrogen-rich fertilizer like urea to enrich leaf canopy.`;
    case 'P': return `Phosphorus deficit by ${diff} ${unit}. Apply Rock Phosphate or bone meal compound to accelerate early roots formation.`;
    case 'K': return `Potassium is ${diff} ${unit} deficient. Add Potash or organic wood ash to increase yield weight and protect crop stalks.`;
    case 'temperature': return `Air temperature is cool. Consider green-house tunnels, mulching techniques, or planting seeds in early summer.`;
    case 'humidity': return `Relative humidity is dry. Use overhead sprinkler grids or spray grids to avoid leaf drying.`;
    case 'ph': return `Soil pH is slightly acidic for ${crop}. Apply small amounts of agricultural lime (calcium carbonate) to neutralize.`;
    case 'rainfall': return `Water deficiency detected! Add drip irrigation lines or sprinkler wells to compensate for the ${diff} ${unit} rain deficit.`;
  }
}

function getExcessAdvice(f, max, current, crop, unit) {
  const diff = (current - max).toFixed(0);
  switch (f) {
    case 'N': return `Heavy Nitrogen excess by ${diff} ${unit}. Avoid adding any compost manure; flush soil slightly to dilute toxic salts accumulation.`;
    case 'P': return `Phosphorus excess by ${diff} ${unit}. Dilute with rich organic compost layers to avoid heavy minerals blocking micronutrient uptake.`;
    case 'K': return `Potassium excess by ${diff} ${unit}. Avoid adding potash; flush with heavy clean water to clear salts.`;
    case 'temperature': return `Ambient heat is high. Apply shade meshes, light surface crop mulching, or increase watering frequencies to prevent heat shock.`;
    case 'humidity': return `Air humidity is very wet. Ensure good aeration, clear weed foliage, and prune crop borders to prevent mold fungal spores.`;
    case 'ph': return `Soil alkalinity is elevated for ${crop}. Mix organic matter (compost, peat moss) or add elemental sulfur to reduce alkalinity.`;
    case 'rainfall': return `Water logged soils! Ensure strong surface drainage canals, clear clay tiles, or plant on raised mounds to avoid root rot.`;
  }
}
