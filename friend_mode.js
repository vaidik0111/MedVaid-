import { pickFriendQuestions, markQuestionsUsed } from "./friend_questions.js";

export const FRIEND_MODES = {
  "1v1": { label: "1 vs 1", teamSize: 1, rule: "solo" },
  "2v2": { label: "2 vs 2", teamSize: 2, rule: "first" }, // "latest" કરશો તો teammate નો override final થશે
  "4v4": { label: "4 vs 4", teamSize: 4, rule: "majority" },
};

export function createMatchPayload({
  mode = "1v1",
  subject = null,
  questionBank = [],
  count = 10,
  excludeIds = [],
}) {
  const cfg = FRIEND_MODES[mode] || FRIEND_MODES["1v1"];
  const questions = pickFriendQuestions({
    questionBank,
    count,
    subject,
    excludeIds,
  });

  const questionIds = questions.map((q) => q.id);
  markQuestionsUsed(questionIds);

  return {
    mode,
    teamSize: cfg.teamSize,
    count: questions.length,
    questionIds,
    questions,
  };
}

export function resolveTeamVote({ teamSize, votesByUid = {}, rule = "first" }) {
  const entries = Object.entries(votesByUid)
    .map(([uid, v]) => ({ uid, option: v.option, ts: v.ts ?? 0 }))
    .sort((a, b) => a.ts - b.ts);

  if (!entries.length) return { finalOption: null, votesByUid };

  if (teamSize === 1) {
    return { finalOption: entries[0].option, votesByUid };
  }

  if (teamSize === 2) {
    const chosen = rule === "latest" ? entries[entries.length - 1] : entries[0];
    return { finalOption: chosen.option, votesByUid };
  }

  // 4 vs 4: Majority vote; tie પડે તો સૌથી પહેલો vote
  const tally = new Map();
  const firstTs = new Map();

  for (const e of entries) {
    tally.set(e.option, (tally.get(e.option) || 0) + 1);
    if (!firstTs.has(e.option)) firstTs.set(e.option, e.ts);
  }

  const [finalOption] = [...tally.entries()].sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return firstTs.get(a[0]) - firstTs.get(b[0]);
  })[0];

  return { finalOption, votesByUid };
}

export function decideWinner(teamA, teamB) {
  if (teamA.score !== teamB.score) {
    return teamA.score > teamB.score ? "A" : "B";
  }
  const tA = teamA.submittedAt ?? Number.MAX_SAFE_INTEGER;
  const tB = teamB.submittedAt ?? Number.MAX_SAFE_INTEGER;
  if (tA !== tB) return tA < tB ? "A" : "B";
  return "DRAW";
}
