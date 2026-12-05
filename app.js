/* ==========================================================================
   ブラジル語アトラス（Brazil Atlas）— Interactive Application Engine
   ========================================================================== */

(function () {
  "use strict";

  const LANG = window.BRAZIL_LANG_DATA;
  const GEO = window.BRAZIL_GEO_DATA;

  const MASTERED_STORAGE_KEY = "brazil_atlas_mastered_phrases_v1";

  // Global App State
  const state = {
    speechRate: 0.96,
    ptVoice: null,
    activePronId: LANG.pronunciationRules[0].id,
    activePhraseCat: "all",
    phraseSearch: "",
    onlyUnmastered: false,
    masteredIds: new Set(),
    activeVerbId: LANG.verbs[0].id,
    activeTense: "present",
    dojoMode: "flashcards",
    fcDeck: "all",
    fcIndex: 0,
    fcFlipped: false,
    quizMode: "language",
    quizIndex: 0,
    quizScore: 0,
    quizStreak: 0,
    quizAnswered: false,
    activeRegion: "all",
    activeCityId: GEO.cities[0].id,
    activeCultureId: GEO.cultureChapters[0].id,
    todayPhraseIndex: 0,
    dialogueStopFlag: false
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlightPattern(word, hl) {
    if (!hl) return escapeHtml(word);
    const parts = hl.split("/").map((s) => s.trim()).filter(Boolean);
    let safe = escapeHtml(word);
    parts.forEach((p) => {
      const escapedP = p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(${escapedP})`, "i");
      safe = safe.replace(re, "<mark>$1</mark>");
    });
    return safe;
  }

  function loadMastered() {
    try {
      const raw = window.localStorage.getItem(MASTERED_STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          arr.forEach((id) => state.masteredIds.add(id));
        }
      }
    } catch (_) {}
  }

  function saveMastered() {
    try {
      window.localStorage.setItem(
        MASTERED_STORAGE_KEY,
        JSON.stringify(Array.from(state.masteredIds))
      );
    } catch (_) {}
  }

  /* ------------------------------------------------------------------------
     Web Speech API (Português do Brasil — pt-BR)
     ------------------------------------------------------------------------ */
  function selectBrazilianVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    // Prefer native pt-BR voice, fallback to any pt voice
    return (
      voices.find((v) => /pt[-_]BR/i.test(v.lang) && /google|microsoft|luciana|francisca|thalita|antonio/i.test(v.name)) ||
      voices.find((v) => /pt[-_]BR/i.test(v.lang)) ||
      voices.find((v) => /^pt/i.test(v.lang)) ||
      null
    );
  }

  function updateVoiceStatus() {
    const badge = document.getElementById("voice-status-text");
    if (!badge) return;
    if (!("speechSynthesis" in window)) {
      badge.textContent = "音声非対応ブラウザ（カタカナガイド参照）";
      return;
    }
    state.ptVoice = selectBrazilianVoice();
    if (state.ptVoice) {
      badge.textContent = `ブラジル音声対応 (${state.ptVoice.lang})`;
    } else {
      badge.textContent = "ブラウザ標準 pt-BR 音声を使用";
    }
  }

  function speakPortuguese(text, triggerBtn, onEndCb) {
    if (!text) return;
    if (!("speechSynthesis" in window)) {
      if (onEndCb) onEndCb();
      return;
    }

    try {
      window.speechSynthesis.cancel();
    } catch (_) {}

    document.querySelectorAll(".speak-btn.is-speaking").forEach((el) => {
      el.classList.remove("is-speaking");
    });

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "pt-BR";
    utter.rate = state.speechRate;
    if (!state.ptVoice) state.ptVoice = selectBrazilianVoice();
    if (state.ptVoice) utter.voice = state.ptVoice;

    if (triggerBtn) triggerBtn.classList.add("is-speaking");

    utter.onend = () => {
      if (triggerBtn) triggerBtn.classList.remove("is-speaking");
      if (onEndCb) onEndCb();
    };
    utter.onerror = () => {
      if (triggerBtn) triggerBtn.classList.remove("is-speaking");
      if (onEndCb) onEndCb();
    };

    window.speechSynthesis.speak(utter);
  }

  function renderSpeakButton(text, label = "聴く") {
    return `<button type="button" class="speak-btn" data-speak="${escapeHtml(text)}" aria-label="${escapeHtml(text)} をポルトガル語で再生">
      <span class="speak-btn-icon" aria-hidden="true">▶</span>
      <span>${escapeHtml(label)}</span>
    </button>`;
  }

  /* ------------------------------------------------------------------------
     Today's Phrase Widget (Hero)
     ------------------------------------------------------------------------ */
  function renderTodayPhrase() {
    const item = LANG.todayPhrases[state.todayPhraseIndex % LANG.todayPhrases.length];
    const ptEl = document.getElementById("today-pt");
    const kanaEl = document.getElementById("today-kana");
    const jaEl = document.getElementById("today-ja");
    const noteEl = document.getElementById("today-note");
    const speakEl = document.getElementById("today-speak-btn");

    if (ptEl) ptEl.textContent = item.pt;
    if (kanaEl) kanaEl.textContent = item.kana;
    if (jaEl) jaEl.textContent = item.ja;
    if (noteEl) noteEl.textContent = item.note;
    if (speakEl) speakEl.setAttribute("data-speak", item.pt);
  }

  function initTodayPhrase() {
    const daySeed = new Date().getDate();
    state.todayPhraseIndex = daySeed % LANG.todayPhrases.length;
    renderTodayPhrase();

    const nextBtn = document.getElementById("today-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.todayPhraseIndex = (state.todayPhraseIndex + 1) % LANG.todayPhrases.length;
        renderTodayPhrase();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Section 1: Japanese-Portuguese Loanwords
     ------------------------------------------------------------------------ */
  function renderLoanwords() {
    const container = document.getElementById("loanwords-grid");
    if (!container) return;
    container.innerHTML = LANG.loanwords
      .map(
        (w) => `
      <button type="button" class="loanword-chip" data-speak="${escapeHtml(w.pt)}" aria-label="${escapeHtml(w.pt)}（${escapeHtml(w.ja)}）を発音再生">
        <span class="loanword-top">
          <span class="loanword-pt">${escapeHtml(w.pt)}</span>
          <span class="loanword-kana">▶ ${escapeHtml(w.kana)}</span>
        </span>
        <span class="loanword-ja">→ ${escapeHtml(w.ja)}</span>
        <span class="loanword-note">${escapeHtml(w.note)}</span>
      </button>
    `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Section 2: Pronunciation Lab
     ------------------------------------------------------------------------ */
  function renderPronunciationLab() {
    const tabsEl = document.getElementById("pron-tabs");
    const panelEl = document.getElementById("pron-panel");
    if (!tabsEl || !panelEl) return;

    tabsEl.innerHTML = LANG.pronunciationRules
      .map(
        (r) => `
      <button type="button" class="tab-btn ${r.id === state.activePronId ? "is-active" : ""}" data-pron-id="${escapeHtml(r.id)}" role="tab" aria-selected="${r.id === state.activePronId}">
        ${escapeHtml(r.label)}
      </button>
    `
      )
      .join("");

    const rule =
      LANG.pronunciationRules.find((r) => r.id === state.activePronId) ||
      LANG.pronunciationRules[0];

    panelEl.innerHTML = `
      <div class="pron-panel-head">
        <div>
          <span class="pron-symbol-badge">${escapeHtml(rule.symbol)}</span>
          <h3 class="pron-title">${escapeHtml(rule.title)}</h3>
          <p class="pron-summary">${escapeHtml(rule.summary)}</p>
        </div>
      </div>
      <div class="pron-tip-box">
        <strong>日本人学習者のコツ：</strong>${escapeHtml(rule.tip)}
      </div>
      <div class="pron-examples-grid">
        ${rule.examples
          .map(
            (ex) => `
          <div class="pron-example-card">
            <div class="pron-example-top">
              <span class="pron-word">${highlightPattern(ex.word, ex.hl)}</span>
              ${renderSpeakButton(ex.word)}
            </div>
            <span class="pron-ipa">${escapeHtml(ex.ipa)}</span>
            <span class="pron-kana">${escapeHtml(ex.kana)}</span>
            <span class="pron-meaning">${escapeHtml(ex.meaning)}</span>
            <span class="pron-detail">${escapeHtml(ex.detail)}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Section 3: Phrasebook & Dialogues
     ------------------------------------------------------------------------ */
  function updateMasteryUI() {
    const total = LANG.phrases.length;
    const count = state.masteredIds.size;
    const pct = Math.round((count / total) * 100);
    const labelEl = document.getElementById("mastery-count-text");
    const barEl = document.getElementById("mastery-bar-fill");
    if (labelEl) labelEl.textContent = `${count} / ${total} 習得 (${pct}%)`;
    if (barEl) barEl.style.width = `${pct}%`;
  }

  function renderPhraseCategories() {
    const tabsEl = document.getElementById("phrase-cat-tabs");
    if (!tabsEl) return;
    tabsEl.innerHTML = LANG.phraseCategories
      .map(
        (cat) => `
      <button type="button" class="tab-btn ${cat.id === state.activePhraseCat ? "is-active" : ""}" data-phrase-cat="${escapeHtml(cat.id)}">
        ${escapeHtml(cat.label)}
      </button>
    `
      )
      .join("");
  }

  function renderPhrases() {
    const gridEl = document.getElementById("phrases-grid");
    if (!gridEl) return;

    const q = state.phraseSearch.trim().toLowerCase();
    const catMap = Object.fromEntries(LANG.phraseCategories.map((c) => [c.id, c.label]));

    const filtered = LANG.phrases.filter((p) => {
      if (state.activePhraseCat !== "all" && p.cat !== state.activePhraseCat) return false;
      if (state.onlyUnmastered && state.masteredIds.has(p.id)) return false;
      if (q) {
        const hay = `${p.pt} ${p.kana} ${p.ja} ${p.note}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      gridEl.innerHTML = `<div class="editorial-card" style="grid-column: 1 / -1; text-align: center;">
        <p style="margin:0;">条件に一致するフレーズが見つかりませんでした。検索キーワードや絞り込みを解除してみてください。</p>
      </div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map((p) => {
        const mastered = state.masteredIds.has(p.id);
        return `
        <article class="phrase-card ${mastered ? "is-mastered" : ""}">
          <div class="phrase-card-head">
            <span class="phrase-cat-tag">${escapeHtml(catMap[p.cat] || p.cat)}</span>
            <div class="phrase-actions">
              ${renderSpeakButton(p.pt)}
              <button type="button" class="master-btn ${mastered ? "is-mastered" : ""}" data-master-id="${escapeHtml(p.id)}" aria-pressed="${mastered}">
                ${mastered ? "✓ 習得済" : "覚えた"}
              </button>
            </div>
          </div>
          <div class="phrase-pt">${escapeHtml(p.pt)}</div>
          <div class="phrase-kana">${escapeHtml(p.kana)}</div>
          <div class="phrase-ja">${escapeHtml(p.ja)}</div>
          <div class="phrase-note">${escapeHtml(p.note)}</div>
        </article>
      `;
      })
      .join("");
  }

  function renderDialogues() {
    const wrap = document.getElementById("dialogues-grid");
    if (!wrap) return;

    wrap.innerHTML = LANG.dialogues
      .map(
        (dlg) => `
      <div class="dialogue-card">
        <div class="dialogue-head">
          <div>
            <h3>${escapeHtml(dlg.title)}</h3>
            <p style="margin:4px 0 0; font-size:0.82rem; color:var(--ink-muted);">${escapeHtml(dlg.scene)}</p>
          </div>
          <button type="button" class="btn btn-cobalt btn-sm" data-play-dialogue="${escapeHtml(dlg.id)}">
            ▶ 通し再生
          </button>
        </div>
        <div class="dialogue-lines">
          ${dlg.lines
            .map(
              (line) => `
            <div class="dialogue-line ${line.role === "B" ? "is-role-b" : ""}">
              <div>
                <div class="dialogue-speaker">${escapeHtml(line.speaker)}</div>
                <div class="dialogue-pt">${escapeHtml(line.pt)}</div>
                <div class="dialogue-kana">${escapeHtml(line.kana)}</div>
                <div class="dialogue-ja">${escapeHtml(line.ja)}</div>
              </div>
              ${renderSpeakButton(line.pt)}
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
      )
      .join("");
  }

  function playFullDialogue(dialogueId) {
    const dlg = LANG.dialogues.find((d) => d.id === dialogueId);
    if (!dlg) return;
    state.dialogueStopFlag = false;
    let idx = 0;

    function playNext() {
      if (state.dialogueStopFlag || idx >= dlg.lines.length) return;
      const line = dlg.lines[idx++];
      speakPortuguese(line.pt, null, () => {
        window.setTimeout(playNext, 420);
      });
    }
    playNext();
  }

  /* ------------------------------------------------------------------------
     Section 4: Interactive Verb Conjugation Builder
     ------------------------------------------------------------------------ */
  function initConjugator() {
    const selectEl = document.getElementById("verb-select");
    if (!selectEl) return;

    selectEl.innerHTML = LANG.verbs
      .map(
        (v) =>
          `<option value="${escapeHtml(v.id)}">${escapeHtml(v.infinitive)} — ${escapeHtml(v.meaning)}</option>`
      )
      .join("");

    selectEl.addEventListener("change", (e) => {
      state.activeVerbId = e.target.value;
      renderConjugatorTable();
    });

    document.querySelectorAll("[data-tense]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTense = btn.getAttribute("data-tense");
        document.querySelectorAll("[data-tense]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderConjugatorTable();
      });
    });

    renderConjugatorTable();
  }

  function renderConjugatorTable() {
    const metaEl = document.getElementById("conj-meta");
    const tbodyEl = document.getElementById("conj-tbody");
    if (!metaEl || !tbodyEl) return;

    const verb = LANG.verbs.find((v) => v.id === state.activeVerbId) || LANG.verbs[0];
    const rows = verb.tenses[state.activeTense] || verb.tenses.present;

    metaEl.innerHTML = `
      <div>
        <div class="conj-verb-title">${escapeHtml(verb.infinitive)} <span style="font-size:0.9rem; font-weight:500; color:var(--ink-secondary);">（${escapeHtml(verb.meaning)}）</span></div>
        <div class="conj-verb-note">${escapeHtml(verb.note)}</div>
      </div>
      <span class="phrase-cat-tag" style="background:var(--bg-surface);">${escapeHtml(verb.group)}</span>
    `;

    tbodyEl.innerHTML = rows
      .map(
        (r) => `
      <tr class="${r.highlight ? "conj-row-highlight" : ""}">
        <td>
          <span class="conj-pronoun">${escapeHtml(r.pron)}</span>
          <span class="conj-pronoun-sub">${escapeHtml(r.sub)}</span>
        </td>
        <td>
          <span class="conj-form">${escapeHtml(r.form)}</span>
          <span class="conj-kana">${escapeHtml(r.kana)}</span>
        </td>
        <td>
          <div style="font-weight:700; color:var(--ink-primary);">${escapeHtml(r.ex)}</div>
          <div style="font-size:0.82rem; color:var(--ink-muted);">${escapeHtml(r.exJa)}</div>
        </td>
        <td style="white-space:nowrap;">
          ${renderSpeakButton(r.ex, "例文")}
        </td>
      </tr>
    `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Section 5: Practice Dojo (Flashcards & 3-Mode Quiz)
     ------------------------------------------------------------------------ */
  function getActiveFlashcardDeck() {
    if (state.fcDeck === "all") return LANG.flashcards;
    return LANG.flashcards.filter((c) => c.deck === state.fcDeck);
  }

  function renderFlashcard() {
    const deck = getActiveFlashcardDeck();
    if (!deck.length) return;
    if (state.fcIndex >= deck.length) state.fcIndex = 0;
    if (state.fcIndex < 0) state.fcIndex = deck.length - 1;

    const card = deck[state.fcIndex];
    const fcEl = document.getElementById("flashcard-card");
    const counterEl = document.getElementById("fc-counter");
    const tagEl = document.getElementById("fc-tag");
    const wordEl = document.getElementById("fc-word");
    const kanaEl = document.getElementById("fc-kana");
    const meaningEl = document.getElementById("fc-meaning");
    const exEl = document.getElementById("fc-example");
    const speakFront = document.getElementById("fc-speak-btn");

    if (fcEl) fcEl.classList.toggle("is-flipped", state.fcFlipped);
    if (counterEl) counterEl.textContent = `${state.fcIndex + 1} / ${deck.length}`;
    if (tagEl) tagEl.textContent = card.tag;
    if (wordEl) wordEl.textContent = card.pt;
    if (kanaEl) kanaEl.textContent = card.kana;
    if (meaningEl) meaningEl.textContent = card.ja;
    if (exEl) exEl.textContent = card.ex;
    if (speakFront) speakFront.setAttribute("data-speak", card.pt);
  }

  function renderQuiz() {
    const box = document.getElementById("quiz-stage");
    if (!box) return;

    const questions = LANG.quizzes[state.quizMode] || LANG.quizzes.language;
    const total = questions.length;

    if (state.quizIndex >= total) {
      const ratio = state.quizScore / total;
      let rank = "Turista（ブラジル旅の始まり！）";
      let msg = "まずは発音ラボやフレーズ帳を聴きながら復習してみましょう！";
      if (ratio >= 0.85) {
        rank = "Mestre do Brasil（ブラジル達人！）";
        msg = "素晴らしい成績です！現地でも自信を持ってコミュニケーションできます！";
      } else if (ratio >= 0.6) {
        rank = "Carioca Honorário（名誉ブラジル人！）";
        msg = "とても良い調子です！あと少しでパーフェクト！";
      }

      box.innerHTML = `
        <div class="quiz-result-card">
          <p class="section-eyebrow" style="margin-bottom:4px;">QUIZ COMPLETE</p>
          <div class="quiz-rank">${escapeHtml(rank)}</div>
          <p style="font-size:1.15rem; font-weight:700; margin:0 0 8px;">スコア：${state.quizScore} / ${total} 問正解</p>
          <p style="color:var(--ink-secondary); margin:0 0 20px;">${escapeHtml(msg)}</p>
          <button type="button" class="btn btn-primary" id="quiz-retry-btn">もう一度挑戦する</button>
        </div>
      `;
      const retry = document.getElementById("quiz-retry-btn");
      if (retry) {
        retry.addEventListener("click", () => {
          state.quizIndex = 0;
          state.quizScore = 0;
          state.quizStreak = 0;
          state.quizAnswered = false;
          renderQuiz();
        });
      }
      return;
    }

    const q = questions[state.quizIndex];
    const isListening = state.quizMode === "listening";

    box.innerHTML = `
      <div class="quiz-status-bar">
        <span>第 ${state.quizIndex + 1} / ${total} 問</span>
        <span id="quiz-score-status">正解数：${state.quizScore} ・ 連続正解：${state.quizStreak}</span>
      </div>
      <div class="quiz-question-card">
        <p class="quiz-prompt">${escapeHtml(q.prompt)}</p>
        ${
          q.audio
            ? `<div style="margin-bottom:10px;">
                ${renderSpeakButton(q.audio, isListening ? "問題を音声で聴く（クリックして再生）" : "関連フレーズを聴く")}
              </div>`
            : ""
        }
        <div class="quiz-options" id="quiz-options">
          ${q.options
            .map(
              (opt, i) => `
            <button type="button" class="quiz-opt-btn" data-opt-idx="${i}">
              ${String.fromCharCode(65 + i)}. ${escapeHtml(opt)}
            </button>
          `
            )
            .join("")}
        </div>
        <div id="quiz-feedback-slot"></div>
      </div>
    `;

    const optsWrap = document.getElementById("quiz-options");
    if (optsWrap) {
      optsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-opt-idx]");
        if (!btn || state.quizAnswered) return;
        state.quizAnswered = true;

        const chosen = parseInt(btn.getAttribute("data-opt-idx"), 10);
        const isRight = chosen === q.answer;
        if (isRight) {
          state.quizScore += 1;
          state.quizStreak += 1;
        } else {
          state.quizStreak = 0;
        }

        const scoreStatusEl = document.getElementById("quiz-score-status");
        if (scoreStatusEl) {
          scoreStatusEl.textContent = `正解数：${state.quizScore} ・ 連続正解：${state.quizStreak}`;
        }

        optsWrap.querySelectorAll(".quiz-opt-btn").forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.answer) b.classList.add("is-correct");
          if (idx === chosen && !isRight) b.classList.add("is-wrong");
        });

        const fbSlot = document.getElementById("quiz-feedback-slot");
        if (fbSlot) {
          fbSlot.innerHTML = `
            <div class="quiz-feedback">
              <strong>${isRight ? "◎ 正解！Muito bem!" : "✕ おしい！正解は " + escapeHtml(q.options[q.answer])}</strong>
              <p style="margin:6px 0 12px;">${escapeHtml(q.explain)}</p>
              <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn">
                ${state.quizIndex + 1 < total ? "次の問題へ →" : "結果を見る →"}
              </button>
            </div>
          `;
          const nextBtn = document.getElementById("quiz-next-btn");
          if (nextBtn) {
            nextBtn.addEventListener("click", () => {
              state.quizIndex += 1;
              state.quizAnswered = false;
              renderQuiz();
            });
          }
        }
      });
    }
  }

  function initDojo() {
    // Switch Flashcard / Quiz
    document.querySelectorAll("[data-dojo-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dojoMode = btn.getAttribute("data-dojo-mode");
        document.querySelectorAll("[data-dojo-mode]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        const fcPanel = document.getElementById("dojo-flashcards-panel");
        const qzPanel = document.getElementById("dojo-quiz-panel");
        if (fcPanel) fcPanel.hidden = state.dojoMode !== "flashcards";
        if (qzPanel) qzPanel.hidden = state.dojoMode !== "quiz";
      });
    });

    // Flashcard deck filter
    document.querySelectorAll("[data-fc-deck]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fcDeck = btn.getAttribute("data-fc-deck");
        state.fcIndex = 0;
        state.fcFlipped = false;
        document.querySelectorAll("[data-fc-deck]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderFlashcard();
      });
    });

    const fcCard = document.getElementById("flashcard-card");
    if (fcCard) {
      fcCard.addEventListener("click", (e) => {
        if (e.target.closest("[data-speak]")) return;
        state.fcFlipped = !state.fcFlipped;
        fcCard.classList.toggle("is-flipped", state.fcFlipped);
      });
    }

    const fcFlipBtn = document.getElementById("fc-flip-btn");
    const fcPrevBtn = document.getElementById("fc-prev-btn");
    const fcNextBtn = document.getElementById("fc-next-btn");
    const fcShuffleBtn = document.getElementById("fc-shuffle-btn");

    if (fcFlipBtn) {
      fcFlipBtn.addEventListener("click", () => {
        state.fcFlipped = !state.fcFlipped;
        renderFlashcard();
      });
    }
    if (fcPrevBtn) {
      fcPrevBtn.addEventListener("click", () => {
        state.fcIndex -= 1;
        state.fcFlipped = false;
        renderFlashcard();
      });
    }
    if (fcNextBtn) {
      fcNextBtn.addEventListener("click", () => {
        state.fcIndex += 1;
        state.fcFlipped = false;
        renderFlashcard();
      });
    }
    if (fcShuffleBtn) {
      fcShuffleBtn.addEventListener("click", () => {
        const deck = getActiveFlashcardDeck();
        if (deck.length > 1) {
          let rnd = state.fcIndex;
          while (rnd === state.fcIndex) {
            rnd = Math.floor(Math.random() * deck.length);
          }
          state.fcIndex = rnd;
          state.fcFlipped = false;
          renderFlashcard();
        }
      });
    }

    // Quiz Mode switch
    document.querySelectorAll("[data-quiz-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizMode = btn.getAttribute("data-quiz-mode");
        state.quizIndex = 0;
        state.quizScore = 0;
        state.quizStreak = 0;
        state.quizAnswered = false;
        document.querySelectorAll("[data-quiz-mode]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderQuiz();
      });
    });

    renderFlashcard();
    renderQuiz();
  }

  /* ------------------------------------------------------------------------
     Section 6: Interactive Brazil SVG Map & Major Cities Guide
     ------------------------------------------------------------------------ */
  function renderCityAtlas() {
    // 1) Region filter tabs
    const regionTabs = document.getElementById("region-tabs");
    if (regionTabs) {
      regionTabs.innerHTML = GEO.regions
        .map(
          (reg) => `
        <button type="button" class="tab-btn ${reg.id === state.activeRegion ? "is-active" : ""}" data-region-id="${escapeHtml(reg.id)}">
          ${escapeHtml(reg.name)}
        </button>
      `
        )
        .join("");
    }

    // 2) SVG Map region highlight
    document.querySelectorAll(".map-region").forEach((poly) => {
      const reg = poly.getAttribute("data-map-region");
      const dimmed = state.activeRegion !== "all" && reg !== state.activeRegion;
      poly.classList.toggle("is-dimmed", dimmed);
    });

    // 3) Render pins on SVG
    const pinsLayer = document.getElementById("map-pins-layer");
    if (pinsLayer) {
      const visibleCities =
        state.activeRegion === "all"
          ? GEO.cities
          : GEO.cities.filter((c) => c.region === state.activeRegion);

      if (!visibleCities.some((c) => c.id === state.activeCityId) && visibleCities.length) {
        state.activeCityId = visibleCities[0].id;
      }

      pinsLayer.innerHTML = GEO.cities
        .map((c) => {
          const isActive = c.id === state.activeCityId;
          const isDim = state.activeRegion !== "all" && c.region !== state.activeRegion;
          return `
          <g class="map-city-pin ${isActive ? "is-active" : ""}" data-city-id="${escapeHtml(c.id)}" opacity="${isDim ? "0.28" : "1"}" tabindex="0" role="button" aria-label="${escapeHtml(c.name)}の詳細を見る">
            <circle cx="${c.x}" cy="${c.y}" r="18" fill="transparent"></circle>
            <circle class="pin-outer" cx="${c.x}" cy="${c.y}" r="${isActive ? 10 : 7.5}"></circle>
            <circle class="pin-inner" cx="${c.x}" cy="${c.y}" r="${isActive ? 4.2 : 3.2}"></circle>
            <text class="map-city-label" x="${c.x + c.labelDx}" y="${c.y + c.labelDy}">${escapeHtml(c.name.split("＆")[0].trim())}</text>
          </g>
        `;
        })
        .join("");
    }

    // 4) Render City Pills below map
    const cityListEl = document.getElementById("city-selector-list");
    if (cityListEl) {
      const list =
        state.activeRegion === "all"
          ? GEO.cities
          : GEO.cities.filter((c) => c.region === state.activeRegion);

      cityListEl.innerHTML = list
        .map(
          (c) => `
        <button type="button" class="city-pill-btn ${c.id === state.activeCityId ? "is-active" : ""}" data-city-id="${escapeHtml(c.id)}">
          ${escapeHtml(c.name)}
        </button>
      `
        )
        .join("");
    }

    // 5) Render Active City Detail Card
    const detailEl = document.getElementById("city-detail-card");
    const city = GEO.cities.find((c) => c.id === state.activeCityId) || GEO.cities[0];
    if (detailEl && city) {
      detailEl.innerHTML = `
        <div class="city-detail-top">
          <div>
            <span class="city-region-tag">${escapeHtml(city.regionLabel)} ・ ${escapeHtml(city.state)}</span>
            <h3 class="city-detail-name">${escapeHtml(city.name)}</h3>
            <div class="city-detail-pt">${escapeHtml(city.pt)}（${escapeHtml(city.kana)}）</div>
          </div>
          ${renderSpeakButton(city.pt, "都市名を聴く")}
        </div>

        <div class="city-facts-row">
          <div class="city-fact">
            <span class="city-fact-label">人口目安</span>
            <span class="city-fact-val">${escapeHtml(city.population)}</span>
          </div>
          <div class="city-fact">
            <span class="city-fact-label">ベストシーズン</span>
            <span class="city-fact-val">${escapeHtml(city.bestSeason)}</span>
          </div>
          <div class="city-fact">
            <span class="city-fact-label">気候の特徴</span>
            <span class="city-fact-val">${escapeHtml(city.climate)}</span>
          </div>
        </div>

        <p class="city-summary">${escapeHtml(city.summary)}</p>

        <div class="city-subgrid">
          <div class="city-subbox">
            <h4>必見スポット</h4>
            <ul>${city.landmarks.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>
          </div>
          <div class="city-subbox">
            <h4>ご当地グルメ</h4>
            <ul>${city.gourmet.map((g) => `<li>${escapeHtml(g)}</li>`).join("")}</ul>
          </div>
        </div>

        <div class="city-dialect-box">
          <div class="city-dialect-head">
            <span class="city-dialect-title">ご当地ポルトガル語：${escapeHtml(city.dialectTitle)}</span>
            ${renderSpeakButton(city.dialectAudio, "フレーズ再生")}
          </div>
          <p class="city-dialect-text" style="font-weight:700; margin-bottom:4px;">「${escapeHtml(city.dialectAudio)}」</p>
          <p class="city-dialect-text">${escapeHtml(city.dialectText)}</p>
        </div>

        <div class="city-tip-box">
          <strong>旅の実用アドバイス：</strong>${escapeHtml(city.travelTip)}
        </div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     Section 7: Brazil Culture Encyclopedia
     ------------------------------------------------------------------------ */
  function renderCulture() {
    const tabsEl = document.getElementById("culture-tabs");
    const panelEl = document.getElementById("culture-panel");
    if (!tabsEl || !panelEl) return;

    tabsEl.innerHTML = GEO.cultureChapters
      .map(
        (ch) => `
      <button type="button" class="tab-btn ${ch.id === state.activeCultureId ? "is-active" : ""}" data-culture-id="${escapeHtml(ch.id)}" role="tab" aria-selected="${ch.id === state.activeCultureId}">
        ${escapeHtml(ch.label)}
      </button>
    `
      )
      .join("");

    const chapter =
      GEO.cultureChapters.find((c) => c.id === state.activeCultureId) ||
      GEO.cultureChapters[0];

    panelEl.innerHTML = `
      <div class="culture-chapter-head">
        <h3>${escapeHtml(chapter.title)}</h3>
        <p>${escapeHtml(chapter.intro)}</p>
      </div>
      <div class="culture-items-grid">
        ${chapter.items
          .map(
            (it) => `
          <article class="culture-item-card">
            <div class="culture-item-top">
              <div>
                <h4 class="culture-item-title">${escapeHtml(it.title)}</h4>
                <div class="culture-item-pt">${escapeHtml(it.pt)}（${escapeHtml(it.kana)}）</div>
              </div>
              ${renderSpeakButton(it.pt)}
            </div>
            <p class="culture-item-desc">${escapeHtml(it.desc)}</p>
          </article>
        `
          )
          .join("")}
      </div>
      <div class="culture-callout">
        <strong>${escapeHtml(chapter.calloutTitle)}</strong>
        <span>${escapeHtml(chapter.calloutText)}</span>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Navigation, Mobile Menu & Delegated Click Handlers
     ------------------------------------------------------------------------ */
  function initEventDelegation() {
    // Global speech speed toggle
    document.querySelectorAll("[data-speech-rate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.speechRate = parseFloat(btn.getAttribute("data-speech-rate")) || 0.96;
        document.querySelectorAll("[data-speech-rate]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
      });
    });

    // Global click delegation
    document.addEventListener("click", (e) => {
      // 1) Audio speak button
      const speakEl = e.target.closest("[data-speak]");
      if (speakEl) {
        state.dialogueStopFlag = true;
        const text = speakEl.getAttribute("data-speak");
        speakPortuguese(text, speakEl.classList.contains("speak-btn") ? speakEl : null);
        return;
      }

      // 2) Pronunciation tab
      const pronBtn = e.target.closest("[data-pron-id]");
      if (pronBtn) {
        state.activePronId = pronBtn.getAttribute("data-pron-id");
        renderPronunciationLab();
        return;
      }

      // 3) Phrase category tab
      const catBtn = e.target.closest("[data-phrase-cat]");
      if (catBtn) {
        state.activePhraseCat = catBtn.getAttribute("data-phrase-cat");
        renderPhraseCategories();
        renderPhrases();
        return;
      }

      // 4) Phrase mastered toggle
      const masterBtn = e.target.closest("[data-master-id]");
      if (masterBtn) {
        const id = masterBtn.getAttribute("data-master-id");
        if (state.masteredIds.has(id)) {
          state.masteredIds.delete(id);
        } else {
          state.masteredIds.add(id);
        }
        saveMastered();
        updateMasteryUI();
        renderPhrases();
        return;
      }

      // 5) Play full dialogue
      const dlgBtn = e.target.closest("[data-play-dialogue]");
      if (dlgBtn) {
        playFullDialogue(dlgBtn.getAttribute("data-play-dialogue"));
        return;
      }

      // 6) Region filter tab or SVG region polygon
      const regBtn = e.target.closest("[data-region-id]");
      if (regBtn) {
        state.activeRegion = regBtn.getAttribute("data-region-id");
        renderCityAtlas();
        return;
      }
      const mapReg = e.target.closest("[data-map-region]");
      if (mapReg) {
        const clickedReg = mapReg.getAttribute("data-map-region");
        state.activeRegion = state.activeRegion === clickedReg ? "all" : clickedReg;
        renderCityAtlas();
        return;
      }

      // 7) City pin or pill
      const cityEl = e.target.closest("[data-city-id]");
      if (cityEl) {
        state.activeCityId = cityEl.getAttribute("data-city-id");
        renderCityAtlas();
        return;
      }

      // 8) Culture tab
      const cultBtn = e.target.closest("[data-culture-id]");
      if (cultBtn) {
        state.activeCultureId = cultBtn.getAttribute("data-culture-id");
        renderCulture();
        return;
      }
    });

    // Keyboard activation for SVG pins
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const cityPin = e.target.closest(".map-city-pin[data-city-id]");
        if (cityPin) {
          e.preventDefault();
          state.activeCityId = cityPin.getAttribute("data-city-id");
          renderCityAtlas();
        }
      }
    });

    // Phrase search & unmastered filter
    const searchInput = document.getElementById("phrase-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.phraseSearch = e.target.value;
        renderPhrases();
      });
    }

    const unmasteredCb = document.getElementById("only-unmastered-checkbox");
    if (unmasteredCb) {
      unmasteredCb.addEventListener("change", (e) => {
        state.onlyUnmastered = e.target.checked;
        renderPhrases();
      });
    }

    // Mobile Nav Toggle
    const navToggle = document.getElementById("nav-toggle");
    const siteNav = document.getElementById("site-nav");
    if (navToggle && siteNav) {
      navToggle.addEventListener("click", () => {
        const open = siteNav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(open));
      });
      siteNav.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
          siteNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  function initScrollSpy() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".site-nav .nav-link");
    if (!("IntersectionObserver" in window) || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function bootstrap() {
    loadMastered();
    updateVoiceStatus();
    if ("speechSynthesis" in window && typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = updateVoiceStatus;
    }

    initTodayPhrase();
    renderLoanwords();
    renderPronunciationLab();
    renderPhraseCategories();
    updateMasteryUI();
    renderPhrases();
    renderDialogues();
    initConjugator();
    initDojo();
    renderCityAtlas();
    renderCulture();
    initEventDelegation();
    initScrollSpy();

    if (typeof window.initBrazilVisitorCounter === "function") {
      window.initBrazilVisitorCounter();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
