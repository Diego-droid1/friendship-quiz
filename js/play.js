(function () {
  const loadingState = document.getElementById('loadingState');
  const errorState = document.getElementById('errorState');
  const creatorShareView = document.getElementById('creatorShareView');
  const friendIntroView = document.getElementById('friendIntroView');
  const quizPlayView = document.getElementById('quizPlayView');
  const resultsView = document.getElementById('resultsView');

  const params = window.RO_CODEC.getHashParams();
  const quizHash = params.get('q');
  const resultHash = params.get('r');
  const isNewFlag = params.get('new') === '1';

  const decodedQuiz = window.RO_CODEC.decode(quizHash);

  if (!decodedQuiz || !decodedQuiz.id || !decodedQuiz.c || !Array.isArray(decodedQuiz.q) || decodedQuiz.q.length === 0) {
    loadingState.classList.add('hidden');
    errorState.classList.remove('hidden');
    return;
  }

  const quizData = {
    id: String(decodedQuiz.id),
    creator: String(decodedQuiz.c),
    mode: String(decodedQuiz.m || 'friends'),
    questions: decodedQuiz.q.map(function (item) {
      return {
        text: String(item[0] || ''),
        options: Array.isArray(item[1]) ? item[1].map(String) : [],
        correct: Number(item[2])
      };
    })
  };

  const totalQuestions = quizData.questions.length;
  const letters = ['A', 'B', 'C', 'D'];
  const isCreatorDevice = window.RO_STORE.isOwnQuiz(quizData.id);

  let incomingResult = null;
  if (resultHash) {
    const parsedResult = window.RO_CODEC.decode(resultHash);
    if (parsedResult && parsedResult.id && parsedResult.n && typeof parsedResult.s === 'number') {
      incomingResult = {
        id: String(parsedResult.id),
        name: String(parsedResult.n),
        score: Number(parsedResult.s),
        total: Number(parsedResult.t || totalQuestions),
        ts: Number(parsedResult.ts || Date.now())
      };
      window.RO_STORE.saveScore(quizData.id, incomingResult);
    }
  }

  let activeScreen = 'loading';
  let activeResultState = null;

  function hideAllViews() {
    loadingState.classList.add('hidden');
    errorState.classList.add('hidden');
    creatorShareView.classList.add('hidden');
    friendIntroView.classList.add('hidden');
    quizPlayView.classList.add('hidden');
    resultsView.classList.add('hidden');
  }

  function getVerdict(percent) {
    if (percent === 100) return { badge: window.RO_T('verdict_100_badge'), title: window.RO_T('verdict_100_title') };
    if (percent >= 80) return { badge: window.RO_T('verdict_80_badge'), title: window.RO_T('verdict_80_title') };
    if (percent >= 60) return { badge: window.RO_T('verdict_60_badge'), title: window.RO_T('verdict_60_title') };
    if (percent >= 40) return { badge: window.RO_T('verdict_40_badge'), title: window.RO_T('verdict_40_title') };
    return { badge: window.RO_T('verdict_0_badge'), title: window.RO_T('verdict_0_title') };
  }

  function renderLeaderboard(container, scores) {
    if (!container) return;
    container.innerHTML = '';

    if (!scores || scores.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'lb-empty';
      empty.textContent = window.RO_T('lb_empty');
      container.appendChild(empty);
      return;
    }

    scores.forEach(function (entry, index) {
      const row = document.createElement('div');
      row.className = 'lb-row' + (index === 0 ? ' rank-1' : '');

      const left = document.createElement('div');
      left.className = 'lb-left';

      const rankBadge = document.createElement('span');
      rankBadge.className = 'lb-rank';
      rankBadge.textContent = index === 0 ? '👑' : String(index + 1);

      const nameSpan = document.createElement('span');
      nameSpan.className = 'lb-name';
      nameSpan.textContent = entry.name;

      left.appendChild(rankBadge);
      left.appendChild(nameSpan);

      const pct = Math.round((entry.score / (entry.total || totalQuestions)) * 100);
      const scorePill = document.createElement('span');
      scorePill.className = 'lb-score-pill';
      scorePill.textContent = entry.score + '/' + (entry.total || totalQuestions) + ' (' + pct + '%)';

      row.appendChild(left);
      row.appendChild(scorePill);
      container.appendChild(row);
    });
  }

  function initCreatorDashboard() {
    activeScreen = 'creator';
    hideAllViews();
    creatorShareView.classList.remove('hidden');

    const cleanShareUrl = window.RO_CODEC.buildQuizUrl(decodedQuiz, false);
    if ((isNewFlag || resultHash) && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#q=' + quizHash);
    }

    document.getElementById('shareCreatorName').textContent = quizData.creator;
    const shareUrlInput = document.getElementById('shareUrlInput');
    const copyLinkBtn = document.getElementById('copyLinkBtn');
    const whatsappShareBtn = document.getElementById('whatsappShareBtn');
    const nativeShareBtn = document.getElementById('nativeShareBtn');
    const refreshBoardBtn = document.getElementById('refreshBoardBtn');
    const boardContainer = document.getElementById('creatorLeaderboardList');
    const shareActions = document.querySelector('.share-actions');

    shareUrlInput.value = cleanShareUrl;

    let previewBtn = document.getElementById('creatorPreviewBtn');
    if (!previewBtn && shareActions) {
      previewBtn = document.createElement('button');
      previewBtn.type = 'button';
      previewBtn.id = 'creatorPreviewBtn';
      previewBtn.className = 'btn-secondary';
      shareActions.appendChild(previewBtn);
    }
    if (previewBtn) {
      previewBtn.textContent = window.RO_T('btn_preview_quiz');
      previewBtn.onclick = function () {
        initFriendIntro();
      };
    }

    function syncBoard() {
      const scores = window.RO_STORE.getScores(quizData.id);
      renderLeaderboard(boardContainer, scores);
    }

    copyLinkBtn.onclick = function () {
      shareUrlInput.select();
      shareUrlInput.setSelectionRange(0, 99999);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cleanShareUrl).catch(function () {});
      } else {
        document.execCommand('copy');
      }
      copyLinkBtn.textContent = window.RO_T('btn_copied');
      copyLinkBtn.classList.add('copied');
      setTimeout(function () {
        copyLinkBtn.textContent = window.RO_T('btn_copy');
        copyLinkBtn.classList.remove('copied');
      }, 2000);
    };

    whatsappShareBtn.onclick = function () {
      const msg = window.RO_T('wa_invite', { creator: quizData.creator, url: cleanShareUrl });
      window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    };

    nativeShareBtn.onclick = function () {
      if (navigator.share) {
        navigator.share({
          title: window.RO_T('share_native_title', { creator: quizData.creator }),
          text: window.RO_T('share_native_text'),
          url: cleanShareUrl
        }).catch(function () {});
      } else {
        copyLinkBtn.click();
      }
    };

    refreshBoardBtn.onclick = function () {
      syncBoard();
      refreshBoardBtn.textContent = window.RO_T('btn_updated');
      setTimeout(function () {
        refreshBoardBtn.textContent = window.RO_T('btn_refresh');
      }, 1200);
    };

    syncBoard();
  }

  let currentFriendName = '';
  let currentStep = 0;
  let currentScore = 0;
  let answerLocked = false;

  function showResultsScreen(entry, receiptUrl, celebrate) {
    activeScreen = 'results';
    activeResultState = { entry: entry, receiptUrl: receiptUrl };
    hideAllViews();
    resultsView.classList.remove('hidden');

    const total = entry.total || totalQuestions;
    const percent = Math.round((entry.score / total) * 100);
    const verdict = getVerdict(percent);
    const allScores = window.RO_STORE.getScores(quizData.id);

    document.getElementById('resultTierBadge').textContent = verdict.badge;
    document.getElementById('resultPercentText').textContent = percent + '%';
    document.getElementById('resultSummaryText').textContent = window.RO_T('result_summary', {
      player: entry.name,
      score: entry.score,
      total: total,
      creator: quizData.creator
    });

    document.getElementById('cardModeLabel').textContent = window.RO_T('card_tag_' + quizData.mode);
    document.getElementById('cardPercent').textContent = percent + '%';
    document.getElementById('cardFraction').textContent = entry.score + ' / ' + total;
    document.getElementById('cardHeadline').textContent = window.RO_T('card_headline', {
      player: entry.name,
      creator: quizData.creator,
      pct: percent
    });
    document.getElementById('cardVerdict').textContent = verdict.title;

    const cardTopThree = document.getElementById('cardTopThree');
    cardTopThree.innerHTML = '';
    allScores.slice(0, 3).forEach(function (row, i) {
      const line = document.createElement('div');
      line.className = 'story-board-row';
      const rowPct = Math.round((row.score / (row.total || total)) * 100);
      const left = document.createElement('span');
      left.textContent = '#' + (i + 1) + ' ' + row.name;
      const right = document.createElement('span');
      right.textContent = rowPct + '%';
      line.appendChild(left);
      line.appendChild(right);
      cardTopThree.appendChild(line);
    });

    document.getElementById('totalAttemptsLabel').textContent = window.RO_T('played_count', { n: allScores.length });
    renderLeaderboard(document.getElementById('finalLeaderboardList'), allScores);

    const downloadCardBtn = document.getElementById('downloadCardBtn');
    const downloadBtnText = document.getElementById('downloadBtnText');

    downloadCardBtn.onclick = function () {
      const cardNode = document.getElementById('storyCardCapture');
      if (!window.htmlToImage || !cardNode) return;
      downloadCardBtn.disabled = true;
      downloadBtnText.textContent = window.RO_T('btn_generating_png');

      window.htmlToImage.toPng(cardNode, { pixelRatio: 2, cacheBust: true, skipFonts: true })
        .then(function (dataUrl) {
          const link = document.createElement('a');
          link.download = 'realones-' + entry.name.toLowerCase().replace(/[^a-z0-9]/g, '') + '-' + percent + '.png';
          link.href = dataUrl;
          link.click();
          downloadBtnText.textContent = window.RO_T('btn_saved_device');
          setTimeout(function () {
            downloadCardBtn.disabled = false;
            downloadBtnText.textContent = window.RO_T('btn_save_card');
          }, 2200);
        })
        .catch(function () {
          downloadCardBtn.disabled = false;
          downloadBtnText.textContent = window.RO_T('btn_save_card');
        });
    };

    const resultActions = document.querySelector('.result-actions');
    let sendBackBtn = document.getElementById('sendScoreBackBtn');
    let sendBackHint = document.getElementById('sendScoreBackHint');

    if (receiptUrl && !isCreatorDevice) {
      if (!sendBackBtn) {
        sendBackBtn = document.createElement('button');
        sendBackBtn.type = 'button';
        sendBackBtn.id = 'sendScoreBackBtn';
        sendBackBtn.className = 'btn-whatsapp';
        resultActions.insertBefore(sendBackBtn, resultActions.firstChild);
      }
      if (!sendBackHint) {
        sendBackHint = document.createElement('p');
        sendBackHint.id = 'sendScoreBackHint';
        sendBackHint.className = 'toolbar-hint';
        sendBackHint.style.textAlign = 'center';
        resultActions.insertBefore(sendBackHint, sendBackBtn.nextSibling);
      }
      sendBackBtn.textContent = window.RO_T('btn_send_back', { creator: quizData.creator });
      sendBackHint.textContent = window.RO_T('send_back_hint', { creator: quizData.creator });
      sendBackBtn.onclick = function () {
        const text = window.RO_T('wa_result', {
          pct: percent,
          score: entry.score,
          total: total,
          url: receiptUrl
        });
        window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(text), '_blank', 'noopener');
      };
    }

    document.getElementById('retakeQuizBtn').onclick = function () {
      if (isCreatorDevice) {
        initCreatorDashboard();
      } else {
        startQuizRun(entry.name);
      }
    };

    if (celebrate && percent >= 70 && typeof window.confetti === 'function') {
      window.confetti({
        particleCount: 65,
        spread: 60,
        origin: { y: 0.65 }
      });
    }
  }

  function renderActiveQuestion() {
    const q = quizData.questions[currentStep];
    answerLocked = false;

    document.getElementById('questionStepText').textContent = window.RO_T('step_counter', {
      current: currentStep + 1,
      total: totalQuestions
    });
    document.getElementById('liveScoreText').textContent = window.RO_T('pts_suffix', { pts: currentScore });
    const progressPct = Math.round(((currentStep + 1) / totalQuestions) * 100);
    document.getElementById('playProgressBar').style.width = progressPct + '%';
    document.getElementById('activeQuestionText').textContent = q.text;

    const optionsContainer = document.getElementById('playOptionsContainer');
    optionsContainer.innerHTML = '';

    q.options.forEach(function (optText, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'play-option-btn';

      const letterBox = document.createElement('span');
      letterBox.className = 'opt-letter';
      letterBox.textContent = letters[idx] || String(idx + 1);

      const labelSpan = document.createElement('span');
      labelSpan.textContent = optText;

      btn.appendChild(letterBox);
      btn.appendChild(labelSpan);

      btn.addEventListener('click', function () {
        if (answerLocked) return;
        answerLocked = true;

        const allBtns = optionsContainer.querySelectorAll('.play-option-btn');
        allBtns.forEach(function (b) {
          b.disabled = true;
        });

        if (idx === q.correct) {
          currentScore++;
          btn.classList.add('opt-correct');
          document.getElementById('liveScoreText').textContent = window.RO_T('pts_suffix', { pts: currentScore });
        } else {
          btn.classList.add('opt-wrong');
          if (allBtns[q.correct]) {
            allBtns[q.correct].classList.add('opt-correct');
          }
        }

        setTimeout(function () {
          currentStep++;
          if (currentStep < totalQuestions) {
            renderActiveQuestion();
          } else {
            finishQuizRun();
          }
        }, 720);
      });

      optionsContainer.appendChild(btn);
    });
  }

  function startQuizRun(playerName) {
    activeScreen = 'play';
    currentFriendName = playerName;
    currentStep = 0;
    currentScore = 0;
    hideAllViews();
    quizPlayView.classList.remove('hidden');
    renderActiveQuestion();
  }

  function finishQuizRun() {
    const attemptEntry = {
      id: Date.now().toString(36) + Math.random().toString(36).substring(2, 5),
      name: currentFriendName,
      score: currentScore,
      total: totalQuestions,
      ts: Date.now()
    };

    window.RO_STORE.saveScore(quizData.id, attemptEntry);

    const compactResult = {
      id: attemptEntry.id,
      n: attemptEntry.name,
      s: attemptEntry.score,
      t: attemptEntry.total,
      ts: attemptEntry.ts
    };

    const receiptUrl = window.RO_CODEC.buildResultUrl(quizHash, compactResult);
    if (!isCreatorDevice && window.history && window.history.replaceState) {
      const hashIdx = receiptUrl.indexOf('#');
      if (hashIdx !== -1) {
        window.history.replaceState(null, '', receiptUrl.substring(hashIdx));
      }
    }

    showResultsScreen(attemptEntry, receiptUrl, true);
  }

  function initFriendIntro() {
    activeScreen = 'intro';
    hideAllViews();
    friendIntroView.classList.remove('hidden');

    document.getElementById('quizModePill').textContent = window.RO_T('mode_pill_' + quizData.mode);
    document.getElementById('introCreatorName').textContent = quizData.creator;

    const existingScores = window.RO_STORE.getScores(quizData.id);
    renderLeaderboard(document.getElementById('previewLeaderboardList'), existingScores.slice(0, 5));

    const friendStartForm = document.getElementById('friendStartForm');
    const friendNameInput = document.getElementById('friendNameInput');
    const friendNameError = document.getElementById('friendNameError');

    const rememberedPlayer = localStorage.getItem('ro_player_name');
    if (rememberedPlayer && !friendNameInput.value) {
      friendNameInput.value = rememberedPlayer;
    }

    friendNameInput.oninput = function () {
      if (this.value.trim().length > 0) {
        friendNameError.textContent = '';
        friendNameInput.classList.remove('input-invalid');
      }
    };

    friendStartForm.onsubmit = function (e) {
      e.preventDefault();
      const cleanPlayer = friendNameInput.value.trim();
      if (!cleanPlayer) {
        friendNameError.textContent = window.RO_T('err_empty_friend');
        friendNameInput.classList.add('input-invalid');
        friendNameInput.focus();
        return;
      }
      localStorage.setItem('ro_player_name', cleanPlayer);
      startQuizRun(cleanPlayer);
    };
  }

  window.addEventListener('ro:langchange', function () {
    if (activeScreen === 'creator') {
      initCreatorDashboard();
    } else if (activeScreen === 'intro') {
      initFriendIntro();
    } else if (activeScreen === 'play') {
      document.getElementById('questionStepText').textContent = window.RO_T('step_counter', {
        current: currentStep + 1,
        total: totalQuestions
      });
      document.getElementById('liveScoreText').textContent = window.RO_T('pts_suffix', { pts: currentScore });
    } else if (activeScreen === 'results' && activeResultState) {
      showResultsScreen(activeResultState.entry, activeResultState.receiptUrl, false);
    }
  });

  if (isCreatorDevice) {
    initCreatorDashboard();
  } else if (incomingResult) {
    showResultsScreen(incomingResult, window.location.href, false);
  } else {
    initFriendIntro();
  }
})();