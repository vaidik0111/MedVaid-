import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  runTransaction,
  deleteField,
  onSnapshot,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { FRIEND_MODES, createMatchPayload } from "./friend_mode.js";

// તમારા Firebase config સાથે બદલો
const firebaseConfig = {
  apiKey: "AIzaSyAytxNhUuV0ES_y9qi7ubbuK...", // screenshot માંથી આખું key જોઈને copy કરજો
  authDomain: "medvaid.firebaseapp.com",
  projectId: "medvaid",
  storageBucket: "medvaid.firebasestorage.app", // અથવા "medvaid.appspot.com" (તમારા config મુજબ)
  messagingSenderId: "1047673063498",
  appId: "1:1047673063498:web:6c9b48a2f89...", // screenshot માંથી આખું appId જોઈને copy કરજો
  measurementId: "G-E0GWVE6M5T"
};


const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const db = getFirestore(app);

export async function createFriendRoom({ code, mode, uid, name, questionBank = [], subject = null, excludeIds = [] }) {
  const cfg = FRIEND_MODES[mode] || FRIEND_MODES["1v1"];
  const maxPlayers = cfg.teamSize * 2;
  const match = createMatchPayload({ mode, subject, questionBank, count: 10, excludeIds });

  const roomRef = doc(db, "rooms", code);
  await setDoc(roomRef, {
    code,
    mode,
    teamSize: cfg.teamSize,
    maxPlayers,
    status: "lobby",
    createdAt: serverTimestamp(),
    startedAt: null,
    questionIds: match.questionIds,
    questions: match.questions, // MVP માટે; પાછળથી server/rules hygiene રાખવી
    perQuestionSec: 60,
    teams: {
      A: { score: 0, submittedAt: null, members: { [uid]: { name, personalScore: 0 } } },
      B: { score: 0, submittedAt: null, members: {} },
    },
    votes: {},
  });

  return roomRef;
}

export async function joinFriendRoom({ code, uid, name }) {
  const roomRef = doc(db, "rooms", code);
  const snap = await getDoc(roomRef);
  if (!snap.exists()) throw new Error("Room code મળ્યો નથી.");

  const data = snap.data();
  const teamSize = data.teamSize || 1;
  const teamA = data.teams?.A?.members || {};
  const teamB = data.teams?.B?.members || {};

  const alreadyInA = Boolean(teamA[uid]);
  const alreadyInB = Boolean(teamB[uid]);

  let assignedTeam = alreadyInA ? "A" : alreadyInB ? "B" : null;
  if (!assignedTeam) {
    if (Object.keys(teamA).length < teamSize) assignedTeam = "A";
    else if (Object.keys(teamB).length < teamSize) assignedTeam = "B";
    else throw new Error("Room full થઈ ગયો છે.");
  }

  const updates = {
    [`teams.${assignedTeam}.members.${uid}`]: { name, personalScore: 0 },
  };

  const countA = Object.keys(teamA).length + (assignedTeam === "A" && !alreadyInA ? 1 : 0);
  const countB = Object.keys(teamB).length + (assignedTeam === "B" && !alreadyInB ? 1 : 0);

  if (countA === teamSize && countB === teamSize && data.status === "waiting") {
    updates.status = "active";
    updates.startedAt = serverTimestamp();
  }

  await updateDoc(roomRef, updates);
  return { team: assignedTeam, room: data };
}

export function watchFriendRoom(code, callback) {
  return onSnapshot(doc(db, "rooms", code), (snap) => {
    if (snap.exists()) callback({ id: snap.id, ...snap.data() });
  });
}
export async function submitFriendVote({ code, qIndex, team, uid, option }) {
  const roomRef = doc(db, "rooms", code);
  await updateDoc(roomRef, {
    [`votes.q_${qIndex}.${team}.${uid}`]: { option, ts: Date.now() },
  });
}

export async function finalizeFriendMatch({ code, room, uid, personalScore, teamScore }) {
  const roomRef = doc(db, "rooms", code);
  const team = Object.keys(room.teams?.A?.members || {}).includes(uid) ? "A" : "B";
  const otherTeam = team === "A" ? "B" : "A";
  const updates = {
    [`teams.${team}.members.${uid}.personalScore`]: personalScore,
    [`teams.${team}.score`]: teamScore,
    [`teams.${team}.submittedAt`]: serverTimestamp(),
  };
  if (room.teams?.[otherTeam]?.submittedAt) {
    updates.status = "finished";
  }
  await updateDoc(roomRef, updates);
  
}
export async function moveFriendPlayer(code, hostUid, targetUid, targetSlot) {
  const roomRef = doc(db, "rooms", code);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(roomRef);
    if (!snap.exists()) return;
    const data = snap.data();
    if (data.hostId !== hostUid) return;

    const teamsize = data.teamsize || 1;
    const teams = data.teams || { A: { members: {} }, B: { members: {} } };
    const A = { ...(teams.A?.members || {}) };
    const B = { ...(teams.B?.members || {}) };
    const extra = { ...(data.extra || {}) };

    let playerObj = null;
    if (A[targetUid]) {
      playerObj = A[targetUid];
      delete A[targetUid];
    } else if (B[targetUid]) {
      playerObj = B[targetUid];
      delete B[targetUid];
    } else if (extra[targetUid]) {
      playerObj = extra[targetUid];
      delete extra[targetUid];
    }
    if (!playerObj) return;

    if (targetSlot === "A" && Object.keys(A).length < teamsize) {
      A[targetUid] = playerObj;
    } else if (targetSlot === "B" && Object.keys(B).length < teamsize) {
      B[targetUid] = playerObj;
    } else {
      extra[targetUid] = playerObj;
    }

    tx.update(roomRef, {
      "teams.A.members": A,
      "teams.B.members": B,
      extra
    });
  });
}

export async function leaveExtraToFriendMode(code, uid) {
  const roomRef = doc(db, "rooms", code);
  await updateDoc(roomRef, {
    [`extra.${uid}`]: deleteField(),
    [`teams.A.members.${uid}`]: deleteField(),
    [`teams.B.members.${uid}`]: deleteField()
  });
}

export async function startFriendMatch(code, hostUid) {
  const roomRef = doc(db, "rooms", code);
  const snap = await getDoc(roomRef);
  if (!snap.exists()) return false;
  const data = snap.data();
  if (data.hostId !== hostUid) return false;

  const size = data.teamsize || 1;
  const countA = Object.keys(data.teams?.A?.members || {}).length;
  const countB = Object.keys(data.teams?.B?.members || {}).length;
  if (countA !== size || countB !== size) return false;

  await updateDoc(roomRef, {
    status: "active",
    startedAt: serverTimestamp()
  });
  return true;
}
