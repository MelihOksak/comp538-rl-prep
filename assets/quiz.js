/*
  COMP538 RL lessons — shared quiz component + math rendering.

  Load after KaTeX and its auto-render extension (all with `defer`).
  Math: write \( inline \) and \[ display \] in the HTML.

  Question markup (one .q per question, inside the page):

    Multiple choice — data-answer is the data-key of the right option:
      <div class="q" data-type="mcq" data-answer="c">
        <div class="q-head"> ...tags... </div>
        <div class="q-text"><p>Question?</p></div>
        <ol class="opts"><li data-key="a">…</li> <li data-key="b">…</li> …</ol>
        <div class="solution"><p>Why c is right.</p></div>
      </div>

    Numeric — any number of inputs, each with data-answer (decimal or a/b),
    optional data-tol (absolute tolerance; default max(0.006, 1% of |answer|)):
      <div class="q" data-type="num">
        … <div class="answers"><label>\(V_1(A)\) = <input data-answer="-0.04"></label></div>
        (inputs may also sit inside a <table class="grid">)
        <div class="solution">…worked solution…</div>
      </div>

    Open (self-graded) — learner writes an attempt, reveals, then grades themself:
      <div class="q" data-type="open"> … <div class="solution">model answer</div></div>

  Page hooks (optional): <body data-lesson="0001">, <div class="quiz-bar"></div>.
  Index hook: <ol class="lesson-list"> items with data-lesson + a .p span for progress.
*/
(function () {
  'use strict';

  var PREFIX = 'rl538:';

  function load(key) {
    try { return JSON.parse(localStorage.getItem(PREFIX + key)) || {}; } catch (e) { return {}; }
  }
  function save(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function renderMath(root) {
    if (!window.renderMathInElement) return;
    window.renderMathInElement(root || document.body, {
      delimiters: [
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false
    });
  }

  // Accepts "0.25", "-1/4", "−0.3", "0,5", ".5"
  function parseNum(raw) {
    if (raw == null) return NaN;
    var s = String(raw).trim().replace(/−/g, '-').replace(/,/g, '.').replace(/\s+/g, '');
    var m = s.match(/^([-+]?\d*\.?\d+)(?:\/([-+]?\d*\.?\d+))?$/);
    if (!m) return NaN;
    var a = parseFloat(m[1]);
    return m[2] !== undefined ? a / parseFloat(m[2]) : a;
  }

  function within(user, answer, tolAttr) {
    if (isNaN(user) || isNaN(answer)) return false;
    var tol = tolAttr != null && tolAttr !== '' ? parseFloat(tolAttr) : Math.max(0.006, Math.abs(answer) * 0.01);
    return Math.abs(user - answer) <= tol + 1e-12;
  }

  function initQuiz() {
    var lesson = document.body.dataset.lesson;
    if (!lesson) return;
    var questions = Array.prototype.slice.call(document.querySelectorAll('.q'));
    if (!questions.length) return;

    var state = load(lesson);
    state.scores = state.scores || {};
    state.total = questions.length;
    save(lesson, state);

    var bar = document.querySelector('.quiz-bar');
    var scoreEl;
    if (bar) {
      scoreEl = el('span', 'score');
      var revealAll = el('button', 'btn quiet', 'Show all solutions');
      revealAll.type = 'button';
      revealAll.addEventListener('click', function () {
        var on = document.body.classList.toggle('show-all');
        revealAll.textContent = on ? 'Hide all solutions' : 'Show all solutions';
      });
      var reset = el('button', 'btn quiet', 'Reset my score');
      reset.type = 'button';
      reset.addEventListener('click', function () {
        state.scores = {};
        save(lesson, state);
        questions.forEach(function (q) {
          var badge = q.querySelector('.q-badge');
          if (badge) badge.textContent = '';
        });
        updateBar();
      });
      bar.appendChild(scoreEl);
      bar.appendChild(el('span', 'spacer'));
      bar.appendChild(revealAll);
      bar.appendChild(reset);
    }

    function updateBar() {
      if (!scoreEl) return;
      var ids = Object.keys(state.scores);
      var pts = ids.reduce(function (s, k) { return s + state.scores[k]; }, 0);
      scoreEl.textContent = 'First-try score: ' + fmt(pts) + ' / ' + ids.length +
        '  ·  attempted ' + ids.length + ' of ' + questions.length;
    }
    function fmt(x) { return Math.round(x * 10) / 10; }

    questions.forEach(function (q, i) {
      var id = q.id || ('q' + (i + 1));
      q.id = id;
      var type = q.dataset.type;
      var sol = q.querySelector('.solution');
      var head = q.querySelector('.q-head');
      var badge = el('span', 'q-badge');
      if (head) head.appendChild(badge);

      function showBadge() {
        if (state.scores[id] === undefined) { badge.textContent = ''; return; }
        var s = state.scores[id];
        badge.textContent = s === 1 ? 'first try: ✓' : s === 0 ? 'first try: ✗' : 'first try: ½';
      }
      showBadge();

      function record(score) {
        if (state.scores[id] !== undefined) return;
        state.scores[id] = score;
        save(lesson, state);
        showBadge();
        updateBar();
      }
      function reveal() { if (sol) sol.classList.add('shown'); }

      var feedback = el('div', 'feedback');
      feedback.setAttribute('aria-live', 'polite');
      var controls = el('div', 'q-controls');

      if (type === 'mcq') {
        var answer = q.dataset.answer;
        q.querySelectorAll('.opts > li').forEach(function (li) {
          var b = el('button', 'opt');
          b.type = 'button';
          var key = el('span', 'key', li.dataset.key);
          var body = el('span', 'body');
          while (li.firstChild) body.appendChild(li.firstChild);
          b.appendChild(key);
          b.appendChild(body);
          li.appendChild(b);
          b.addEventListener('click', function () {
            var ok = li.dataset.key === answer;
            b.classList.add(ok ? 'right' : 'wrong');
            record(ok ? 1 : 0);
            if (ok) {
              feedback.textContent = 'Correct.';
              feedback.className = 'feedback ok';
              q.classList.add('solved');
              reveal();
            } else {
              feedback.textContent = 'Not quite. Try another option, or reveal the explanation.';
              feedback.className = 'feedback bad';
            }
          });
        });
      } else if (type === 'num') {
        var inputs = Array.prototype.slice.call(q.querySelectorAll('input[data-answer]'));
        inputs.forEach(function (inp) {
          inp.setAttribute('inputmode', 'decimal');
          inp.setAttribute('autocomplete', 'off');
          if (!inp.placeholder) inp.placeholder = inp.closest('table') ? 'value' : 'e.g. 0.25 or 1/4';
          inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
        });
        var checkBtn = el('button', 'btn', 'Check');
        checkBtn.type = 'button';
        checkBtn.addEventListener('click', check);
        controls.appendChild(checkBtn);
        function check() {
          var right = 0;
          inputs.forEach(function (inp) {
            var ok = within(parseNum(inp.value), parseNum(inp.dataset.answer), inp.dataset.tol);
            inp.classList.toggle('ok', ok);
            inp.classList.toggle('bad', !ok);
            if (ok) right++;
          });
          var all = right === inputs.length;
          record(all ? 1 : right > 0 ? 0.5 : 0);
          if (all) {
            feedback.textContent = 'All correct.';
            feedback.className = 'feedback ok';
            q.classList.add('solved');
            reveal();
          } else {
            feedback.textContent = right + ' of ' + inputs.length + ' correct. Fix the red ones or reveal the solution.';
            feedback.className = 'feedback bad';
          }
        }
      } else if (type === 'open') {
        var ta = el('textarea', 'attempt');
        ta.placeholder = 'Write your answer first. Recalling it is what makes it stick.';
        var qText = q.querySelector('.q-text');
        if (qText) qText.insertAdjacentElement('afterend', ta);
        var revealBtn = el('button', 'btn', 'Reveal model answer');
        revealBtn.type = 'button';
        controls.appendChild(revealBtn);
        var grades = el('span', 'grades');
        grades.style.display = 'none';
        grades.appendChild(el('span', 'legend', 'How did you do?  '));
        [['Nailed it', 1, 'grade-1'], ['Partly', 0.5, 'grade-half'], ['Missed it', 0, 'grade-0']].forEach(function (g) {
          var gb = el('button', 'btn ' + g[2], g[0]);
          gb.type = 'button';
          gb.addEventListener('click', function () {
            record(g[1]);
            feedback.textContent = 'Recorded.';
            feedback.className = 'feedback ' + (g[1] === 1 ? 'ok' : 'bad');
            if (g[1] === 1) q.classList.add('solved');
          });
          grades.appendChild(gb);
          grades.appendChild(document.createTextNode(' '));
        });
        revealBtn.addEventListener('click', function () {
          reveal();
          revealBtn.style.display = 'none';
          grades.style.display = '';
        });
        controls.appendChild(grades);
      }

      if (type !== 'open') {
        var showBtn = el('button', 'btn quiet', 'Show solution');
        showBtn.type = 'button';
        showBtn.addEventListener('click', function () {
          if (state.scores[id] === undefined) record(0);
          reveal();
        });
        controls.appendChild(showBtn);
      }

      if (sol) {
        sol.parentNode.insertBefore(controls, sol);
        sol.parentNode.insertBefore(feedback, sol);
      } else {
        q.appendChild(controls);
        q.appendChild(feedback);
      }
    });

    updateBar();
  }

  function initIndex() {
    document.querySelectorAll('ol.lesson-list > li[data-lesson]').forEach(function (li) {
      var st = load(li.dataset.lesson);
      var p = li.querySelector('.p');
      if (!p || !st.total) return;
      var ids = Object.keys(st.scores || {});
      var pts = ids.reduce(function (s, k) { return s + st.scores[k]; }, 0);
      p.textContent = ids.length ? (Math.round(pts * 10) / 10) + ' / ' + ids.length + ' first-try (' + ids.length + ' of ' + st.total + ' tried)' : 'not started';
    });
  }

  function init() {
    renderMath(document.body);
    initQuiz();
    initIndex();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
