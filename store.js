window.WQ = window.WQ || {};
(function (WQ) {
const { WORDS, CHAPTERS, BADGES } = WQ;

const STORAGE_KEY = 'wordquest6_state_v1';
const SRS_INTERVALS_DAYS = [1, 3, 7, 14];

function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function addDaysStr(baseStr, days) {
  const d = new Date(baseStr + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const DEFAULT_STATE = {
  onboarded: false,
  recommendedLevel: 'basic',
  dailyGoal: 10,
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  studyHistory: {}, // { 'YYYY-MM-DD': count }
  // wordProgress: { [wordId]: { stage: 0..4, nextReview: 'YYYY-MM-DD', wrongCount: 0, bookmarked: false, mastered: false } }
  wordProgress: {},
  completedChapters: [],
  unlockedBadges: [],
  autoPlayAudio: true
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(DEFAULT_STATE), ...parsed };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetState() {
  localStorage.removeItem(STORAGE_KEY);
  return structuredClone(DEFAULT_STATE);
}

function getLevelInfo(xp) {
  const level = Math.floor(xp / 100) + 1;
  const currentXp = xp % 100;
  return { level, currentXp, nextLevelXp: 100 };
}

function recordWordResult(state, wordId, isCorrect) {
  const today = getTodayStr();
  const prev = state.wordProgress[wordId] || {
    stage: 0,
    nextReview: today,
    wrongCount: 0,
    bookmarked: false,
    mastered: false
  };

  let nextStage = prev.stage;
  let wrongCount = prev.wrongCount;

  if (isCorrect) {
    nextStage = Math.min(SRS_INTERVALS_DAYS.length, prev.stage + 1);
  } else {
    nextStage = 0;
    wrongCount += 1;
  }

  const intervalDays = isCorrect ? SRS_INTERVALS_DAYS[Math.max(0, nextStage - 1)] : 0;
  const nextReview = intervalDays === 0 ? today : addDaysStr(today, intervalDays);

  state.wordProgress[wordId] = {
    ...prev,
    stage: nextStage,
    nextReview,
    wrongCount,
    mastered: isCorrect && nextStage >= 1
  };
}

function addStudySessionRewards(state, { wordsCount, xpEarned, chapterId, perfectQuiz }) {
  const today = getTodayStr();

  // 연속 학습일(Streak) 갱신
  if (state.lastStudyDate !== today) {
    if (state.lastStudyDate === addDaysStr(today, -1)) {
      state.streak += 1;
    } else {
      state.streak = 1;
    }
    state.lastStudyDate = today;
  }

  state.xp += xpEarned;
  state.studyHistory[today] = (state.studyHistory[today] || 0) + wordsCount;

  if (chapterId && !state.completedChapters.includes(chapterId)) {
    state.completedChapters.push(chapterId);
  }

  // 뱃지 체크
  const newlyUnlocked = [];
  const unlock = (id) => {
    if (!state.unlockedBadges.includes(id)) {
      state.unlockedBadges.push(id);
      const badge = BADGES.find((b) => b.id === id);
      if (badge) newlyUnlocked.push(badge);
    }
  };

  if (Object.keys(state.wordProgress).length >= 1) unlock('first_step');
  if (state.streak >= 3) unlock('streak_3');
  if (getMasteredCount(state) >= 20) unlock('words_20');
  if (perfectQuiz) unlock('perfect_quiz');

  const bridgeChapters = CHAPTERS.filter((c) => c.level === 'bridge').map((c) => c.id);
  if (bridgeChapters.some((id) => state.completedChapters.includes(id))) {
    unlock('bridge_ready');
  }

  saveState(state);
  return newlyUnlocked;
}

function toggleBookmark(state, wordId) {
  const today = getTodayStr();
  const prev = state.wordProgress[wordId] || {
    stage: 0,
    nextReview: today,
    wrongCount: 0,
    bookmarked: false,
    mastered: false
  };
  state.wordProgress[wordId] = { ...prev, bookmarked: !prev.bookmarked };
  saveState(state);
  return state.wordProgress[wordId].bookmarked;
}

function getDueReviewWords(state) {
  const today = getTodayStr();
  return WORDS.filter((w) => {
    const p = state.wordProgress[w.id];
    return p && p.nextReview <= today;
  });
}

function getWrongWords(state) {
  return WORDS.filter((w) => (state.wordProgress[w.id]?.wrongCount || 0) > 0).sort(
    (a, b) => (state.wordProgress[b.id]?.wrongCount || 0) - (state.wordProgress[a.id]?.wrongCount || 0)
  );
}

function getMasteredCount(state) {
  return Object.values(state.wordProgress).filter((p) => p.mastered).length;
}

function getTodayStudiedCount(state) {
  return state.studyHistory[getTodayStr()] || 0;
}

function getChapterProgress(state, chapterId) {
  const chapterWords = WORDS.filter((w) => w.chapterId === chapterId);
  const done = chapterWords.filter((w) => state.wordProgress[w.id]?.mastered).length;
  return {
    done,
    total: chapterWords.length,
    percent: chapterWords.length ? Math.round((done / chapterWords.length) * 100) : 0
  };
}

Object.assign(WQ, {
  loadState,
  saveState,
  resetState,
  getLevelInfo,
  recordWordResult,
  addStudySessionRewards,
  toggleBookmark,
  getDueReviewWords,
  getWrongWords,
  getMasteredCount,
  getTodayStudiedCount,
  getChapterProgress
});
})(window.WQ);
