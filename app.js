const {
  CHAPTERS,
  WORDS,
  BADGES,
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
  getChapterProgress,
  speakWord
} = window.WQ;

let state = loadState();
let currentTab = 'home';
let deckFilter = 'all';
let reviewFilter = 'wrong';
let searchQuery = '';

// Active learning session state
let session = null;
let speedTimerId = null;

const mainEl = document.getElementById('main-content');
const playerOverlay = document.getElementById('player-overlay');
const playerStage = document.getElementById('player-stage');
const playerStepBadge = document.getElementById('player-step-badge');
const playerProgressFill = document.getElementById('player-progress-fill');
const playerCounter = document.getElementById('player-counter');
const onboardingOverlay = document.getElementById('onboarding-overlay');
const onboardingStage = document.getElementById('onboarding-stage');

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toast._tid);
  toast._tid = setTimeout(() => toast.classList.add('hidden'), 2600);
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function updateHeader() {
  const { level } = getLevelInfo(state.xp);
  document.getElementById('hdr-streak').textContent = `${state.streak}일`;
  document.getElementById('hdr-level').textContent = `Lv.${level}`;
}

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  render();
}

function render() {
  updateHeader();
  if (currentTab === 'home') renderHome();
  else if (currentTab === 'decks') renderDecks();
  else if (currentTab === 'review') renderReview();
  else if (currentTab === 'report') renderReport();
}

// ==================== HOME VIEW ====================
function renderHome() {
  const dueWords = getDueReviewWords(state);
  const todayCount = getTodayStudiedCount(state);
  const goalPct = Math.min(100, Math.round((todayCount / state.dailyGoal) * 100));
  const masteredCount = getMasteredCount(state);

  // 추천 챕터 찾기 (완료 안 된 챕터 중 추천 레벨 우선)
  const nextChapter =
    CHAPTERS.find((c) => c.level === state.recommendedLevel && getChapterProgress(state, c.id).percent < 100) ||
    CHAPTERS.find((c) => getChapterProgress(state, c.id).percent < 100) ||
    CHAPTERS[0];
  const nextProg = getChapterProgress(state, nextChapter.id);

  mainEl.innerHTML = `
    <section class="card hero-card">
      <div class="section-title">
        <span>🎯 오늘의 퀘스트</span>
        <span class="badge badge-${state.recommendedLevel}">${todayCount} / ${state.dailyGoal} 단어</span>
      </div>
      <p class="muted" style="margin-bottom: 12px;">
        ${goalPct >= 100 ? '오늘 목표를 달성했어요! 멋져요 🎉' : '하루 10분, 게임처럼 영단어를 정복해 보세요.'}
      </p>
      <div class="progress-bar" style="margin-bottom: 16px;">
        <div class="progress-fill" style="width: ${goalPct}%"></div>
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-primary" id="btn-start-recommended" style="flex:1; min-width:180px;">
          ${nextChapter.icon} ${nextChapter.title} 시작 (${nextProg.done}/${nextProg.total})
        </button>
        ${
          dueWords.length > 0
            ? `<button class="btn btn-success" id="btn-start-srs" style="flex:1; min-width:160px;">
                🔄 오늘의 복습 (${dueWords.length}단어)
              </button>`
            : ''
        }
      </div>
    </section>

    <section class="stats-grid">
      <div class="stat-box">
        <div class="stat-val">${masteredCount}</div>
        <div class="stat-lbl">암기 완료 단어</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${state.xp} XP</div>
        <div class="stat-lbl">누적 경험치</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${state.unlockedBadges.length}/${BADGES.length}</div>
        <div class="stat-lbl">획득 뱃지</div>
      </div>
    </section>

    <section class="card">
      <div class="section-title">
        <span>📚 추천 챕터</span>
        <button class="muted" id="btn-go-decks" style="font-size:13px;">전체 보기 →</button>
      </div>
      <div class="grid-2">
        ${CHAPTERS.slice(0, 4)
          .map((ch) => renderChapterCardHTML(ch))
          .join('')}
      </div>
    </section>
  `;

  document.getElementById('btn-start-recommended')?.addEventListener('click', () => {
    startChapterSession(nextChapter.id);
  });
  document.getElementById('btn-start-srs')?.addEventListener('click', () => {
    startCustomSession(dueWords.slice(0, 10), '오늘의 스마트 복습', null, true);
  });
  document.getElementById('btn-go-decks')?.addEventListener('click', () => switchTab('decks'));
  bindChapterCardEvents();
}

function renderChapterCardHTML(ch) {
  const prog = getChapterProgress(state, ch.id);
  return `
    <div class="deck-card">
      <div class="deck-top">
        <div class="deck-icon">${ch.icon}</div>
        <div style="flex:1;">
          <span class="badge badge-${ch.level}">${ch.levelLabel}</span>
          <h3 style="font-size:16px; margin-top:4px;">${ch.title}</h3>
        </div>
      </div>
      <p class="muted" style="font-size:13px;">${ch.description}</p>
      <div>
        <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:6px;" class="muted">
          <span>진도율</span>
          <span>${prog.done}/${prog.total} (${prog.percent}%)</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${prog.percent}%"></div>
        </div>
      </div>
      <button class="btn btn-secondary btn-full start-chapter-btn" data-chapter="${ch.id}">
        ${prog.percent === 100 ? '다시 복습하기' : '학습 시작'}
      </button>
    </div>
  `;
}

function bindChapterCardEvents() {
  document.querySelectorAll('.start-chapter-btn').forEach((btn) => {
    btn.addEventListener('click', () => startChapterSession(btn.dataset.chapter));
  });
}

// ==================== DECKS VIEW ====================
function renderDecks() {
  const filtered =
    deckFilter === 'all' ? CHAPTERS : CHAPTERS.filter((c) => c.level === deckFilter);

  mainEl.innerHTML = `
    <div class="section-title" style="margin-bottom:0;">
      <span>📚 전체 단어장 (총 ${WORDS.length}단어)</span>
    </div>
    <div class="filter-tabs">
      <button class="filter-tab ${deckFilter === 'all' ? 'active' : ''}" data-filter="all">전체</button>
      <button class="filter-tab ${deckFilter === 'basic' ? 'active' : ''}" data-filter="basic">초등 기초</button>
      <button class="filter-tab ${deckFilter === 'core' ? 'active' : ''}" data-filter="core">초등 핵심</button>
      <button class="filter-tab ${deckFilter === 'bridge' ? 'active' : ''}" data-filter="bridge">예비 중1</button>
    </div>
    <div class="grid-2">
      ${filtered.map((ch) => renderChapterCardHTML(ch)).join('')}
    </div>
  `;

  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      deckFilter = tab.dataset.filter;
      renderDecks();
    });
  });
  bindChapterCardEvents();
}

// ==================== REVIEW / DICTIONARY VIEW ====================
function renderReview() {
  const wrongWords = getWrongWords(state);
  const bookmarkedWords = WORDS.filter((w) => state.wordProgress[w.id]?.bookmarked);

  let list = WORDS;
  if (reviewFilter === 'wrong') list = wrongWords;
  else if (reviewFilter === 'bookmark') list = bookmarkedWords;

  if (searchQuery.trim()) {
    const q = searchQuery.trim().toLowerCase();
    list = list.filter(
      (w) => w.word.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q)
    );
  }

  mainEl.innerHTML = `
    <div class="section-title" style="margin-bottom:0;">
      <span>📝 오답노트 & 단어 사전</span>
      ${
        wrongWords.length > 0
          ? `<button class="btn btn-primary" id="btn-review-wrong" style="min-height:36px; font-size:13px; padding:0 12px;">
              오답 집중 복습 (${Math.min(10, wrongWords.length)})
            </button>`
          : ''
      }
    </div>

    <input
      type="search"
      id="word-search"
      class="search-input"
      placeholder="영단어 또는 뜻 검색..."
      value="${searchQuery}"
    />

    <div class="filter-tabs">
      <button class="filter-tab ${reviewFilter === 'wrong' ? 'active' : ''}" data-rfilter="wrong">
        오답노트 (${wrongWords.length})
      </button>
      <button class="filter-tab ${reviewFilter === 'bookmark' ? 'active' : ''}" data-rfilter="bookmark">
        북마크 (${bookmarkedWords.length})
      </button>
      <button class="filter-tab ${reviewFilter === 'all' ? 'active' : ''}" data-rfilter="all">
        전체 단어 (${WORDS.length})
      </button>
    </div>

    <div class="word-list">
      ${
        list.length === 0
          ? `<div class="card muted" style="text-align:center; padding:32px;">표시할 단어가 없습니다.</div>`
          : list
              .map((w) => {
                const prog = state.wordProgress[w.id];
                const isBm = prog?.bookmarked;
                const wrongs = prog?.wrongCount || 0;
                return `
                  <div class="word-row">
                    <div class="word-row-left">
                      <span style="font-size:24px;">${w.icon}</span>
                      <div>
                        <div style="font-weight:800; font-size:16px;">
                          ${w.word}
                          <span class="muted" style="font-size:12px; font-weight:500;">(${w.pos})</span>
                          ${wrongs > 0 ? `<span class="badge" style="background:var(--danger-soft); color:var(--danger); margin-left:4px;">오답 ${wrongs}</span>` : ''}
                        </div>
                        <div class="muted" style="font-size:13px;">${w.meaning}</div>
                      </div>
                    </div>
                    <div style="display:flex; gap:6px;">
                      <button class="icon-btn speak-btn" data-word="${w.word}" title="발음 듣기">🔊</button>
                      <button class="icon-btn bm-btn" data-id="${w.id}" title="북마크">
                        ${isBm ? '⭐' : '☆'}
                      </button>
                    </div>
                  </div>
                `;
              })
              .join('')
      }
    </div>
  `;

  document.getElementById('word-search')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderReview();
    const input = document.getElementById('word-search');
    if (input) {
      input.focus();
      input.setSelectionRange(searchQuery.length, searchQuery.length);
    }
  });

  document.querySelectorAll('[data-rfilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      reviewFilter = btn.dataset.rfilter;
      renderReview();
    });
  });

  document.getElementById('btn-review-wrong')?.addEventListener('click', () => {
    startCustomSession(wrongWords.slice(0, 10), '오답 집중 복습', null, true);
  });

  document.querySelectorAll('.speak-btn').forEach((btn) => {
    btn.addEventListener('click', () => speakWord(btn.dataset.word));
  });

  document.querySelectorAll('.bm-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleBookmark(state, btn.dataset.id);
      renderReview();
    });
  });
}

// ==================== REPORT VIEW ====================
function renderReport() {
  const { level, currentXp, nextLevelXp } = getLevelInfo(state.xp);
  const mastered = getMasteredCount(state);

  // 최근 7일 캘린더
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const label = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
    const count = state.studyHistory[key] || 0;
    days.push({ label, count });
  }

  mainEl.innerHTML = `
    <section class="card">
      <div class="section-title">
        <span>👤 내 학습 리포트</span>
        <button class="btn btn-secondary" id="btn-share-parent" style="min-height:36px; font-size:13px; padding:0 12px;">
          학부모 공유용 복사 📋
        </button>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <strong>레벨 ${level}</strong>
        <span class="muted">${currentXp} / ${nextLevelXp} XP</span>
      </div>
      <div class="progress-bar" style="margin-bottom:16px;">
        <div class="progress-fill" style="width:${currentXp}%"></div>
      </div>
      <div class="stats-grid">
        <div class="stat-box">
          <div class="stat-val">${state.streak}일</div>
          <div class="stat-lbl">연속 학습</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${mastered}/${WORDS.length}</div>
          <div class="stat-lbl">전체 진도</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${state.completedChapters.length}/${CHAPTERS.length}</div>
          <div class="stat-lbl">완료 챕터</div>
        </div>
      </div>
    </section>

    <section class="card">
      <div class="section-title"><span>📅 최근 7일 학습 현황</span></div>
      <div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:8px; text-align:center;">
        ${days
          .map(
            (d) => `
          <div style="background:var(--bg); padding:10px 4px; border-radius:12px; border:1px solid ${
            d.count > 0 ? 'var(--success)' : 'var(--border)'
          };">
            <div class="muted" style="font-size:12px;">${d.label}</div>
            <div style="font-size:16px; margin:4px 0;">${d.count > 0 ? '✅' : '·'}</div>
            <div style="font-size:11px; font-weight:700;">${d.count}개</div>
          </div>
        `
          )
          .join('')}
      </div>
    </section>

    <section class="card">
      <div class="section-title"><span>🏅 획득 뱃지</span></div>
      <div class="badge-grid">
        ${BADGES.map((b) => {
          const unlocked = state.unlockedBadges.includes(b.id);
          return `
            <div class="badge-card ${unlocked ? 'unlocked' : ''}">
              <div style="font-size:32px; margin-bottom:6px;">${b.icon}</div>
              <div style="font-size:14px; font-weight:700;">${b.name}</div>
              <div class="muted" style="font-size:12px; margin-top:2px;">${b.desc}</div>
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <section class="card">
      <div class="section-title"><span>⚙️ 학습 설정</span></div>
      <div style="display:flex; flex-direction:column; gap:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span>일일 목표 단어 수</span>
          <div style="display:flex; gap:6px;">
            ${[10, 20, 30]
              .map(
                (n) => `<button class="filter-tab ${state.dailyGoal === n ? 'active' : ''} goal-opt" data-goal="${n}">${n}개</button>`
              )
              .join('')}
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span>발음 자동 재생</span>
          <button class="filter-tab ${state.autoPlayAudio ? 'active' : ''}" id="btn-toggle-audio">
            ${state.autoPlayAudio ? '켜짐 🔊' : '꺼짐 🔇'}
          </button>
        </div>
        <div style="display:flex; gap:10px; margin-top:6px;">
          <button class="btn btn-secondary" id="btn-retake-test" style="flex:1;">레벨 테스트 다시 보기</button>
          <button class="btn btn-outline" id="btn-reset-data" style="color:var(--danger);">학습 기록 초기화</button>
        </div>
      </div>
    </section>
  `;

  document.getElementById('btn-share-parent')?.addEventListener('click', () => {
    const summary = `[워드퀘스트 6 주간 리포트]\n• 현재 레벨: Lv.${level} (${state.xp} XP)\n• 연속 학습일: ${state.streak}일\n• 암기 완료 단어: ${mastered}/${WORDS.length}개\n• 오늘 학습 단어: ${getTodayStudiedCount(state)}개`;
    navigator.clipboard?.writeText(summary).then(
      () => showToast('학부모 공유용 리포트가 복사되었습니다!'),
      () => showToast('복사에 실패했습니다.')
    );
  });

  document.querySelectorAll('.goal-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.dailyGoal = Number(btn.dataset.goal);
      saveState(state);
      renderReport();
      showToast(`일일 목표가 ${state.dailyGoal}단어로 변경되었습니다.`);
    });
  });

  document.getElementById('btn-toggle-audio')?.addEventListener('click', () => {
    state.autoPlayAudio = !state.autoPlayAudio;
    saveState(state);
    renderReport();
  });

  document.getElementById('btn-retake-test')?.addEventListener('click', () => {
    startOnboardingTest();
  });

  document.getElementById('btn-reset-data')?.addEventListener('click', () => {
    if (confirm('모든 학습 기록과 XP가 초기화됩니다. 계속할까요?')) {
      state = resetState();
      render();
      showToast('학습 기록이 초기화되었습니다.');
    }
  });
}

// ==================== 4-STEP LEARNING PLAYER ====================
function startChapterSession(chapterId) {
  const ch = CHAPTERS.find((c) => c.id === chapterId);
  const words = WORDS.filter((w) => w.chapterId === chapterId);
  startCustomSession(words, ch.title, chapterId, false);
}

function startCustomSession(words, title, chapterId = null, skipExposure = false) {
  if (!words.length) return;
  session = {
    title,
    chapterId,
    words: [...words],
    step: skipExposure ? 2 : 1, // 1:Exposure, 2:Recognition, 3:Spelling, 4:Speed Quiz
    queue: [...words],
    index: 0,
    mistakes: new Set(),
    correctCount: 0,
    totalAttempts: 0
  };
  playerOverlay.classList.remove('hidden');
  renderPlayerStep();
}

function closePlayer() {
  clearInterval(speedTimerId);
  session = null;
  playerOverlay.classList.add('hidden');
  render();
}

document.getElementById('player-close').addEventListener('click', closePlayer);

function renderPlayerStep() {
  clearInterval(speedTimerId);
  if (!session) return;

  const stepNames = {
    1: '1단계 · 보고 듣기',
    2: '2단계 · 의미 매칭',
    3: '3단계 · 스펠링 조합',
    4: '4단계 · 스피드 확인 퀴즈'
  };

  playerStepBadge.textContent = `${session.title} — ${stepNames[session.step]}`;
  const total = session.queue.length;
  const idx = session.index;
  playerCounter.textContent = `${idx + 1} / ${total}`;
  const overallProgress = ((session.step - 1) * 25) + Math.round(((idx + 1) / total) * 25);
  playerProgressFill.style.width = `${overallProgress}%`;

  const currentWord = session.queue[idx];

  if (session.step === 1) renderStep1Exposure(currentWord);
  else if (session.step === 2) renderStep2Recognition(currentWord);
  else if (session.step === 3) renderStep3Spelling(currentWord);
  else if (session.step === 4) renderStep4SpeedQuiz(currentWord);
}

function nextInPlayer() {
  if (!session) return;
  if (session.index + 1 < session.queue.length) {
    session.index += 1;
    renderPlayerStep();
  } else if (session.step < 4) {
    session.step += 1;
    session.queue = shuffle(session.words);
    session.index = 0;
    renderPlayerStep();
  } else {
    finishSession();
  }
}

// Step 1: Exposure
function renderStep1Exposure(w) {
  const isBm = state.wordProgress[w.id]?.bookmarked;
  playerStage.innerHTML = `
    <div class="word-card">
      <div style="width:100%; display:flex; justify-content:space-between;">
        <button class="icon-btn" id="p-speak">🔊</button>
        <button class="icon-btn" id="p-bm">${isBm ? '⭐' : '☆'}</button>
      </div>
      <div class="word-emoji">${w.icon}</div>
      <div class="word-main">${w.word}</div>
      <span class="word-pos">${w.pos}</span>
      <div class="word-meaning">${w.meaning}</div>
      <div class="example-box">
        <div class="example-en">${w.example}</div>
        <div class="example-ko">${w.exampleKo}</div>
      </div>
    </div>
    <button class="btn btn-primary btn-full" id="p-next">다음 단어로 →</button>
  `;

  if (state.autoPlayAudio) speakWord(w.word);
  document.getElementById('p-speak').addEventListener('click', () => speakWord(w.word));
  document.getElementById('p-bm').addEventListener('click', (e) => {
    const bm = toggleBookmark(state, w.id);
    e.currentTarget.textContent = bm ? '⭐' : '☆';
  });
  document.getElementById('p-next').addEventListener('click', nextInPlayer);
}

// Step 2: Recognition (4지선다)
function renderStep2Recognition(w) {
  const distractors = shuffle(WORDS.filter((item) => item.id !== w.id)).slice(0, 3);
  const options = shuffle([w, ...distractors]);

  playerStage.innerHTML = `
    <div class="word-card">
      <button class="icon-btn" id="p-speak" style="align-self:flex-start;">🔊</button>
      <div class="word-emoji">${w.icon}</div>
      <div class="word-main">${w.word}</div>
      <p class="muted">알맞은 뜻을 고르세요</p>
      <div class="option-grid">
        ${options
          .map(
            (opt) => `<button class="option-btn" data-id="${opt.id}">${opt.meaning}</button>`
          )
          .join('')}
      </div>
    </div>
  `;

  if (state.autoPlayAudio) speakWord(w.word);
  document.getElementById('p-speak').addEventListener('click', () => speakWord(w.word));

  document.querySelectorAll('.option-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isCorrect = btn.dataset.id === w.id;
      session.totalAttempts += 1;
      document.querySelectorAll('.option-btn').forEach((b) => {
        b.disabled = true;
        if (b.dataset.id === w.id) b.classList.add('correct');
      });
      if (isCorrect) {
        session.correctCount += 1;
      } else {
        btn.classList.add('wrong');
        session.mistakes.add(w.id);
      }
      setTimeout(nextInPlayer, 650);
    });
  });
}

// Step 3: Spelling (알파벳 타일 조합)
function renderStep3Spelling(w) {
  const target = w.word.toLowerCase();
  const letters = shuffle(target.split('').map((ch, idx) => ({ ch, idx })));
  let picked = []; // array of { ch, idx }

  function renderSpellingUI(feedback = '') {
    playerStage.innerHTML = `
      <div class="word-card">
        <div style="width:100%; display:flex; justify-content:space-between; align-items:center;">
          <button class="icon-btn" id="p-speak">🔊</button>
          <button class="btn btn-secondary" id="p-hint" style="min-height:36px; font-size:13px; padding:0 12px;">힌트 💡</button>
        </div>
        <div class="word-emoji">${w.icon}</div>
        <div class="word-meaning">${w.meaning}</div>
        <div class="spelling-slots">
          ${target
            .split('')
            .map((_, i) => `<div class="letter-slot">${picked[i] ? picked[i].ch : ''}</div>`)
            .join('')}
        </div>
        ${feedback ? `<div style="font-size:14px; font-weight:700; color:${feedback === '정답!' ? 'var(--success)' : 'var(--danger)'};">${feedback}</div>` : ''}
        <div class="letter-tiles">
          ${letters
            .map((item) => {
              const used = picked.some((p) => p.idx === item.idx);
              return `<button class="letter-tile" data-idx="${item.idx}" ${used ? 'disabled' : ''}>${item.ch}</button>`;
            })
            .join('')}
        </div>
        <div style="display:flex; gap:10px; width:100%; margin-top:6px;">
          <button class="btn btn-secondary" id="p-backspace" style="flex:1;">지우기 ⌫</button>
          <button class="btn btn-outline" id="p-clear" style="flex:1;">초기화</button>
        </div>
      </div>
    `;

    document.getElementById('p-speak').addEventListener('click', () => speakWord(w.word));
    document.getElementById('p-hint').addEventListener('click', () => {
      const nextPos = picked.length;
      if (nextPos < target.length) {
        const neededChar = target[nextPos];
        const found = letters.find((l) => l.ch === neededChar && !picked.some((p) => p.idx === l.idx));
        if (found) {
          picked.push(found);
          checkOrUpdate();
        }
      }
    });
    document.getElementById('p-backspace').addEventListener('click', () => {
      picked.pop();
      renderSpellingUI();
    });
    document.getElementById('p-clear').addEventListener('click', () => {
      picked = [];
      renderSpellingUI();
    });

    document.querySelectorAll('.letter-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const item = letters.find((l) => l.idx === idx);
        if (item) {
          picked.push(item);
          checkOrUpdate();
        }
      });
    });
  }

  function checkOrUpdate() {
    if (picked.length < target.length) {
      renderSpellingUI();
      return;
    }
    const attempt = picked.map((p) => p.ch).join('');
    session.totalAttempts += 1;
    if (attempt === target) {
      session.correctCount += 1;
      speakWord(w.word);
      renderSpellingUI('정답!');
      setTimeout(nextInPlayer, 600);
    } else {
      session.mistakes.add(w.id);
      picked = [];
      renderSpellingUI(`철자가 달라요! 정답: ${w.word}`);
    }
  }

  if (state.autoPlayAudio) speakWord(w.word);
  renderSpellingUI();
}

// Step 4: Speed Quiz (7초 제한시간)
function renderStep4SpeedQuiz(w) {
  const distractors = shuffle(WORDS.filter((item) => item.id !== w.id)).slice(0, 3);
  const options = shuffle([w, ...distractors]);
  let timeLeft = 70; // 7.0s in 100ms ticks

  playerStage.innerHTML = `
    <div class="word-card">
      <div class="timer-bar"><div id="speed-timer-fill" class="timer-fill" style="width:100%;"></div></div>
      <div class="word-emoji">${w.icon}</div>
      <div class="word-main">${w.word}</div>
      <p class="muted">7초 안에 뜻을 맞혀보세요!</p>
      <div class="option-grid">
        ${options
          .map((opt) => `<button class="option-btn" data-id="${opt.id}">${opt.meaning}</button>`)
          .join('')}
      </div>
    </div>
  `;

  if (state.autoPlayAudio) speakWord(w.word);

  const handleAnswer = (chosenId) => {
    clearInterval(speedTimerId);
    const isCorrect = chosenId === w.id;
    session.totalAttempts += 1;
    recordWordResult(state, w.id, isCorrect);

    document.querySelectorAll('.option-btn').forEach((b) => {
      b.disabled = true;
      if (b.dataset.id === w.id) b.classList.add('correct');
      else if (b.dataset.id === chosenId) b.classList.add('wrong');
    });

    if (isCorrect) {
      session.correctCount += 1;
    } else {
      session.mistakes.add(w.id);
    }
    setTimeout(nextInPlayer, 650);
  };

  speedTimerId = setInterval(() => {
    timeLeft -= 1;
    const fill = document.getElementById('speed-timer-fill');
    if (fill) fill.style.width = `${Math.max(0, (timeLeft / 70) * 100)}%`;
    if (timeLeft <= 0) {
      handleAnswer(null);
    }
  }, 100);

  document.querySelectorAll('.option-btn').forEach((btn) => {
    btn.addEventListener('click', () => handleAnswer(btn.dataset.id));
  });
}

function finishSession() {
  clearInterval(speedTimerId);
  const accuracy = session.totalAttempts
    ? Math.round((session.correctCount / session.totalAttempts) * 100)
    : 100;
  const perfectQuiz = session.mistakes.size === 0;
  const xpEarned = session.words.length * 5 + (perfectQuiz ? 20 : 0);

  const newBadges = addStudySessionRewards(state, {
    wordsCount: session.words.length,
    xpEarned,
    chapterId: session.chapterId,
    perfectQuiz
  });

  playerStepBadge.textContent = '학습 완료!';
  playerProgressFill.style.width = '100%';
  playerCounter.textContent = '🎉';

  playerStage.innerHTML = `
    <div class="word-card">
      <div style="font-size:56px;">🏆</div>
      <h2 style="font-size:24px; font-weight:800;">${session.title} 완료!</h2>
      <p class="muted">망각곡선 복습 일정에 자동으로 등록되었어요.</p>
      <div class="stats-grid" style="width:100%;">
        <div class="stat-box">
          <div class="stat-val">+${xpEarned}</div>
          <div class="stat-lbl">획득 XP</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${accuracy}%</div>
          <div class="stat-lbl">정확도</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${session.mistakes.size}개</div>
          <div class="stat-lbl">오답 단어</div>
        </div>
      </div>
      ${
        newBadges.length > 0
          ? `<div style="width:100%; background:var(--warning-soft); border:1px solid var(--warning); padding:12px; border-radius:12px;">
              <strong>🎉 새 뱃지 획득!</strong>
              <div style="margin-top:6px;">${newBadges.map((b) => `${b.icon} ${b.name}`).join(', ')}</div>
            </div>`
          : ''
      }
      <button class="btn btn-primary btn-full" id="p-finish-close">홈으로 돌아가기</button>
    </div>
  `;

  document.getElementById('p-finish-close').addEventListener('click', closePlayer);
}

// ==================== ONBOARDING LEVEL TEST ====================
function startOnboardingTest() {
  const testWords = [
    WORDS.find((w) => w.word === 'homework'),
    WORDS.find((w) => w.word === 'nervous'),
    WORDS.find((w) => w.word === 'remember'),
    WORDS.find((w) => w.word === 'opinion'),
    WORDS.find((w) => w.word === 'improve')
  ].filter(Boolean);

  let idx = 0;
  let score = 0;
  onboardingOverlay.classList.remove('hidden');

  function renderQuestion() {
    if (idx >= testWords.length) {
      let rec = 'basic';
      let recLabel = '초등 기초';
      if (score >= 4) {
        rec = 'bridge';
        recLabel = '예비 중1';
      } else if (score >= 2) {
        rec = 'core';
        recLabel = '초등 핵심';
      }

      state.onboarded = true;
      state.recommendedLevel = rec;
      saveState(state);

      onboardingStage.innerHTML = `
        <div class="word-card" style="margin:auto 0;">
          <div style="font-size:52px;">🎯</div>
          <h2 style="font-size:22px; font-weight:800;">레벨 진단 완료!</h2>
          <p class="muted">5문제 중 ${score}문제를 맞혔어요.</p>
          <div class="badge badge-${rec}" style="font-size:14px; padding:6px 14px;">
            추천 시작 레벨: ${recLabel}
          </div>
          <button class="btn btn-primary btn-full" id="ob-done">학습 시작하기 🚀</button>
        </div>
      `;
      document.getElementById('ob-done').addEventListener('click', () => {
        onboardingOverlay.classList.add('hidden');
        render();
      });
      return;
    }

    const w = testWords[idx];
    const distractors = shuffle(WORDS.filter((item) => item.id !== w.id)).slice(0, 3);
    const options = shuffle([w, ...distractors]);

    onboardingStage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="badge badge-core">빠른 레벨 테스트 (${idx + 1}/${testWords.length})</span>
        <button class="muted" id="ob-skip" style="font-size:13px;">건너뛰기 →</button>
      </div>
      <div class="word-card" style="margin:auto 0;">
        <div class="word-emoji">${w.icon}</div>
        <div class="word-main">${w.word}</div>
        <p class="muted">이 단어의 뜻은 무엇일까요?</p>
        <div class="option-grid">
          ${options
            .map((opt) => `<button class="option-btn ob-opt" data-id="${opt.id}">${opt.meaning}</button>`)
            .join('')}
        </div>
      </div>
    `;

    document.getElementById('ob-skip').addEventListener('click', () => {
      state.onboarded = true;
      saveState(state);
      onboardingOverlay.classList.add('hidden');
      render();
    });

    document.querySelectorAll('.ob-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.id === w.id) score += 1;
        idx += 1;
        renderQuestion();
      });
    });
  }

  renderQuestion();
}

// ==================== INIT ====================
document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

if (!state.onboarded) {
  startOnboardingTest();
} else {
  render();
}
