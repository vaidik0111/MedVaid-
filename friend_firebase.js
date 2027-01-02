
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getDatabase,
  ref,
  set,
  get,
  update,
  onValue,
  runTransaction
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import {
  FRIEND_MODES,
  createMatchPayload
} from "./friend_mode.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAytxNhUuV0E5_y9qi7ubbuKZvX82nid4g",
  authDomain: "medvaid.firebaseapp.com",
  databaseURL: "https://medvaid-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "medvaid",
  storageBucket: "medvaid.firebasestorage.app",
  messagingSenderId: "1047873063498",
  appId: "1:1047873063498:web:6c9b48a2f8952c00b0b4b3",
  measurementId: "G-E0GWVE6M5T"
};

const app = getApps().length
  ? getApps()[0]
  : initializeApp(firebaseConfig);

export const db = getDatabase(app);
export const auth = getAuth(app);

export async function ensureGuestLogin() {
  if (!auth.currentUser) {
    await signInAnonymously(auth);
  }
  return auth.currentUser;
}

// CREATE ROOM
export async function createFriendRoom({
  code,
  mode,
  uid,
  name,
  questionBank = [],
  subject = null,
  excludeIds = []
}) {
  if (!questionBank.length) {
    throw new Error("Question bank is empty.");
  }

  const cfg = FRIEND_MODES[mode] || FRIEND_MODES["1v1"];
  const teamSize = cfg.teamSize;

  const match = createMatchPayload({
    mode,
    subject,
    questionBank,
    count: 10,
    excludeIds
  });

  if (match.questions.length !== 10) {
    throw new Error("Not enough questions available.");
  }

  const roomRef = ref(db, "rooms/" + code);

  const result = await runTransaction(roomRef, (current) => {
    if (current !== null) return;

    return {
      code,
      mode,
      teamSize,
      maxPlayers: teamSize * 2,
      status: "waiting",
      createdAt: Date.now(),
      startedAt: null,
      questionIds: match.questionIds,
      questions: match.questions,
      perQuestionSec: 60,

      teams: {
        A: {
          score: 0,
          submittedAt: null,
          members: {
            [uid]: {
              name,
              personalScore: 0
            }
          }
        },

        B: {
          score: 0,
          submittedAt: null,
          members: {}
        }
      },

      votes: {}
    };
  });

  if (!result.committed) {
    throw new Error("Room code already exists. Create again.");
  }

  return result.snapshot.val();
}

// JOIN ROOM
export async function joinFriendRoom({ code, uid, name }) {
  const roomRef = ref(db, "rooms/" + code);

  const result = await runTransaction(roomRef, (room) => {
    if (!room) return;

    const teamSize = room.teamSize || 1;

    const teamA = room.teams?.A?.members || {};
    const teamB = room.teams?.B?.members || {};

    const alreadyA = Boolean(teamA[uid]);
    const alreadyB = Boolean(teamB[uid]);

    if (alreadyA || alreadyB) return room;

    if (room.status !== "waiting") return;

    let team;

    if (Object.keys(teamA).length < teamSize) {
      team = "A";
    } else if (Object.keys(teamB).length < teamSize) {
      team = "B";
    } else {
      return;
    }

    room.teams[team].members[uid] = {
      name,
      personalScore: 0
    };

    const countA = Object.keys(room.teams.A.members).length;
    const countB = Object.keys(room.teams.B.members).length;

    if (countA === teamSize && countB === teamSize) {
      room.status = "active";
      room.startedAt = Date.now();
    }

    return room;
  });

  if (!result.committed) {
    throw new Error("Room not found, full, or already started.");
  }

  const room = result.snapshot.val();

  const team = room.teams.A.members?.[uid]
    ? "A"
    : "B";

  return { team, room };
}

// LIVE ROOM LISTENER
export function watchFriendRoom(code, callback) {
  const roomRef = ref(db, "rooms/" + code);

  return onValue(roomRef, (snapshot) => {
    if (snapshot.exists()) {
      callback({
        id: snapshot.key,
        ...snapshot.val()
      });
    }
  });
}

// SUBMIT TEAM VOTE
export async function submitFriendVote({
  code,
  qIndex,
  team,
  uid,
  option
}) {
  const voteRef = ref(
    db,
    `rooms/${code}/votes/q_${qIndex}/${team}/${uid}`
  );

  await set(voteRef, {
    option,
    ts: Date.now()
  });
}

// FINALIZE MATCH
export async function finalizeFriendMatch({
  code,
  room,
  uid,
  personalScore,
  teamScore
}) {
  const team = room.teams?.A?.members?.[uid] ? "A" : "B";

  const updates = {};

  updates[`rooms/${code}/teams/${team}/members/${uid}/personalScore`] =
    personalScore;

  updates[`rooms/${code}/teams/${team}/score`] = teamScore;

  updates[`rooms/${code}/teams/${team}/submittedAt`] = Date.now();

  await update(ref(db), updates);
}
