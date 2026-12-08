(function () {
  'use strict';

  /* ===== MENI (mobilni) ===== */
  var toggle = document.querySelector('.menu-toggle');
  var navLinks = document.getElementById('navlinks');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ===== KVIZ ===== */
  var QUESTIONS = [
    {
      q: 'Which action saves the most water in daily life?',
      options: ['Leaving the tap running while brushing', 'Fixing a leaking tap', 'Washing a half-empty dishwasher', 'Taking a long bath'],
      correct: 1,
      explain: 'A single dripping tap can waste thousands of litres of water per year.'
    },
    {
      q: 'What should you NEVER pour down the drain?',
      options: ['Cold water', 'Cooking oil and chemicals', 'Soapy water from washing hands', 'Water used to boil vegetables'],
      correct: 1,
      explain: 'Oil, chemicals and medicines pollute water and are hard to remove in treatment plants.'
    },
    {
      q: 'SDG 6 aims to ensure access to…',
      options: ['Cheap energy for everyone', 'Clean water and sanitation for all', 'Quality education for all', 'Life below water only'],
      correct: 1,
      explain: 'SDG 6 is "Clean Water and Sanitation" – safe water and toilets for everyone by 2030.'
    }
  ];

  var quizState = { index: 0, score: 0, answered: false };
  var elProgress = document.getElementById('quiz-progress');
  var elScore = document.getElementById('quiz-score');
  var elBar = document.getElementById('quiz-bar');
  var elQuestion = document.getElementById('quiz-question');
  var elOptions = document.getElementById('quiz-options');
  var elFeedback = document.getElementById('quiz-feedback');
  var elNext = document.getElementById('quiz-next');
  var elFinish = document.getElementById('quiz-finish');
  var elResult = document.getElementById('quiz-result');
  var elRestart = document.getElementById('quiz-restart');

  function renderQuestion() {
    var item = QUESTIONS[quizState.index];
    quizState.answered = false;
    elProgress.textContent = 'Question ' + (quizState.index + 1) + ' of ' + QUESTIONS.length;
    elScore.textContent = 'Score: ' + quizState.score;
    elBar.style.width = (quizState.index / QUESTIONS.length * 100) + '%';
    elQuestion.textContent = item.q;
    elQuestion.hidden = false;
    elOptions.hidden = false;
    elOptions.innerHTML = '';
    elFeedback.textContent = '';
    elFeedback.className = 'feedback';
    elNext.hidden = true;
    elFinish.hidden = true;

    item.options.forEach(function (text, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.addEventListener('click', function () { answer(i); });
      elOptions.appendChild(b);
    });
  }

  function answer(i) {
    if (quizState.answered) return;
    quizState.answered = true;
    var item = QUESTIONS[quizState.index];
    var buttons = elOptions.querySelectorAll('button');
    buttons.forEach(function (b, idx) {
      b.disabled = true;
      if (idx === item.correct) b.classList.add('correct');
    });
    if (i === item.correct) {
      quizState.score++;
      elFeedback.textContent = '✓ Correct! ' + item.explain;
    } else {
      buttons[i].classList.add('wrong');
      elFeedback.textContent = '✗ Not quite. ' + item.explain;
    }
    elScore.textContent = 'Score: ' + quizState.score;
    elNext.textContent = quizState.index === QUESTIONS.length - 1 ? 'See result →' : 'Next question →';
    elNext.hidden = false;
  }

  function finishQuiz() {
    elBar.style.width = '100%';
    elQuestion.hidden = true;
    elOptions.hidden = true;
    elFeedback.textContent = '';
    elNext.hidden = true;
    var msg = quizState.score === QUESTIONS.length
      ? 'Perfect! You are a water hero 💧'
      : quizState.score >= 2 ? 'Great job! Almost there.' : 'Good start – try again and learn more!';
    elResult.textContent = 'You scored ' + quizState.score + ' / ' + QUESTIONS.length + '. ' + msg;
    elFinish.hidden = false;
  }

  if (elQuestion && elOptions && elNext) {
    elNext.addEventListener('click', function () {
      if (quizState.index < QUESTIONS.length - 1) {
        quizState.index++;
        renderQuestion();
      } else {
        finishQuiz();
      }
    });
    elRestart.addEventListener('click', function () {
      quizState.index = 0;
      quizState.score = 0;
      renderQuestion();
    });
    renderQuestion();
  }

  /* ===== ANKETA ===== */
  var POLL_KEY = 'sdg-poll-votes';
  var POLL_CHOICES = ['Shorter showers', 'Fix leaks', 'Keep water clean'];
  var pollOptions = document.getElementById('poll-options');
  var pollVote = document.getElementById('poll-vote');
  var pollResults = document.getElementById('poll-results');
  var pollBars = document.getElementById('poll-bars');
  var pollReset = document.getElementById('poll-reset');
  var memoryVotes = null;

  function emptyVotes() {
    var z = {};
    POLL_CHOICES.forEach(function (c) { z[c] = 0; });
    return z;
  }
  function loadVotes() {
    var base = emptyVotes();
    try {
      var saved = JSON.parse(localStorage.getItem(POLL_KEY));
      if (saved) POLL_CHOICES.forEach(function (c) { base[c] = Number(saved[c]) || 0; });
      return base;
    } catch (e) {
      return memoryVotes || base;
    }
  }
  function saveVotes(v) {
    memoryVotes = v;
    try { localStorage.setItem(POLL_KEY, JSON.stringify(v)); } catch (e) { /* ignore */ }
  }

  function renderBars() {
    var votes = loadVotes();
    var total = POLL_CHOICES.reduce(function (s, c) { return s + votes[c]; }, 0);
    pollBars.innerHTML = '';
    POLL_CHOICES.forEach(function (c) {
      var pct = total ? Math.round(votes[c] / total * 100) : 0;
      var row = document.createElement('div');
      row.className = 'poll-row';
      var top = document.createElement('div');
      top.className = 'poll-row-top';
      var l = document.createElement('span'); l.textContent = c;
      var r = document.createElement('span'); r.textContent = pct + '% (' + votes[c] + ')';
      top.appendChild(l); top.appendChild(r);
      var track = document.createElement('div'); track.className = 'poll-track';
      var fill = document.createElement('div'); fill.className = 'poll-fill'; fill.style.width = pct + '%';
      track.appendChild(fill);
      row.appendChild(top); row.appendChild(track);
      pollBars.appendChild(row);
    });
    pollResults.hidden = false;
  }

  if (pollOptions && pollVote) {
    POLL_CHOICES.forEach(function (c, i) {
      var label = document.createElement('label');
      var input = document.createElement('input');
      input.type = 'radio'; input.name = 'poll'; input.value = c; input.id = 'poll-' + i;
      label.appendChild(input);
      label.appendChild(document.createTextNode(' ' + c));
      pollOptions.appendChild(label);
    });
    pollVote.addEventListener('click', function () {
      var chosen = document.querySelector('input[name="poll"]:checked');
      if (!chosen) { alert('Please choose an answer first.'); return; }
      var votes = loadVotes();
      votes[chosen.value]++;
      saveVotes(votes);
      renderBars();
    });
    pollReset.addEventListener('click', function () {
      saveVotes(emptyVotes());
      renderBars();
    });
  }

  /* ===== GALERIJA ===== */
  var photos = window.GALLERY_PHOTOS || [];
  var grid = document.getElementById('photo-grid');
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-image');
  var lbCap = document.getElementById('lightbox-caption');
  var lbClose = document.getElementById('lightbox-close');
  var lbCredit = null;
  var lastFocus = null;

  var LABELS = { challenge: 'THE CHALLENGE', solutions: 'SOLUTIONS', behind: 'BEHIND THE SCENES' };

  /* Vrne <p class="credit">Source: <a>…</a></p> ali null, če slika nima vira */
  function makeCredit(p) {
    if (!p.source) return null;
    var el = document.createElement('p');
    el.className = 'credit';
    el.appendChild(document.createTextNode('Source: '));
    if (p.sourceUrl) {
      var a = document.createElement('a');
      a.href = p.sourceUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = p.source;
      el.appendChild(a);
    } else {
      el.appendChild(document.createTextNode(p.source));
    }
    return el;
  }

  function openLightbox(p, trigger) {
    lastFocus = trigger;
    lbImg.src = p.src;
    lbImg.alt = p.alt || p.title || '';
    lbCap.textContent = (p.title || '') + (p.caption ? ' – ' + p.caption : '');
    if (lbCredit) {
      lbCredit.remove();
      lbCredit = null;
    }
    lbCredit = makeCredit(p);
    if (lbCredit) lbCap.after(lbCredit);
    lightbox.hidden = false;
    lbClose.focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    lbImg.src = '';
    if (lastFocus) lastFocus.focus();
  }

  if (grid) {
    photos.forEach(function (p) {
      var card = document.createElement('article');
      card.className = 'photo-card';
      card.dataset.category = p.category;

      var open = document.createElement('button');
      open.type = 'button';
      open.className = 'photo-open';
      open.setAttribute('aria-label', 'Open photo: ' + (p.title || ''));
      var img = document.createElement('img');
      img.src = p.src; img.alt = p.alt || p.title || ''; img.loading = 'lazy';
      open.appendChild(img);
      open.addEventListener('click', function () { openLightbox(p, open); });

      var info = document.createElement('div');
      info.className = 'info';
      var tag = document.createElement('span'); tag.textContent = LABELS[p.category] || '';
      var h = document.createElement('h3'); h.textContent = p.title || '';
      var d = document.createElement('p'); d.textContent = p.caption || '';
      info.appendChild(tag); info.appendChild(h); info.appendChild(d);
      var credit = makeCredit(p);
      if (credit) info.appendChild(credit);

      card.appendChild(open); card.appendChild(info);
      grid.appendChild(card);
    });

    document.querySelectorAll('.filter').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.dataset.filter;
        document.querySelectorAll('.filter').forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        grid.querySelectorAll('.photo-card').forEach(function (c) {
          c.hidden = !(f === 'all' || c.dataset.category === f);
        });
      });
    });
  }

  if (lightbox) {
    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
  }
})();
