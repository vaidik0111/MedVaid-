// =============================================
// MedVaid — Medical Word Puzzle (Word Search)
// =============================================

const WP_STORAGE_KEY = 'medvaid_wp_data';
const WP_GRID_SIZE = 12; // 10 x 10 alphabet grid

// Categories & Word Lists (Difficulty increases with levels)
const wpCategories = [
  {
    id: 'drugs',
    name: '💊 Drugs',
    desc: 'Find hidden medicines & pharmacology terms',
    levels: [
      ['ASPIRIN', 'HEPARIN', 'INSULIN', 'STATIN', 'ATROPINE'],
      ['PENICILLIN', 'MORPHINE', 'DIGOXIN', 'WARFARIN', 'METFORMIN'],
      ['LISINOPRIL', 'AMIODARONE', 'FUROSEMIDE', 'OMEPRAZOLE', 'DIAZEPAM'],
      ['VANCOMYCIN', 'CEPHALOSPORIN', 'CIPROFLOXACIN', 'AZITHROMYCIN', 'RANITIDINE'],
      ['PROPRANOLOL', 'NIFEDIPINE', 'LOSARTAN', 'CLOPIDOGREL', 'PREDNISONE'],
      ['PARACETAMOL', 'IBUPROFEN', 'DICLOFENAC', 'NAPROXEN', 'CELECOXIB'],
['ASPIRIN', 'TRAMADOL', 'MORPHINE', 'FENTANYL', 'CODEINE'],
['PENICILLIN', 'AMOXICILLIN', 'CEFIXIME', 'AZITHROMYCIN', 'DOXYCYCLINE'],
['GENTAMICIN', 'VANCOMYCIN', 'LINEZOLID', 'MEROPENEM', 'PIPERACILLIN'],
['ACYCLOVIR', 'OSELTAMIVIR', 'FLUCONAZOLE', 'ITRACONAZOLE', 'ALBENDAZOLE'],
['METFORMIN', 'GLIMEPIRIDE', 'INSULIN', 'SITAGLIPTIN', 'PIOGLITAZONE'],
['ATORVASTATIN', 'ROSUVASTATIN', 'LOSARTAN', 'TELMISARTAN', 'AMLODIPINE'],
['ATENOLOL', 'METOPROLOL', 'PROPRANOLOL', 'DIGOXIN', 'WARFARIN'],
['HEPARIN', 'CLOPIDOGREL', 'SALBUTAMOL', 'MONTELUKAST', 'CETIRIZINE'],
['PANTOPRAZOLE', 'RABEPRAZOLE', 'ONDANSETRON', 'DOMPERIDONE', 'LOPERAMIDE']

    ]
  },
  {
    id: 'diseases',
    name: '🦠 Diseases',
    desc: 'Find hidden medical conditions & disorders',
    levels: [
      ['ASTHMA', 'ANEMIA', 'DENGUE', 'MALARIA', 'GOUT'],
      ['DIABETES', 'TYPHOID', 'CHOLERA', 'MEASLES', 'TETANUS'],
      ['PNEUMONIA', 'MENINGITIS', 'BRONCHITIS', 'ARTHRITIS', 'PSORIASIS'],
      ['HEPATITIS', 'MYOCARDITIS', 'NEPHRITIS', 'EPILEPSY', 'SCURVY'],
      ['TUBERCULOSIS', 'CIRRHOSIS', 'OSTEOPOROSIS', 'PARKINSON', 'GLAUCOMA'],
      ['ASTHMA', 'BRONCHITIS', 'PNEUMONIA', 'EMPHYSEMA', 'PLEURISY'],
['TUBERCULOSIS', 'SINUSITIS', 'TONSILLITIS', 'LARYNGITIS', 'RHINITIS'],
['HYPERTENSION', 'ANGINA', 'ARRHYTHMIA', 'PERICARDITIS', 'MYOCARDITIS'],
['GASTRITIS', 'PANCREATITIS', 'HEPATITIS', 'CIRRHOSIS', 'APPENDICITIS'],
['PERITONITIS', 'COLITIS', 'DIVERTICULA', 'JAUNDICE', 'ASCITES'],
['DIABETES', 'GOITER', 'ACROMEGALY', 'CUSHING', 'ADDISON'],
['EPILEPSY', 'MIGRAINE', 'MENINGITIS', 'ENCEPHALITIS', 'STROKE'],
['NEUROPATHY', 'MYASTHENIA', 'PARKINSON', 'ALZHEIMER', 'DEMENTIA'],
['ARTHRITIS', 'OSTEOMALACIA', 'RICKETS', 'GOUT', 'SCOLIOSIS'],
['PSORIASIS', 'ECZEMA', 'URTICARIA', 'SCABIES', 'VITILIGO']

    ]
  },
  {
    id: 'diagnosis',
    name: '🩺 Diagnosis',
    desc: 'Find clinical signs & diagnostic terms',
    levels: [
      ['EDEMA', 'FEVER', 'DYSPNEA', 'SYNCOPE', 'CYANOSIS'],
      ['JAUNDICE', 'ASCITES', 'HEMOPTYSIS', 'DYSPHAGIA', 'VERTIGO'],
      ['TACHYCARDIA', 'BRADYCARDIA', 'ORTHOPNEA', 'APHASIA', 'ATAXIA'],
      ['SPLENOMEGALY', 'HEPATOMEGALY', 'DIPLOPIA', 'PTOSIS', 'NYSTAGMUS'],
      ['PERITONITIS', 'EMBOLISM', 'THROMBOSIS', 'ANEURYSM', 'ISCHEMIA'],
      ['ANEMIA', 'CYANOSIS', 'CLUBBING', 'EDEMA', 'DYSPNEA'],
['ORTHOPNEA', 'WHEEZING', 'STRIDOR', 'RONCHI', 'RALES'],
['CREPITUS', 'BRADYCARDIA', 'TACHYCARDIA', 'PALPITATION', 'SYNCOPE'],
['MURMUR', 'THRILL', 'HEAVE', 'GALLOP', 'BRUIT'],
['DYSPHAGIA', 'HEMATEMESIS', 'MELENA', 'STEATORRHEA', 'DIARRHEA'],
['CONSTIPATION', 'HEMATURIA', 'DYSURIA', 'OLIGURIA', 'POLYURIA'],
['NOCTURIA', 'ANURIA', 'PROTEINURIA', 'GLYCOSURIA', 'KETONURIA'],
['VERTIGO', 'TINNITUS', 'DIPLOPIA', 'PTOSIS', 'NYSTAGMUS'],
['ATAXIA', 'TREMOR', 'CHOREA', 'RIGIDITY', 'PARESTHESIA'],
['HEMIPLEGIA', 'PARAPLEGIA', 'APHASIA', 'DYSARTHRIA', 'BABINSKI']

    ]
  },
  {
    id: 'tests',
    name: '🔬 Tests & Labs',
    desc: 'Find investigations & lab biomarkers',
    levels: [
      ['BIOPSY', 'LIPASE', 'TROPONIN', 'URINALYSIS', 'CULTURE'],
      ['CREATININE', 'BILIRUBIN', 'ALBUMIN', 'FERRITIN', 'AMYLASE'],
      ['SPIROMETRY', 'ANGIOGRAM', 'ENDOSCOPY', 'SEROLOGY', 'HEMOGRAM'],
      ['ELECTROLYTES', 'ECHOCARDIO', 'MANOMETRY', 'AUDIOMETRY', 'PERIMETRY'],
      ['CORTISOL', 'PROLACTIN', 'THYROXINE', 'CALCITONIN', 'ALDOSTERONE'],
      ['HEMOGLOBIN', 'HEMATOCRIT', 'PLATELETS', 'LEUKOCYTE', 'RETICULOCYTE'],
['FERRITIN', 'TRANSFERRIN', 'HAPTOGLOBIN', 'BILIRUBIN', 'ALBUMIN'],
['GLOBULIN', 'CREATININE', 'UREA', 'URICACID', 'ELECTROLYTE'],
['SODIUM', 'POTASSIUM', 'CHLORIDE', 'BICARBONATE', 'CALCIUM'],
['MAGNESIUM', 'PHOSPHATE', 'TROPONIN', 'MYOGLOBIN', 'DDIMER'],
['AMYLASE', 'LIPASE', 'PHOSPHATASE', 'TRANSAMINASE', 'CORTISOL'],
['INSULIN', 'GLUCAGON', 'CORTICOTROP', 'ALDOSTERONE', 'RENIN'],
['ANGIOGRAPHY', 'SONOGRAPHY', 'ENDOSCOPY', 'COLONOSCOPY', 'BRONCHOSCOPY'],
['CYSTOSCOPY', 'LAPAROSCOPY', 'BIOPSY', 'CYTOLOGY', 'HISTOLOGY'],
['SPIROMETRY', 'FLUOROSCOPY', 'SCINTIGRAPHY', 'MAMMOGRAPHY', 'TONOMETRY']

    ]
  },
  {
    id: 'treatment',
    name: '🏥 Treatment',
    desc: 'Find therapies, procedures & interventions',
    levels: [
      ['SURGERY', 'DIALYSIS', 'OXYGEN', 'SUTURE', 'SPLINT'],
      ['TRANSFUSION', 'INTUBATION', 'AMPUTATION', 'EXCISION', 'BIOPSY'],
      ['CHEMOTHERAPY', 'RADIOTHERAPY', 'VACCINATION', 'ANESTHESIA', 'CARDIOVERSION'],
      ['APPENDECTOMY', 'CHOLECYSTECT', 'NEPHRECTOMY', 'THYROIDECTOMY', 'TONSILLECTOMY'],
      ['DEFIBRILLATE', 'REHYDRATION', 'ANTIBIOTICS', 'ANALGESIA', 'ANTIPYRETIC'],
      ['DIALYSIS', 'TRANSFUSION', 'NEBULIZER', 'TRACHEOSTOMY', 'THORACOTOMY'],
['LAPAROTOMY', 'GASTRECTOMY', 'COLECTOMY', 'MASTECTOMY', 'HYSTERECTOMY'],
['PROSTATECTOM', 'SPLENECTOMY', 'HEPATOTOMY', 'NEPHROTOMY', 'CYSTECTOMY'],
['APPENDECTOMY', 'HERNIORRHAPH', 'VARICOCELE', 'HEMORRHOID', 'FISTULECTOMY'],
['CRANIOTOMY', 'LAMINECTOMY', 'ARTHROSCOPY', 'ARTHROPLASTY', 'OSTEOTOMY'],
['FASCIOTOMY', 'SKINGRAFT', 'DEBRIDEMENT', 'CRYOTHERAPY', 'CHEMOTHERAPY'],
['IMMUNOTHERAP', 'HORMONOTHER', 'PHOTOTHERAPY', 'DIATHERMY', 'LITHOTRIPSY'],
['CARDIOVERSIO', 'DEFIBRILLATE', 'PACEMAKER', 'ANGIOPLASTY', 'STENTING'],
['BYPASS', 'VALVULOPLAST', 'EMBOLECTOMY', 'THROMBOLYSIS', 'SCLEROTHERAP'],
['PHYSIOTHERAP', 'OCCUPATIONAL', 'PSYCHOTHERAP', 'PALLIATIVE', 'PROPHYLAXIS']

    ]
  }
];

// Generate extra words dynamically for levels 6 to 25 (repeating/mixing for endless play)
function getWordsForLevel(cat, levelNum) {
  if (levelNum <= cat.levels.length) {
    return cat.levels[levelNum - 1];
  }
  const pool = cat.levels.flat();
  const picked = [];
  let idx = (levelNum * 3) % pool.length;
  while (picked.length < 5) {
    const w = pool[idx % pool.length];
    if (!picked.includes(w)) picked.push(w);
    idx++;
  }
  return picked;
}

// Save / Load progress
function getWpData() {
  let d = JSON.parse(localStorage.getItem(WP_STORAGE_KEY));
  if (!d) d = {};
  return d;
}

function saveWpData(d) {
  localStorage.setItem(WP_STORAGE_KEY, JSON.stringify(d));
}

function getCatUnlocked(catId) {
  const d = getWpData();
  return d[catId] || 1;
}

function setCatUnlocked(catId, lvl) {
  const d = getWpData();
  if (!d[catId] || d[catId] < lvl) d[catId] = lvl;
  saveWpData(d);
}

// Active Puzzle State
let wpState = {
  cat: null,
  level: 1,
  words: [],
  foundWords: [],
  grid: [],
  selectedCells: [] // [{r, c}]
};

// 1. Open Category Menu
function openWordPuzzleMenu() {
  let old = document.getElementById('wpModal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'wpModal';
  modal.style.cssText = `
    position:fixed; top:0; left:0; width:100%; height:100%;
    background:#0b132b; color:#fff; z-index:9999; overflow-y:auto;
    font-family:sans-serif; padding:14px; box-sizing:border-box;
  `;

  let catHtml = wpCategories.map(c => {
    const unlocked = getCatUnlocked(c.id);
    return `
      <div onclick="openWpLevels('${c.id}')"
        style="background:#1e293b; border:1px solid #38bdf8; border-radius:12px; padding:14px; margin-bottom:10px; cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
        <div>
          <div style="font-size:16px; font-weight:bold; color:#38bdf8;">${c.name}</div>
          <div style="font-size:12px; color:#cbd5e1; margin-top:2px;">${c.desc}</div>
        </div>
        <div style="background:#0f172a; padding:6px 10px; border-radius:8px; font-size:12px; color:#facc15; text-align:center;">
          Level ${unlocked}
        </div>
      </div>
    `;
  }).join('');

  modal.innerHTML = `
    <div style="max-width:440px; margin:0 auto;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <button onclick="document.getElementById('wpModal').remove()" style="background:#1e293b; color:#38bdf8; border:1px solid #38bdf8; padding:6px 12px; border-radius:8px; font-weight:bold; cursor:pointer;">← Back</button>
        <div style="font-size:12px; color:#facc15; background:#1e293b; padding:6px 10px; border-radius:8px;">Reward: <b>10 Coins / Level</b></div>
      </div>
      <h2 style="text-align:center; color:#38bdf8; margin:6px 0;">🧩 Word Puzzle</h2>
      <p style="text-align:center; font-size:12px; color:#94a3b8; margin-bottom:16px;">Select a category to start finding hidden medical terms</p>
      ${catHtml}
    </div>
  `;
  document.body.appendChild(modal);
}

// 2. Open Levels Grid (1 to 25 — Styled like your uploaded grid!)
function openWpLevels(catId) {
  const cat = wpCategories.find(c => c.id === catId);
  if (!cat) return;
  const unlocked = getCatUnlocked(catId);
  const modal = document.getElementById('wpModal');

  let gridHtml = '';
  const totalWpLevels = cat.levels.length;
for (let i = 1; i <= totalWpLevels; i++) {
	
    const isOpen = i <= unlocked;
    const isDone = i < unlocked;
    gridHtml += `
      <div onclick="${isOpen ? `startWpLevel('${catId}', ${i})` : `alert('Complete Level ${unlocked} first to unlock this level!')`}"
        style="aspect-ratio:1/1; border-radius:12px; display:flex; flex-direction:column; align-items:center; justify-content:center;
        font-size:20px; font-weight:bold; cursor:pointer; position:relative;
        background:${isDone ? 'linear-gradient(135deg, #16a34a, #15803d)' : (isOpen ? 'linear-gradient(135deg, #0284c7, #0369a1)' : 'linear-gradient(135deg, #1e293b, #0f172a)')};
        border:2px solid ${isOpen ? '#38bdf8' : '#475569'};
        color:${isOpen ? '#fff' : '#64748b'}; box-shadow:${isOpen ? '0 0 10px rgba(56,189,248,0.4)' : 'none'};">
        ${isOpen ? i : `<span style="font-size:16px;">${i}</span><span style="position:absolute; top:3px; right:4px; font-size:11px;">🔒</span>`}
      </div>
    `;
  }

  modal.innerHTML = `
    <div style="max-width:440px; margin:0 auto;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <button onclick="openWordPuzzleMenu()" style="background:#1e293b; color:#38bdf8; border:1px solid #38bdf8; padding:6px 12px; border-radius:8px; font-weight:bold; cursor:pointer;">← Categories</button>
        <div style="font-size:12px; color:#facc15;"><b>10 Coins / Level</b></div>
      </div>
      <h2 style="text-align:center; color:#38bdf8; margin:4px 0;">${cat.name} Levels</h2>
      <p style="text-align:center; font-size:12px; color:#cbd5e1; margin-bottom:14px;">Solve each level to unlock the next one</p>

      <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:8px;">
        ${gridHtml}
      </div>
    </div>
  `;
}

// 3. Build 10x10 Grid with Hidden Words
function buildWordGrid(words) {
  const size = WP_GRID_SIZE;
  const grid = Array.from({ length: size }, () => Array(size).fill(''));
  const directions = [
    [0, 1],  // Horizontal
    [1, 0],  // Vertical
    [1, 1]   // Diagonal
  ];

  words.forEach(word => {
    const cleanWord = word.slice(0, size).toUpperCase();
    let placed = false;
    let tries = 0;

    while (!placed && tries < 150) {
      tries++;
      const [dr, dc] = directions[Math.floor(Math.random() * directions.length)];
      const r = Math.floor(Math.random() * size);
      const c = Math.floor(Math.random() * size);

      const endR = r + dr * (cleanWord.length - 1);
      const endC = c + dc * (cleanWord.length - 1);
      if (endR < 0 || endR >= size || endC < 0 || endC >= size) continue;

      let canPlace = true;
      for (let k = 0; k < cleanWord.length; k++) {
        const ch = grid[r + dr * k][c + dc * k];
        if (ch !== '' && ch !== cleanWord[k]) {
          canPlace = false;
          break;
        }
      }

      if (canPlace) {
        for (let k = 0; k < cleanWord.length; k++) {
          grid[r + dr * k][c + dc * k] = cleanWord[k];
        }
        placed = true;
      }
    }
  });

  // Fill remaining empty spots with random A-Z
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === '') {
        grid[r][c] = letters[Math.floor(Math.random() * letters.length)];
      }
    }
  }
  return grid;
}

// 4. Start a Puzzle Level
function startWpLevel(catId, levelNum) {
  const cat = wpCategories.find(c => c.id === catId);
  if (!cat) return;

  const words = getWordsForLevel(cat, levelNum).map(w => w.slice(0, WP_GRID_SIZE).toUpperCase());
  wpState = {
    cat,
    level: levelNum,
    words,
    foundWords: [],
    grid: buildWordGrid(words),
    selectedCells: []
  };

  renderWpBoard();
}

function renderWpBoard() {
  const modal = document.getElementById('wpModal');
  const { cat, level, words, foundWords, grid, selectedCells } = wpState;

  const wordBadges = words.map(w => {
    const isFound = foundWords.includes(w);
    return `
      <span style="padding:5px 10px; border-radius:20px; font-size:12px; font-weight:bold;
        background:${isFound ? '#16a34a' : '#1e293b'};
        color:${isFound ? '#fff' : '#38bdf8'};
        border:1px solid ${isFound ? '#4ade80' : '#38bdf8'};
        text-decoration:${isFound ? 'line-through' : 'none'};">
        ${w}
      </span>
    `;
  }).join('');

  let cellsHtml = '';
  for (let r = 0; r < WP_GRID_SIZE; r++) {
    for (let c = 0; c < WP_GRID_SIZE; c++) {
      const isSel = selectedCells.some(cell => cell.r === r && cell.c === c);
      cellsHtml += `
        <div onclick="toggleWpCell(${r}, ${c})"
          style="aspect-ratio:1/1; display:flex; align-items:center; justify-content:center;
          font-size:15px; font-weight:bold; border-radius:6px; cursor:pointer; user-select:none;
          background:${isSel ? '#f59e0b' : '#1e293b'};
          color:${isSel ? '#0f172a' : '#f1f5f9'};
          border:1px solid ${isSel ? '#fde047' : '#334155'};">
          ${grid[r][c]}
        </div>
      `;
    }
  }

  const currentSelectionStr = selectedCells.map(cell => grid[cell.r][cell.c]).join('');

  modal.innerHTML = `
    <div style="max-width:440px; margin:0 auto;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <button onclick="openWpLevels('${cat.id}')" style="background:#1e293b; color:#38bdf8; border:1px solid #38bdf8; padding:5px 10px; border-radius:8px; font-weight:bold; font-size:12px;">← Levels</button>
        <div style="font-size:14px; font-weight:bold; color:#38bdf8;">${cat.name} — Level ${level}</div>
        <div style="font-size:12px; color:#4ade80;"><b>${foundWords.length}/${words.length}</b></div>
      </div>

      <!-- Target Words -->
      <div style="display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin-bottom:10px; background:#0f172a; padding:8px; border-radius:10px; border:1px solid #334155;">
        ${wordBadges}
      </div>

      <!-- Current Tap Preview -->
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; background:#1e293b; padding:6px 12px; border-radius:8px;">
        <span style="font-size:13px; color:#facc15; letter-spacing:2px;"><b>${currentSelectionStr || 'TAP LETTERS...'}</b></span>
        <button onclick="clearWpSelection()" style="background:#ef4444; color:#fff; border:none; padding:4px 8px; border-radius:6px; font-size:11px; font-weight:bold;">Clear</button>
      </div>

      <!-- 10x10 Alphabet Grid -->
      <div style="display:grid; grid-template-columns:repeat(12, 1fr); gap:4px; background:#0f172a; padding:6px; border-radius:12px; border:2px solid #38bdf8;">
        ${cellsHtml}
      </div>

      <p style="font-size:11px; color:#94a3b8; text-align:center; margin-top:8px;">
        Tap letters in order to form a hidden word. It matches automatically!
      </p>
    </div>
  `;
}

function toggleWpCell(r, c) {
  const idx = wpState.selectedCells.findIndex(cell => cell.r === r && cell.c === c);
  if (idx !== -1) {
    wpState.selectedCells.splice(idx, 1);
  } else {
    wpState.selectedCells.push({ r, c });
  }

  // Check if selected letters match any unfound word
  const str = wpState.selectedCells.map(cell => wpState.grid[cell.r][cell.c]).join('');
  const rev = str.split('').reverse().join('');
  const matched = wpState.words.find(w => !wpState.foundWords.includes(w) && (w === str || w === rev));

  if (matched) {
    wpState.foundWords.push(matched);
    wpState.selectedCells = [];

    // Check if Level Completed
    if (wpState.foundWords.length === wpState.words.length) {
      setCatUnlocked(wpState.cat.id, wpState.level + 1);
      if (typeof coins !== 'undefined') coins += 10;
      if (typeof saveEconomy === 'function') saveEconomy();
      if (typeof ui === 'function') ui();

      renderWpBoard();
      setTimeout(() => {
        if (confirm(`🎉 Level ${wpState.level} Complete!\nReward: +10 Coins!\n\nDo you want to play Level ${wpState.level + 1}?`)) {
          startWpLevel(wpState.cat.id, wpState.level + 1);
        } else {
          openWpLevels(wpState.cat.id);
        }
      }, 250);
      return;
    }
  }

  renderWpBoard();
}

function clearWpSelection() {
  wpState.selectedCells = [];
  renderWpBoard();
}
