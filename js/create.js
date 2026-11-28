(function () {
  const creatorName = sessionStorage.getItem('ro_creator_name');
  const quizMode = sessionStorage.getItem('ro_quiz_mode') || 'friends';

  if (!creatorName) {
    window.location.replace('index.html');
    return;
  }

  const totalQ = window.RO_CONFIG.totalQuestions;
  const optionsCount = window.RO_CONFIG.optionsPerQuestion;
  const letters = ['A', 'B', 'C', 'D'];

  const activeModeBadge = document.getElementById('activeModeBadge');
  const creatorHeading = document.getElementById('creatorHeading');
  const answeredCountEl = document.getElementById('answeredCount');
  const progressBar = document.getElementById('progressBar');
  const questionsContainer = document.getElementById('questionsContainer');
  const shuffleAllBtn = document.getElementById('shuffleAllBtn');
  const quizBuilderForm = document.getElementById('quizBuilderForm');
  const publishError = document.getElementById('publishError');
  const publishBtn = document.getElementById('publishBtn');

  function getCurrentBank() {
    const lang = window.RO_GET_LANG();
    const langPack = window.RO_QUESTIONS[lang] || window.RO_QUESTIONS.en;
    return langPack[quizMode] || langPack.friends || [];
  }

  function updateHeaderTexts() {
    activeModeBadge.textContent = window.RO_T('mode_badge_' + quizMode);
    creatorHeading.textContent = creatorName + window.RO_T('quiz_heading_suffix');
  }

  let activeQuestions = [];
  let midAdSlotElement = null;

  function buildMidBuilderAdSlot() {
    if (midAdSlotElement) {
      const tag = midAdSlotElement.querySelector('.sponsor-tag');
      if (tag) tag.textContent = window.RO_T('sponsored');
      return midAdSlotElement;
    }

    const aside = document.createElement('aside');
    aside.className = 'sponsor-slot sponsor-infeed';
    aside.setAttribute('aria-label', 'Advertisement');

    const tag = document.createElement('span');
    tag.className = 'sponsor-tag';
    tag.dataset.i18n = 'sponsored';
    tag.textContent = window.RO_T('sponsored');

    const container = document.createElement('div');
    container.className = 'ad-container';

    const nativeScript = document.createElement('script');
    nativeScript.async = true;
    nativeScript.setAttribute('fetchpriority', 'high');
    nativeScript.setAttribute('data-cfasync', 'false');
    nativeScript.src = 'https://bicea.org/21/662ae14f36f8f2021ddf37f98ec4d2dc';

    const nativeTarget = document.createElement('div');
    nativeTarget.id = 'container-662ae14f36f8f2021ddf37f98ec4d2dc';

    container.appendChild(nativeScript);
    container.appendChild(nativeTarget);
    aside.appendChild(tag);
    aside.appendChild(container);
    midAdSlotElement = aside;
    return aside;
  }

  function cloneBankItem(item) {
    return {
      text: item.q,
      options: item.options.slice(0, optionsCount),
      correct: -1
    };
  }

  function pickRandomSet(count) {
    const bank = getCurrentBank();
    const pool = bank.slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = pool[i];
      pool[i] = pool[j];
      pool[j] = temp;
    }
    const picked = [];
    for (let i = 0; i < count; i++) {
      if (pool[i]) {
        picked.push(cloneBankItem(pool[i]));
      } else {
        picked.push({
          text: '',
          options: ['', '', '', ''],
          correct: -1
        });
      }
    }
    return picked;
  }

  function pickUnusedQuestion(excludeTexts) {
    const bank = getCurrentBank();
    const candidates = bank.filter(function (item) {
      return excludeTexts.indexOf(item.q) === -1;
    });
    const source = candidates.length > 0 ? candidates : bank;
    if (source.length === 0) {
      return { text: '', options: ['', '', '', ''], correct: -1 };
    }
    const randomItem = source[Math.floor(Math.random() * source.length)];
    return cloneBankItem(randomItem);
  }

  function updateProgress() {
    let completed = 0;
    activeQuestions.forEach(function (q) {
      const hasPrompt = q.text.trim().length > 0;
      const hasAllOpts = q.options.every(function (opt) {
        return opt.trim().length > 0;
      });
      const hasCorrect = q.correct >= 0 && q.correct < optionsCount;
      if (hasPrompt && hasAllOpts && hasCorrect) {
        completed++;
      }
    });

    answeredCountEl.textContent = window.RO_T('answered_progress', { done: completed, total: totalQ });
    const pct = Math.round((completed / totalQ) * 100);
    progressBar.style.width = pct + '%';
  }

  function renderQuestions() {
    questionsContainer.innerHTML = '';

    activeQuestions.forEach(function (qItem, qIdx) {
      const card = document.createElement('article');
      card.className = 'question-card';
      card.dataset.index = String(qIdx);

      const header = document.createElement('div');
      header.className = 'q-card-header';

      const numLabel = document.createElement('span');
      numLabel.className = 'q-number';
      numLabel.textContent = window.RO_T('question_label', { n: qIdx + 1 });

      const shuffleOneBtn = document.createElement('button');
      shuffleOneBtn.type = 'button';
      shuffleOneBtn.className = 'btn-shuffle-one';
      shuffleOneBtn.textContent = window.RO_T('swap_btn');
      shuffleOneBtn.addEventListener('click', function () {
        const used = activeQuestions.map(function (item) {
          return item.text;
        });
        activeQuestions[qIdx] = pickUnusedQuestion(used);
        renderQuestions();
        updateProgress();
      });

      header.appendChild(numLabel);
      header.appendChild(shuffleOneBtn);

      const promptInput = document.createElement('input');
      promptInput.type = 'text';
      promptInput.className = 'q-prompt-input';
      promptInput.placeholder = window.RO_T('placeholder_question');
      promptInput.maxLength = 120;
      promptInput.value = qItem.text;
      promptInput.addEventListener('input', function () {
        activeQuestions[qIdx].text = this.value;
        card.classList.remove('is-missing');
        publishError.textContent = '';
        updateProgress();
      });

      const optionsList = document.createElement('div');
      optionsList.className = 'options-editor-list';

      qItem.options.forEach(function (optText, optIdx) {
        const row = document.createElement('div');
        row.className = 'option-editor-row' + (qItem.correct === optIdx ? ' is-correct-row' : '');

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'correct-toggle' + (qItem.correct === optIdx ? ' selected' : '');
        toggleBtn.textContent = qItem.correct === optIdx ? '✓' : letters[optIdx];
        toggleBtn.addEventListener('click', function () {
          activeQuestions[qIdx].correct = optIdx;
          card.classList.remove('is-missing');
          publishError.textContent = '';
          renderQuestions();
          updateProgress();
        });

        const optInput = document.createElement('input');
        optInput.type = 'text';
        optInput.className = 'option-text-input';
        optInput.placeholder = window.RO_T('placeholder_option', { letter: letters[optIdx] });
        optInput.maxLength = 60;
        optInput.value = optText;
        optInput.addEventListener('input', function () {
          activeQuestions[qIdx].options[optIdx] = this.value;
          card.classList.remove('is-missing');
          publishError.textContent = '';
          updateProgress();
        });

        row.appendChild(toggleBtn);
        row.appendChild(optInput);
        optionsList.appendChild(row);
      });

      card.appendChild(header);
      card.appendChild(promptInput);
      card.appendChild(optionsList);
      questionsContainer.appendChild(card);

      if (qIdx === 4) {
        questionsContainer.appendChild(buildMidBuilderAdSlot());
      }
    });
  }

  function generateQuizId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
  }

  window.addEventListener('ro:langchange', function () {
    updateHeaderTexts();
    const hasCustomAnswers = activeQuestions.some(function (q) {
      return q.correct !== -1;
    });
    if (!hasCustomAnswers) {
      activeQuestions = pickRandomSet(totalQ);
    }
    publishError.textContent = '';
    renderQuestions();
    updateProgress();
  });

  shuffleAllBtn.addEventListener('click', function () {
    activeQuestions = pickRandomSet(totalQ);
    publishError.textContent = '';
    renderQuestions();
    updateProgress();
  });

  quizBuilderForm.addEventListener('submit', function (e) {
    e.preventDefault();
    publishError.textContent = '';

    let firstInvalidCard = null;
    let errorReason = '';

    activeQuestions.forEach(function (q, idx) {
      const card = questionsContainer.querySelector('[data-index="' + idx + '"]');
      const hasPrompt = q.text.trim().length > 0;
      const hasAllOpts = q.options.every(function (opt) {
        return opt.trim().length > 0;
      });
      const hasCorrect = q.correct >= 0 && q.correct < optionsCount;

      if (!hasPrompt || !hasAllOpts || !hasCorrect) {
        if (card) card.classList.add('is-missing');
        if (!firstInvalidCard) {
          firstInvalidCard = card;
          if (!hasPrompt || !hasAllOpts) {
            errorReason = window.RO_T('err_empty_fields', { n: idx + 1 });
          } else {
            errorReason = window.RO_T('err_no_answer', { n: idx + 1 });
          }
        }
      } else if (card) {
        card.classList.remove('is-missing');
      }
    });

    if (firstInvalidCard) {
      publishError.textContent = errorReason;
      firstInvalidCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    publishBtn.disabled = true;

    const quizId = generateQuizId();
    const compactPayload = {
      v: 1,
      id: quizId,
      c: creatorName,
      m: quizMode,
      q: activeQuestions.map(function (q) {
        return [
          q.text.trim(),
          q.options.map(function (o) {
            return o.trim();
          }),
          q.correct
        ];
      })
    };

    const shareUrl = window.RO_CODEC.buildQuizUrl(compactPayload, true);

    if (!shareUrl || shareUrl.indexOf('#q=null') !== -1) {
      publishBtn.disabled = false;
      publishError.textContent = window.RO_T('err_encode_fail');
      return;
    }

    window.RO_STORE.markAsOwnQuiz(quizId);
    window.location.href = shareUrl;
  });

  updateHeaderTexts();
  activeQuestions = pickRandomSet(totalQ);
  renderQuestions();
  updateProgress();
})();