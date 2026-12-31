// MedVaid Complete Game Rules (English) with Daily Quiz, KBC & Word Puzzle Mode
function openRulesPopup() {
  let old = document.getElementById('mvRulesModal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'mvRulesModal';
  modal.style.cssText = `
    position:fixed; top:0; left:0; width:100%; height:100%;
    background:rgba(0,0,0,0.85); display:flex; align-items:center;
    justify-content:center; z-index:9999; font-family:sans-serif;
  `;

  modal.innerHTML = `
    <div style="background:#0f172a; color:#fff; padding:18px; border-radius:16px; width:90%; max-width:420px; max-height:85vh; overflow-y:auto; border:1px solid #38bdf8; box-shadow:0 10px 25px rgba(0,0,0,0.5);">
      
      <!-- Top Bar with Back Button -->
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
        <button onclick="document.getElementById('mvRulesModal').remove()" 
          style="background:#1e293b; color:#38bdf8; border:1px solid #38bdf8; padding:6px 12px; border-radius:8px; font-weight:bold; font-size:13px; cursor:pointer;">
          ← Back
        </button>
        <h2 style="margin:0; color:#38bdf8; font-size:18px;">📖 Game Rules</h2>
        <div style="width:55px;"></div>
      </div>
      
      <div style="font-size:13.5px; line-height:1.6; color:#e2e8f0;">
        
        <div style="background:#1e293b; padding:10px 12px; border-radius:10px; margin-bottom:10px;">
          <b style="color:#facc15;">🎮 1. Game Modes:</b><br>
          • <b>Level Mode:</b> Each subject has progressive levels. Complete a level to unlock the next one.<br>
          • <b>Clinical Case Mode (Timed):</b> Solve real clinical cases before the timer runs out.<br>
          • <b>Daily Quiz:</b> Fresh 15-question quiz unlocked every day based on the calendar date.<br>
          • <b>KBC (Kon Banega Chatur):</b> Long clinical case challenge with 10 questions and lifelines.<br>
          • <b>Word Puzzle:</b> Find hidden medical terms in a 12×12 alphabet grid.
        </div>

        <div style="background:#1e293b; padding:10px 12px; border-radius:10px; margin-bottom:10px;">
          <b style="color:#34d399;">📅 2. Daily Quiz Rules:</b><br>
          • Play a fresh <b>Daily Quiz</b> with <b>15 new questions</b> every day.<br>
          • Quizzes unlock automatically based on the calendar date.<br>
          • Answer correctly to earn bonus <b>Coins</b> and <b>Diamonds</b>.
        </div>

        <div style="background:#1e293b; padding:10px 12px; border-radius:10px; margin-bottom:10px;">
          <b style="color:#fbbf24;">🏆 3. KBC (Kon Banega Chatur) Rules:</b><br>
          • <b>Reading Phase:</b> You get <b>5 minutes</b> to read the clinical case. The case stays visible at the top during all questions.<br>
          • <b>Questions:</b> 10 case-related MCQs with <b>1 minute per question</b>. You can use <b>Back</b> and <b>Next</b> before final submission.<br>
          • <b>4 Lifelines (1 time use each):</b> <b>50-50</b>, <b>+1 Min</b>, <b>Skip</b>, and <b>Hint</b>.<br>
          • <b>No Editing After Submit:</b> Once you submit, answers cannot be changed. Your full score and review will be displayed.<br>
          • <b>Daily Limit:</b> You can play <b>3 attempts per 24 hours</b>. Need another chance? Buy 1 extra attempt for <b>30 Diamonds</b>.<br>
          • <b>Progression & Unlock:</b> Complete a case to unlock the next one, or unlock any locked case directly for <b>100 Diamonds</b>.<br>
          • <b>KBC Reward:</b> Earn <b>100 Coins & 25 Diamonds</b> upon completing each case.
        </div>

        <div style="background:#1e293b; padding:10px 12px; border-radius:10px; margin-bottom:10px;">
          <b style="color:#a78bfa;">🧩 4. Word Puzzle Rules:</b><br>
          • <b>Categories:</b> Choose from <b>Drugs, Diseases, Diagnosis, Tests & Labs,</b> and <b>Treatment</b>.<br>
          • <b>Gameplay:</b> Find <b>5 hidden medical words</b> inside a <b>12×12 alphabet grid</b> by tapping the letters in order.<br>
          • <b>Progression:</b> There is <b>no daily limit</b>. Complete a level to unlock the next one as difficulty increases.<br>
          • <b>Word Puzzle Reward:</b> Earn <b>10 Coins</b> for every completed level.
        </div>

        <div style="background:#1e293b; padding:10px 12px; border-radius:10px; margin-bottom:10px;">
          <b style="color:#38bdf8;">📚 5. Medical Subjects:</b><br>
          MedVaid covers <b>19 medical subjects</b> including Anatomy, Physiology, Biochemistry, Pathology, Pharmacology, Microbiology, PSM, and FMT.
        </div>

        <div style="background:#1e293b; padding:10px 12px; border-radius:10px; margin-bottom:10px;">
          <b style="color:#4ade80;">🪙 6. Coins & 💎 Diamonds (Rewards):</b><br>
          • <b>Daily Reward:</b> Claim <b>2 free Diamonds</b> every single day.<br>
          • Earn <b>Coins</b> and <b>Diamonds</b> for every correct diagnosis and completed level/case.<br>
          • Use Diamonds to buy extra KBC attempts or unlock cases directly.
        </div>

        <div style="background:#1e293b; padding:10px 12px; border-radius:10px; margin-bottom:10px;">
          <b style="color:#f472b6;">👤 7. Player Profile & Accuracy:</b><br>
          • Tap <b>Profile</b> on the top bar to change your name.<br>
          • Your <b>Total Cases, Correct, Wrong, and Accuracy (%)</b> are saved automatically on your device.
        </div>

        <div style="background:#1e293b; padding:10px 12px; border-radius:10px; margin-bottom:10px;">
          <b style="color:#fb923c;">⚡ 8. Wrong Answers:</b><br>
          • Wrong answers will reduce your overall Accuracy (%).<br>
          • Read each case carefully before selecting your final answer.
        </div>

      </div>

      <button onclick="document.getElementById('mvRulesModal').remove()" 
        style="width:100%; margin-top:12px; padding:11px; background:#38bdf8; color:#0f172a; border:none; border-radius:10px; font-weight:bold; font-size:15px; cursor:pointer;">
        ← Back to Menu
      </button>
    </div>
  `;

  document.body.appendChild(modal);
}
