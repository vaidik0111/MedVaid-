// --- Medvaid Player Profile & Accuracy System ---
const MV_PROFILE_KEY = 'medvaid_profile';

// Default profile (pehli var game khule tyare automatic Unique ID banse)
function loadProfile() {
  let p = JSON.parse(localStorage.getItem(MV_PROFILE_KEY));
  if (!p) {
    const randNum = Math.floor(1000 + Math.random() * 9000);
    p = {
      id: 'MV-' + randNum,
      name: 'Doctor',
      totalAttempts: 0,
      correctAnswers: 0,
      wrongAnswers: 0
    };
    localStorage.setItem(MV_PROFILE_KEY, JSON.stringify(p));
  }
  return p;
}

let mvProfile = loadProfile();

function saveProfile() {
  localStorage.setItem(MV_PROFILE_KEY, JSON.stringify(mvProfile));
}

// Darek case attempt par aa function call thase (sachu = true, khotu = false)
function recordAttempt(isCorrect) {
  mvProfile.totalAttempts++;
  if (isCorrect) {
    mvProfile.correctAnswers++;
  } else {
    mvProfile.wrongAnswers++;
  }
  saveProfile();
}

// Accuracy % calculate karva
function getAccuracy() {
  if (mvProfile.totalAttempts === 0) return 0;
  return Math.round((mvProfile.correctAnswers / mvProfile.totalAttempts) * 100);
}

// Naam badalva mate
function editPlayerName() {
  const newName = prompt('Tamaro naam lakho:', mvProfile.name);
  if (newName && newName.trim() !== '') {
    mvProfile.name = newName.trim();
    saveProfile();
    openProfilePopup();
  }
}

// Profile Popup Screen kholva mate (Automatic HTML banse, index ma lakvani jarur nathi!)
function openProfilePopup() {
  let old = document.getElementById('mvProfileModal');
  if (old) old.remove();

  const acc = getAccuracy();
  const c = Number.isFinite(Number(coins)) ? Number(coins) : parseInt(localStorage.getItem('mv_c') || '0', 10);
const d = Number.isFinite(Number(diamonds)) ? Number(diamonds) : parseInt(localStorage.getItem('mv_d') || '0', 10);
  
  

  const modal = document.createElement('div');
  modal.id = 'mvProfileModal';
  modal.style.cssText = `
    position:fixed; top:0; left:0; width:100%; height:100%;
    background:rgba(0,0,0,0.85); display:flex; align-items:center;
    justify-content:center; z-index:9999; font-family:sans-serif;
  `;

  modal.innerHTML = `
    <div style="background:#0f172a; color:#fff; border:2px solid #38bdf8;
      border-radius:16px; width:88%; max-width:340px; padding:20px; text-align:center;">
      <h2 style="margin:0 0 4px; color:#38bdf8;">👤 ${mvProfile.name}</h2>
      <p style="margin:0 0 12px; font-size:13px; color:#94a3b8;">
        ID: <b style="color:#facc15;">${mvProfile.id}</b>
        &nbsp;•&nbsp;
        <span onclick="editPlayerName()" style="color:#38bdf8; text-decoration:underline; cursor:pointer;">Edit Name</span>
      </p>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:14px;">
        <div style="background:#1e293b; padding:10px; border-radius:10px;">
          <div style="font-size:20px; font-weight:bold; color:#facc15;">${c}</div>
          <div style="font-size:12px; color:#cbd5e1;">🟡 Coins</div>
        </div>
        <div style="background:#1e293b; padding:10px; border-radius:10px;">
          <div style="font-size:20px; font-weight:bold; color:#38bdf8;">${d}</div>
          <div style="font-size:12px; color:#cbd5e1;">💎 Diamonds</div>
        </div>
        <div style="background:#1e293b; padding:10px; border-radius:10px;">
          <div style="font-size:20px; font-weight:bold; color:#4ade80;">${acc}%</div>
          <div style="font-size:12px; color:#cbd5e1;">🎯 Accuracy</div>
        </div>
        <div style="background:#1e293b; padding:10px; border-radius:10px;">
          <div style="font-size:20px; font-weight:bold; color:#fff;">${mvProfile.totalAttempts}</div>
          <div style="font-size:12px; color:#cbd5e1;">📋 Total Cases</div>
        </div>
      </div>

      <div style="background:#1e293b; padding:8px; border-radius:10px; font-size:13px; margin-bottom:16px;">
        ✅ Correct: <b style="color:#4ade80;">${mvProfile.correctAnswers}</b>
        &nbsp;&nbsp;|&nbsp;&nbsp;
        ❌ Wrong: <b style="color:#f87171;">${mvProfile.wrongAnswers}</b>
      </div>

      <button onclick="document.getElementById('mvProfileModal').remove()"
        style="background:#38bdf8; color:#0f172a; border:none; padding:10px 28px;
        border-radius:10px; font-weight:bold; font-size:15px; cursor:pointer;">
        Close
      </button>
    </div>
  `;
  document.body.appendChild(modal);
}
