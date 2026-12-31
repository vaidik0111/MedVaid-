// ==========================================
// MedVaid - Daily Attendance Calendar UI & Logic
// ==========================================

const DAILY_STORAGE_KEY = 'medvaid_daily_attendance_v2';

function getDailyData() {
  let d = JSON.parse(localStorage.getItem(DAILY_STORAGE_KEY));
  if (!d) {
    d = {
      earnedByDay: {},
      completedDays: [],
      streak: 0,
      lastCompletedDate: null,
      reminderOn: false
    };
  }
  return d;
}

function saveDailyData(d) {
  localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(d));
}

function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function isDayUnlocked(year, month, day) {
  const now = new Date();
  const targetDate = new Date(year, month - 1, day, 0, 0, 0);
  return now >= targetDate;
}

function openDailyAttendance() {
  const data = getDailyData();
  const year = typeof DAILY_YEAR !== 'undefined' ? DAILY_YEAR : 2027;
  const month = typeof DAILY_MONTH !== 'undefined' ? DAILY_MONTH : 1;
  const monthName = typeof DAILY_MONTH_NAME !== 'undefined' ? DAILY_MONTH_NAME : 'January 2027';
  const totalDays = getDaysInMonth(year, month);
  const currentCoins = typeof coins !== 'undefined' ? coins : 0;
  const monthKey = `${year}-${month}`;

  // Check if yesterday was missed -> Reset streak to 0
  if (data.lastCompletedDate) {
    const todayStart = new Date(); todayStart.setHours(0, 0, 0, 0);
    const lastStart = new Date(data.lastCompletedDate); lastStart.setHours(0, 0, 0, 0);
    const diffDays = Math.round((todayStart - lastStart) / (1000 * 60 * 60 * 24));
    if (diffDays > 1) {
      data.streak = 0;
      saveDailyData(data);
    }
  }

  let old = document.getElementById('dailyModal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'dailyModal';
  modal.style.cssText = `
    position:fixed; top:0; left:0; width:100%; height:100%;
    background:#0b132b; color:#fff; z-index:9999; overflow-y:auto;
    font-family:sans-serif; padding:14px; box-sizing:border-box;
  `;

  let gridHtml = '';
  for (let day = 1; day <= totalDays; day++) {
    const unlocked = isDayUnlocked(year, month, day);
    const hasQuestions = typeof dailyQuizData !== 'undefined' && dailyQuizData[day] && dailyQuizData[day].length > 0;
    const earnedList = (data.earnedByDay[monthKey] && data.earnedByDay[monthKey][day]) ? data.earnedByDay[monthKey][day] : [];
    const earnedCoins = earnedList.length * 2;
    const maxCoins = hasQuestions ? dailyQuizData[day].length * 2 : 30;
    const isFullDone = hasQuestions && earnedList.length >= dailyQuizData[day].length;

    let boxStyle = '';
    let subText = '';

    if (!unlocked) {
      boxStyle = 'background:#0f172a; border:2px solid #334155; color:#64748b;';
      subText = '🔒';
    } else if (isFullDone) {
      boxStyle = 'background:#16a34a; border:2px solid #86efac; color:#fff;';
      subText = `✅ ${earnedCoins}`;
    } else if (earnedCoins > 0) {
      boxStyle = 'background:#0284c7; border:2px solid #7dd3fc; color:#fff;';
      subText = `🪙 ${earnedCoins}/${maxCoins}`;
    } else {
      boxStyle = 'background:#1e293b; border:2px solid #38bdf8; color:#fff;';
      subText = hasQuestions ? 'Play' : 'Soon';
    }

    gridHtml += `
      <div onclick="startDailyQuiz(${day})"
        style="aspect-ratio:1/1; border-radius:10px; display:flex; flex-direction:column;
        align-items:center; justify-content:center; font-size:15px; font-weight:bold;
        cursor:pointer; ${boxStyle}">
        <span>${day}</span>
        <span style="font-size:9px; font-weight:normal; margin-top:2px;">${subText}</span>
      </div>
    `;
  }

  modal.innerHTML = `
    <div style="max-width:420px; margin:0 auto;">
      <button onclick="document.getElementById('dailyModal').remove()"
        style="background:#1e293b; color:#38bdf8; border:1px solid #38bdf8; padding:5px 12px; border-radius:8px; font-weight:bold; margin-bottom:12px; cursor:pointer;">
        ← Back
      </button>

      <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:16px;">
        <button onclick="toggleDailyReminder()"
          style="flex:1; background:#1e293b; border:1px solid #38bdf8; color:#fff; padding:8px 6px; border-radius:10px; font-size:12px; font-weight:bold; cursor:pointer;">
          🔔 ${data.reminderOn ? 'Reminder ON' : 'Reminder'}
        </button>
        <div style="flex:1; background:#1e293b; border:1px solid #f97316; color:#fb923c; padding:8px 6px; border-radius:10px; font-size:12px; font-weight:bold; text-align:center;">
          🔥 ${data.streak} Streak
        </div>
        <div style="flex:1; background:#1e293b; border:1px solid #facc15; color:#facc15; padding:8px 6px; border-radius:10px; font-size:12px; font-weight:bold; text-align:center;">
          🪙 ${currentCoins} Coin
        </div>
      </div>

      <h2 style="text-align:center; color:#38bdf8; margin:0 0 4px; font-size:22px;">Daily Attendance</h2>
      <p style="text-align:center; color:#cbd5e1; margin:0 0 14px; font-size:14px; font-weight:bold;">
        ${monthName} • (Max 30 Coins/day)
      </p>

      <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:10px; margin-bottom:20px;">
        ${gridHtml}
      </div>

      <button onclick="alert('Next month questions coming soon!')"
        style="width:100%; padding:13px; background:#1e293b; color:#94a3b8; border:2px dashed #475569; border-radius:12px; font-size:14px; font-weight:bold; cursor:pointer;">
        → Next month (Coming soon)
      </button>
    </div>
  `;

  document.body.appendChild(modal);
}

function toggleDailyReminder() {
  const data = getDailyData();
  data.reminderOn = !data.reminderOn;
  saveDailyData(data);
  alert(data.reminderOn ? "🔔 Daily reminder ON thai gayu!" : "Reminder OFF karyu.");
  openDailyAttendance();
}

let dailyState = { day: null, qIndex: 0, rightIndexes: [], questions: [] };

function startDailyQuiz(day) {
  const year = typeof DAILY_YEAR !== 'undefined' ? DAILY_YEAR : 2027;
  const month = typeof DAILY_MONTH !== 'undefined' ? DAILY_MONTH : 1;
  const monthName = typeof DAILY_MONTH_NAME !== 'undefined' ? DAILY_MONTH_NAME : 'January 2027';

  if (!isDayUnlocked(year, month, day)) {
    alert(`🔒 Day ${day} (${day} ${monthName}) ratre 12:00 AM par automatic open thashe!`);
    return;
  }

  if (typeof dailyQuizData === 'undefined' || !dailyQuizData[day] || dailyQuizData[day].length === 0) {
    alert(`Day ${day} na questions haju upload nathi thaya!`);
    return;
  }

  dailyState = {
    day: day,
    qIndex: 0,
    rightIndexes: [],
    questions: dailyQuizData[day]
  };
  renderDailyQuestion();
}

function renderDailyQuestion() {
  const modal = document.getElementById('dailyModal');
  const qObj = dailyState.questions[dailyState.qIndex];

  let optsHtml = qObj.options.map((opt, idx) => `
    <div onclick="answerDailyQ(${idx})"
      style="padding:12px; margin:8px 0; background:#1e293b; border:1px solid #475569; border-radius:10px; cursor:pointer; font-size:14px;">
      <b>${['A','B','C','D'][idx]}.</b> ${opt}
    </div>
  `).join('');

  modal.innerHTML = `
    <div style="max-width:420px; margin:0 auto;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button onclick="openDailyAttendance()" style="background:#1e293b; color:#38bdf8; border:1px solid #38bdf8; padding:5px 10px; border-radius:8px; cursor:pointer;">← Back</button>
        <span style="color:#facc15; font-weight:bold;">Day ${dailyState.day} | Q ${dailyState.qIndex + 1}/${dailyState.questions.length}</span>
      </div>

      <div style="background:#1e293b; border:1px solid #38bdf8; border-radius:12px; padding:16px; font-size:15px; line-height:1.5; margin-bottom:14px;">
        ${qObj.q}
      </div>

      ${optsHtml}
    </div>
  `;
}

function answerDailyQ(selectedIdx) {
  const qObj = dailyState.questions[dailyState.qIndex];
  if (selectedIdx === qObj.ans) {
    dailyState.rightIndexes.push(dailyState.qIndex);
  }

  if (dailyState.qIndex + 1 < dailyState.questions.length) {
    dailyState.qIndex++;
    renderDailyQuestion();
  } else {
    finishDailyQuiz();
  }
}

function finishDailyQuiz() {
  const data = getDailyData();
  const year = typeof DAILY_YEAR !== 'undefined' ? DAILY_YEAR : 2027;
  const month = typeof DAILY_MONTH !== 'undefined' ? DAILY_MONTH : 1;
  const monthKey = `${year}-${month}`;
  const day = dailyState.day;

  if (!data.earnedByDay[monthKey]) data.earnedByDay[monthKey] = {};
  if (!data.earnedByDay[monthKey][day]) data.earnedByDay[monthKey][day] = [];

  const alreadyEarned = data.earnedByDay[monthKey][day];
  let newCorrectCount = 0;

  dailyState.rightIndexes.forEach(idx => {
    if (!alreadyEarned.includes(idx)) {
      alreadyEarned.push(idx);
      newCorrectCount++;
    }
  });

  const newCoins = newCorrectCount * 2;
  if (newCoins > 0 && typeof coins !== 'undefined') {
    coins += newCoins;
    if (typeof saveEconomy === 'function') saveEconomy();
    if (typeof ui === 'function') ui();
  }

  // Continuous daily streak (works across months)
  const todayStart = new Date(); todayStart.setHours(0, 0, 0, 0);
  const todayStr = todayStart.toDateString();

  if (data.lastCompletedDate !== todayStr) {
    if (data.lastCompletedDate) {
      const lastStart = new Date(data.lastCompletedDate); lastStart.setHours(0, 0, 0, 0);
      const diffDays = Math.round((todayStart - lastStart) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        data.streak += 1;
      } else {
        data.streak = 1;
      }
    } else {
      data.streak = 1;
    }
    data.lastCompletedDate = todayStr;
  }

  saveDailyData(data);

  const totalEarnedThisDay = alreadyEarned.length * 2;
  const maxCoins = dailyState.questions.length * 2;

  let msg = `Day ${day} Complete!\nScore: ${dailyState.rightIndexes.length} / ${dailyState.questions.length}`;
  if (newCoins > 0) {
    msg += `\n🎉 +${newCoins} New Coins mali gaya!`;
  } else if (totalEarnedThisDay >= maxCoins) {
    msg += `\n✅ Aa day na badha ${maxCoins} Coins already mali gaya che (Practice Mode).`;
  } else {
    msg += `\nℹ️ Koi nava question sacha na padya (+0 Coins).`;
  }
  msg += `\nTotal Earned (Day ${day}): ${totalEarnedThisDay}/${maxCoins} Coins`;

  alert(msg);
  openDailyAttendance();
}
