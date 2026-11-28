(function () {
  if (!window.LZString) {
    throw new Error('LZString library failed to load.');
  }

  const STORAGE_PREFIX = 'ro_board_';

  window.RO_CONFIG = Object.freeze({
    totalQuestions: 10,
    optionsPerQuestion: 4,
    maxNameLength: 24,
    modes: {
      friends: {
        label: 'Besties',
        badge: '👯 Besties Mode',
        pill: '👯 Besties Quiz',
        cardTag: 'BESTIES TEST'
      },
      couple: {
        label: 'Couple',
        badge: '❤️‍🔥 Couple Mode',
        pill: '❤️‍🔥 Couple Quiz',
        cardTag: 'COUPLE TEST'
      },
      family: {
        label: 'Family',
        badge: '🏠 Family Mode',
        pill: '🏠 Family Quiz',
        cardTag: 'FAMILY TEST'
      }
    }
  });

  window.RO_CODEC = {
    encode(payload) {
      try {
        const json = JSON.stringify(payload);
        return window.LZString.compressToEncodedURIComponent(json);
      } catch (err) {
        return null;
      }
    },

    decode(hashStr) {
      try {
        if (!hashStr) return null;
        const json = window.LZString.decompressFromEncodedURIComponent(hashStr);
        return json ? JSON.parse(json) : null;
      } catch (err) {
        return null;
      }
    },

    getHashParams() {
      const raw = window.location.hash.replace(/^#/, '');
      return new URLSearchParams(raw);
    },

    buildQuizUrl(quizPayload, isCreator) {
      const encoded = this.encode(quizPayload);
      const base = window.location.href.substring(0, window.location.href.lastIndexOf('/') + 1);
      return base + 'play.html#q=' + encoded + (isCreator ? '&new=1' : '');
    },

    buildResultUrl(quizHash, resultPayload) {
      const encodedResult = this.encode(resultPayload);
      const base = window.location.href.substring(0, window.location.href.lastIndexOf('/') + 1);
      return base + 'play.html#q=' + quizHash + '&r=' + encodedResult;
    }
  };

  window.RO_STORE = {
    getScores(quizId) {
      try {
        const raw = localStorage.getItem(STORAGE_PREFIX + quizId);
        const list = raw ? JSON.parse(raw) : [];
        return Array.isArray(list) ? list : [];
      } catch (err) {
        return [];
      }
    },

    saveScore(quizId, entry) {
      const list = this.getScores(quizId);
      const exists = list.some(function (item) {
        return item.id === entry.id;
      });
      if (!exists) {
        list.push(entry);
        list.sort(function (a, b) {
          if (b.score !== a.score) return b.score - a.score;
          return a.ts - b.ts;
        });
        localStorage.setItem(STORAGE_PREFIX + quizId, JSON.stringify(list));
      }
      return list;
    },

    markAsOwnQuiz(quizId) {
      localStorage.setItem('ro_owner_' + quizId, '1');
    },

    isOwnQuiz(quizId) {
      return localStorage.getItem('ro_owner_' + quizId) === '1';
    }
  };
})();