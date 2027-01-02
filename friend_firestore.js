
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  runTransaction,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  FRIEND_MODES,
  createMatchPayload
} from "./friend_mode.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAytxNhUuV0E5_y9qi7ubbuKZvX82nid4g",
  authDomain: "medvaid.firebaseapp.com",
  projectId: "medvaid",
  storageBucket: "medvaid.firebasestorage.app",
  messagingSenderId: "1047873063498",
  appId: "1:1047873063498:web:6c9b48a2f8952c00b0b4b3"
};

const app = getApps().length
  ? getApps()[0]
  : initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);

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
  if (!auth.currentUser || auth.currentUser.uid !== uid) {
    throw new Error("Please login first.");
  }

  if (!questionBank.length) {
    throw new Error("Question bank is empty.");
  }

  const cfg = FRIEND_MODES[mode] || FRIEND_MODES["1v1"];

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

  const roomRef = doc(db, "rooms", code);

  await setDoc(roomRef, {
    code,
    ownerUid: uid,
    mode,
    teamSize: cfg.teamSize,
    maxPlayers: cfg.teamSize * 2,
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
  });

  return code;
}

// JOIN ROOM
export async function joinFriendRoom({ code, uid, name }) {
  if (!auth.currentUser || auth.currentUser.uid !== uid) {
    throw new Error("Please login first.");
  }

  const roomRef = doc(db, "rooms", code);

  const result = await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(roomRef);

    if (!snap.exists()) {
      throw new Error("Room not found.");
    }

    const room = snap.data();

    if (room.status !== "waiting") {
      throw new Error("Room already started.");
    }

    const teamSize = room.teamSize || 1;
    const teamA = room.teams?.A?.members || {};
    const teamB = room.teams?.B?.members || {};

    if (teamA[uid] || teamB[uid]) {
      return room;
    }

    let team = "";

    if (Object.keys(teamA).length < teamSize) {
      team = "A";
    } else if (Object.keys(teamB).length < teamSize) {
      team = "B";
    } else {
      throw new Error("Room is full.");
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

    transaction.update(roomRef, {
      teams: room.teams,
      status: room.status,
      startedAt: room.startedAt
    });

    return room;
  });

  return result;
}

// LIVE ROOM LISTENER
export function watchFriendRoom(code, callback) {
  const roomRef = doc(db, "rooms", code);

  return onSnapshot(roomRef, (snapshot) => {
    if (snapshot.exists()) {
      callback({
        id: snapshot.id,
        ...snapshot.data()
      });
    }
  });
}
