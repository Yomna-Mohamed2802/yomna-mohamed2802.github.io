// Shared navigation, progress and practice for the six study guides.
const Study = (() => {
  const AR = document.documentElement.lang === 'ar';
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const byId = id => document.getElementById(id);
  const view = id => byId('v-' + id);
  const subject = document.currentScript.dataset.subject;
  const read = (key, fallback = '') => {
    try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
  };
  function object(key) {
    try {
      const data = JSON.parse(read(key));
      if (data && typeof data === 'object' && !Array.isArray(data)) return data;
    } catch {}
    return {};
  }
  function write(key, value) {
    try { localStorage.setItem(key, value); return true; } catch { return false; }
  }
  const isChapter = id => /^(ch\d+|set)$/.test(id);
  const chapterNumber = id => id === 'set' ? '8' : id.slice(2);
  const tabKey = 'studyTab:' + subject;
  const chapterKey = 'studyChapter:' + subject;
  const nav = $('nav.tabs'), strip = $('.wrap', nav);
  const chapters = all('button[data-v]', strip).map(b => b.dataset.v).filter(isChapter);
  const blocks = sec => all('.block > h3', sec).map(h => h.parentElement).filter(b => !b.hidden && !b.closest('[hidden]'));
  const bank = ['sections', 'bank', 'pdfbank', 'assign', 'lab', 'exams', 'practical'];
  let active, chapter = read(chapterKey), refresh = () => {}, hideReminder = () => {};
  if (!chapters.includes(chapter)) chapter = chapters[0];
  const group = id => isChapter(id) ? 'chapters' : bank.includes(id) ? 'bank' : id;
  const label = id => $('button[data-v="' + id + '"]', strip).textContent.trim();
  function button(name, action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = name;
    if (action) b.addEventListener('click', action);
    return b;
  }
  // Ephemeral motivational toasts with a gentle chime on correct actions.
  const cheer = (() => {
    let audio;
    const el = document.createElement('div');
    el.id = 'studyCheer';
    el.className = 'study-cheer';
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-atomic', 'true');
    const msg = document.createElement('span');
    msg.className = 'sc-msg';
    const CHIMES = {
      ok: [[523.25, 0, .14, .045], [659.25, .08, .2, .05]],
      right: [[783.99, 0, .12, .05], [1046.5, .08, .22, .055]],
      streak: [[783.99, 0, .11, .05], [1046.5, .07, .12, .055], [1318.5, .15, .24, .06]],
      big: [[523.25, 0, .16, .05], [659.25, .1, .16, .055], [783.99, .2, .18, .06], [1046.5, .32, .38, .06]]
    };
    function play(kind = 'right') {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      try {
        audio ||= new Ctx();
        if (audio.state === 'suspended') audio.resume().catch(() => {});
        const t0 = audio.currentTime + 0.01;
        for (const [freq, at, dur, vol] of CHIMES[kind] || CHIMES.right) {
          const osc = audio.createOscillator(), gain = audio.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t0 + at);
          gain.gain.setValueAtTime(0.0001, t0 + at);
          gain.gain.exponentialRampToValueAtTime(vol, t0 + at + 0.014);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + at + dur);
          osc.connect(gain).connect(audio.destination);
          osc.start(t0 + at);
          osc.stop(t0 + at + dur + 0.03);
        }
      } catch {}
    }
    el.append(msg);
    document.body.append(el);
    const AD3IA = [
      'صلي ع النبي',
      'اللهم صل وسلم على نبينا محمد',
      'سبحان الله',
      'الحمد لله',
      'لا إله إلا الله',
      'أستغفر الله',
      'لا حول ولا قوة إلا بالله',
      'اللهم يسر ولا تعسر',
      'رب اشرح لي صدري ويسر لي أمري',
      'حسبي الله ونعم الوكيل',
      'توكلت على الله',
      'اللهم بارك',
      'ما شاء الله'
    ];
    const LINES = {
      ok: ['شطور', 'هانت اهو', 'الله المستعان', 'good job', 'جامدة والله', 'كمّلي كده', ...AD3IA],
      right: ['شطور', 'اصلا كتكوت اصلا', 'good job', 'amazing', 'mashallah', 'هتعدي والله', 'الله المستعان', 'تحفة والله', ...AD3IA],
      half: ['هانت اهو', 'u r almost there', 'نص المشوار خلص، كمّلي', 'اللهم يسر ولا تعسر'],
      one: ['هانت اهو', 'u r almost there', 'فاضل جزء واحد بس', 'اللهم يسر ولا تعسر'],
      chapter: ['congratulations', 'هتعدي والله', 'الماده دي قليلة الادب انا عارف', 'شطور', 'mashallah', ...AD3IA],
      allDone: ['congratulations', 'الماده دي قليلة الادب انا عارف', 'هتعدي والله', 'amazing', 'الحمد لله', 'ما شاء الله'],
      matchAll: ['اصلا كتكوت اصلا', 'amazing', 'good job', 'شطور', 'mashallah', ...AD3IA],
      quizAll: ['congratulations', 'amazing', 'شطور', 'هتعدي والله', 'الحمد لله', 'ما شاء الله', 'اللهم بارك']
    };
    const lastBy = {};
    const pick = key => {
      const list = LINES[key], n = list.length;
      let i = Math.floor(Math.random() * n);
      if (n > 1 && i === lastBy[key]) i = (i + 1) % n;
      lastBy[key] = i;
      return list[i];
    };
    let timer;
    function show(text, kind, soundKind, ms) {
      try {
        const sec = active && view(active);
        const k = sec && getComputedStyle(sec).getPropertyValue('--k').trim();
        if (k) el.style.setProperty('--k', k);
      } catch {}
      msg.textContent = text;
      el.dataset.kind = kind;
      el.classList.remove('show');
      void el.offsetWidth;
      el.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(() => el.classList.remove('show'), ms);
      play(soundKind);
    }
    return {
      ok: () => show(pick('ok'), 'ok', 'ok', 2500),
      right: (streak = 1) => {
        const text = streak === 3 ? 'شطور، 3 صح على التوالي' : streak === 5 ? 'mashallah، 5 صح ورا بعض' : pick('right');
        show(text, 'right', streak >= 3 ? 'streak' : 'right', 2500);
      },
      milestone: (left) => show(pick(left === 1 ? 'one' : 'half'), 'big', 'big', 3400),
      chapter: (allDone) => show(pick(allDone ? 'allDone' : 'chapter'), 'big', 'big', 4200),
      match: (ok, total, all) => all
        ? show(pick('matchAll'), 'big', 'big', 3600)
        : show('خدتي ' + ok + ' من ' + total + ' صح، كمّلي الباقي', 'right', 'ok', 2800),
      quizAll: () => show(pick('quizAll'), 'big', 'big', 4200),
      sound: play
    };
  })();
  // Matching exercises live in each page and report their score in .mscore.
  document.addEventListener('click', e => {
    const check = e.target.closest('[data-mcheck]');
    if (!check) return;
    const score = $('.mscore', check.closest('.mset'));
    const m = score && /^(\d+)\s*\/\s*(\d+)/.exec(score.textContent.trim());
    if (!m || !+m[2] || !+m[1]) return;
    cheer.match(+m[1], +m[2], +m[1] === +m[2]);
  });
  // Keep the original keys when moving solved sections into the bank.
  const sheets = all('.view .section-qa');
  if (sheets.length) {
    const sec = document.createElement('section');
    sec.id = 'v-sections';
    sec.className = 'view';
    sec.hidden = true;
    sec.style.setProperty('--k', 'var(--c4)');
    sec.innerHTML = '<div class="chap-head"><small>Question Bank</small><h2>Section questions</h2><p class="tr" dir="rtl">أسئلة السكاشن بالإجابات، مرتّبة حسب الشابتر.</p></div>';
    if (AR) sec.innerHTML = '<div class="chap-head"><small>بنك الأسئلة</small><h2>أسئلة السكاشن</h2><p>أسئلة السكاشن بالإجابات، مرتّبة حسب الفصل.</p></div>';
    for (const sheet of sheets) {
      sheet.dataset.origin = sheet.closest('.view').id;
      sec.append(sheet);
    }
    view('quiz').before(sec);
    const tab = button('Sections');
    tab.dataset.v = 'sections';
    tab.setAttribute('role', 'tab');
    tab.style.setProperty('--k', 'var(--c4)');
    strip.append(tab);
  }
  // Practice and lab assignments don't count towards completing a reading chapter.
  const essays = [];
  for (const id of chapters) {
    const sec = view(id);
    const sheet = sheets.find(b => b.dataset.origin === sec.id);
    for (const lab of all('.block.lab-end',sec)) {
      lab.dataset.origin = sec.id;
      if (sheet) sheet.after(lab);
      else view('lab').append(lab);
    }
    for (const essay of all('.block.essay',sec)) {
      essay.dataset.origin = sec.id;
      essay.dataset.filter = chapterNumber(id);
      essay.dataset.title = $('h3',essay).textContent.trim();
      $('h3',essay).textContent = label(id) + (AR ? ' · أسئلة مقالية متوقعة' : ' · Expected essay questions');
      byId('qsEssay').append(essay);
      essays.push(essay);
    }
  }
  byId('eFilters').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    for (const essay of essays) essay.hidden = b.dataset.f !== 'all' && b.dataset.f !== essay.dataset.filter;
    refresh();
  });
  const tabById = id => $('button[data-v="' + id + '"]', strip);
  if (!AR) {
    if (view('bank')) tabById('bank').textContent = sheets.length ? 'Exam questions' : 'Sections';
    if (view('pdfbank')) tabById('pdfbank').textContent = 'PDF practice';
  }
  const firstBank = bank.find(id => view(id));
  for (const id of bank) if (tabById(id)) strip.append(tabById(id));
  const tabs = all('button[data-v]', strip);
  const bar = document.createElement('div');
  bar.className = 'study-bar';
  nav.before(bar);
  const stages = document.createElement('div');
  stages.className = 'study-stages wrap';
  stages.setAttribute('role', 'group');
  stages.setAttribute('aria-label', AR ? 'خطة المذاكرة' : 'Study plan');
  bar.append(stages, nav);
  const unit = subject === 'english';
  const stageNames = AR
    ? {chapters: 'الفصول', quiz: 'أسئلة الفصول', bank: 'بنك الأسئلة', review: 'مراجعة الليلة'}
    : {chapters: unit ? 'Units' : 'Chapters', quiz: unit ? 'Unit questions' : 'Chapter questions', bank: 'Question bank', review: 'Night before'};
  for (const [id, name] of Object.entries(stageNames)) {
    const b = button(name, () => open(id === 'chapters' ? chapter : id === 'bank' ? firstBank : id));
    b.dataset.stage = id;
    stages.append(b);
  }
  if (view(firstBank)) {
    const picker = document.createElement('select');
    picker.className = 'bank-picker';
    picker.setAttribute('aria-label', AR ? 'الانتقال إلى أسئلة الفصل' : 'Jump to chapter questions');
    picker.add(new Option(AR ? 'اختاري فصلًا' : unit ? 'Choose a unit' : 'Choose a chapter', ''));
    for (const id of chapters) picker.add(new Option(label(id),id));
    picker.addEventListener('change', () => {
      if (picker.value) jumpToSheet(picker.value);
      picker.selectedIndex = 0;
    });
    $('.chap-head', view(firstBank)).after(picker);
  }
  function jumpToSheet(id) {
    const target = sheets.find(s => s.dataset.origin === 'v-' + id) || blocks(view(firstBank))[chapters.indexOf(id)];
    target?.scrollIntoView({block:'start',behavior:'instant'});
  }
  const quizHeading = $('.chap-head h2', view('quiz'));
  if (!AR) quizHeading.textContent = unit ? 'Unit questions' : 'Chapter questions';
  const practice = id => {
    const filter = chapterNumber(id);
    byId('eType').value = '';
    $('[data-qs="obj"]').click();
    $('#qFilters [data-f="' + filter + '"]')?.click();
  };
  function center() {
    const selected = $('[aria-selected="true"]', strip);
    if (!selected || nav.hidden) return;
    const r = selected.getBoundingClientRect(), s = strip.getBoundingClientRect();
    const delta = (r.left + r.width / 2) - (s.left + s.width / 2);
    if (Math.abs(delta) < 1) return;
    strip.scrollLeft += AR ? -delta : delta;
  }
  function select(id) {
    const stage = group(id);
    active = id;
    if (isChapter(id)) { chapter = id; write(chapterKey, id); }
    write(tabKey, id);
    for (const b of stages.children) b.setAttribute('aria-pressed', b.dataset.stage === stage);
    nav.hidden = stage !== 'chapters' && stage !== 'bank';
    for (const b of tabs) {
      const v = b.dataset.v;
      b.hidden = group(v) !== stage;
      b.tabIndex = v === id ? 0 : -1;
      b.id = 'tab-' + v;
      b.setAttribute('aria-selected', v === id);
      b.setAttribute('aria-controls', 'v-' + v);
      view(v).hidden = v !== id;
      view(v).setAttribute('role','tabpanel');
      view(v).setAttribute('aria-labelledby', b.id);
    }
    hideReminder();
    if (id === 'quiz' && byId('mList').children.length) practice(chapter);
    refresh();
    center();
  }
  function open(id) { tabById(id)?.click(); }
  function setUrl(id) {
    try { history.replaceState(null, '', '#' + id); } catch {}
  }
  for (const b of tabs) b.addEventListener('click', () => {
    select(b.dataset.v);
    setUrl(active);
    window.scrollTo({top:0,behavior:'instant'});
  });
  strip.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
    const items = tabs.filter(b => !b.hidden);
    const i = items.indexOf(e.target);
    if (i < 0) return;
    e.preventDefault();
    const step = e.key === 'ArrowLeft' ? (AR ? 1 : -1) : (AR ? -1 : 1);
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? items.length-1 :
      (i + step + items.length) % items.length;
    items[n].click();
    items[n].focus({preventScroll:true});
  });
  const known = id => tabs.some(b => b.dataset.v === id);
  const fromHash = () => {
    const id = location.hash.slice(1);
    if (id === 'bank' && !view('bank')) return firstBank;
    return known(id) ? id : byId(id)?.closest('section.view')?.id.slice(2);
  };
  const start = fromHash() || read(tabKey);
  select(known(start) ? start : chapter);
  addEventListener('hashchange', () => {
    const id = fromHash();
    if (id && id !== active) open(id);
  });
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--bar-height', bar.offsetHeight + 'px');
    center();
  }).observe(bar);
  for (const id of chapters) {
    const actions = document.createElement('div');
    actions.className = 'study-actions';
    actions.append(button(AR ? 'تدريب · ' + label(id) : 'Practice · ' + label(id), () => open('quiz')), button(AR ? 'أسئلة الفصل' : 'Section questions', () => {
      open(firstBank);
      jumpToSheet(id);
    }));
    view(id).append(actions);
  }
  function quiz(Q) {
    const key = 'studyQuiz:' + subject, list = byId('qList'), score = byId('qScore');
    const reset = byId('qReset'), filters = byId('qFilters');
    const done = object(key);
    // Store the question and option alongside each index so edits cannot misgrade past attempts.
    const valid = (q, a) => q && Array.isArray(a) && Number.isInteger(a[0]) && a[0]>=0 && a[0]<q[2].length &&
      a[1] === q[1] && a[2] === q[2][a[0]];
    for (const i of Object.keys(done)) if (!valid(Q[i], done[i])) delete done[i];
    let filter = 'all', mistakes = false, saved = true, quizStreak = 0;
    const inScope = i => filter === 'all' || String(Q[i][0]) === filter;
    const wrong = i => done[i] && done[i][0] !== Q[i][3];
    const review = button(AR ? 'راجعي الأخطاء' : 'Review mistakes', () => { mistakes = !mistakes; render(); });
    review.className = 'btn ghost';
    const tools = document.createElement('div');
    tools.className = 'practice-tools';
    reset.before(tools);
    tools.append(review, reset);
    score.setAttribute('role','status');
    function update() {
      const ids = Object.keys(done).filter(inScope);
      const errors = ids.filter(wrong).length;
      const total = Q.filter((q,i) => inScope(i)).length;
      score.textContent = AR
        ? 'النتيجة: ' + (ids.length-errors) + ' / ' + ids.length + ' (من ' + total + ' سؤالًا)' + (saved ? '' : ' · مش قادرة أحفظ على الجهاز ده')
        : (ids.length-errors) + ' correct · ' + ids.length + ' of ' + total + ' answered' + (saved ? '' : ' · Could not save on this device');
      review.textContent = AR
        ? (mistakes ? 'اعرضي كل الأسئلة' : 'راجعي الأخطاء (' + errors + ')')
        : (mistakes ? 'Show all questions' : 'Review mistakes (' + errors + ')');
      review.disabled = !mistakes && !errors;
      review.setAttribute('aria-pressed', mistakes);
      reset.disabled = !ids.length;
      reset.textContent = AR
        ? (mistakes ? 'أعيدي المحاولة في الأخطاء' : filter === 'all' ? 'إعادة تعيين كل الإجابات' : 'إعادة تعيين إجابات هذا الفصل')
        : (mistakes ? 'Retry mistakes' : filter === 'all' ? 'Reset all answers' : 'Reset this ' + (filter === '13' ? 'lab' : unit ? 'unit' : 'chapter'));
    }
    function mark(el, i) {
      const q = Q[i], answer = done[i][0];
      all('.opts button',el).forEach((b,j) => {
        b.disabled = true;
        if (j === q[3]) b.classList.add('right');
        else if (j === answer) b.classList.add('wrong');
      });
      const why = $('.why',el);
      why.hidden = false;
      why.innerHTML = AR
        ? (answer === q[3] ? '<b>صح ✓</b> ' : '<b>غلط ✗</b> الإجابة: <span dir="auto">' + q[2][q[3]] + '</span>. ') + q[4]
        : (answer === q[3] ? '<b>صح ✓</b> ' : '<b>غلط ✗</b> الإجابة: <span dir="ltr">' + q[2][q[3]] + '</span>. ') + q[4];
    }
    const tags = Object.fromEntries(all('button',filters).map(b => [b.dataset.f,b.textContent]));
    function render() {
      list.innerHTML = Q.map((q,i) => ({q,i})).filter(({i}) => inScope(i) && (!mistakes || wrong(i))).map(({q,i},n) => {
        const tag = tags[q[0]];
        const type = AR
          ? (/^صح أم خطأ/.test(q[1]) ? 'صح/خطأ' : /____/.test(q[1]) ? 'أكملي الفراغ' : 'اختيار متعدد')
          : (/^True or False/i.test(q[1]) ? 'True/False' : /____/.test(q[1]) ? 'Fill in' : /^What is printed/.test(q[1]) ? 'Output' : 'MCQ');
        return '<div class="q" data-i="'+i+'"><p>'+(n+1)+'. <span class="pill">'+tag+'</span> <span class="pill">'+type+'</span> '+q[1]+'</p><div class="opts">'+
          q[2].map((o,j)=>'<button type="button" data-j="'+j+'">'+o+'</button>').join('')+'</div><div class="why note" hidden></div></div>';
      }).join('');
      for (const el of list.children) if (done[el.dataset.i]) mark(el,el.dataset.i);
      update();
    }
    list.addEventListener('click', e => {
      const b = e.target.closest('.opts button');
      if (!b || b.disabled) return;
      const el = b.closest('.q'), i = el.dataset.i, j = +b.dataset.j;
      done[i] = [j, Q[i][1], Q[i][2][j]];
      saved = write(key,JSON.stringify(done));
      const right = j === Q[i][3];
      if (!right) quizStreak = 0;
      mark(el,i);
      update();
      if (right) {
        quizStreak++;
        const allRight = Q.every((q,k) => !inScope(k) || (done[k] && done[k][0] === q[3]));
        if (allRight) { quizStreak = 0; cheer.quizAll(); }
        else cheer.right(quizStreak);
      }
    });
    reset.addEventListener('click', () => {
      if (!mistakes && !confirm(AR
        ? 'أعيدي تعيين الإجابات لـ' + (filter === 'all' ? 'كل الفصول' : '«' + $('#qFilters [aria-pressed="true"]').textContent + '»') + '؟'
        : 'Reset answers for ' + (filter === 'all' ? 'all chapters' : $('#qFilters [aria-pressed="true"]').textContent) + '?')) return;
      for (const i of Object.keys(done)) if (inScope(i) && (!mistakes || wrong(i))) delete done[i];
      saved = write(key,JSON.stringify(done));
      mistakes = false;
      quizStreak = 0;
      render();
    });
    filters.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      filter = b.dataset.f;
      mistakes = false;
      quizStreak = 0;
      all('button',filters).forEach(x => x.setAttribute('aria-pressed', x === b));
      for (const set of all('#mList .mset')) set.hidden = filter !== 'all' && set.dataset.ch !== filter;
      byId('mList').closest('.block').hidden = !$('#mList .mset:not([hidden])');
      $('#eFilters [data-f="' + filter + '"]')?.click();
      render();
    });
    render();
  }
  function progress() {
    const key = 'studied:' + subject;
    const load = () => object(subject === 'networking' && !read(key) ? 'netStudied' : key);
    let done = load(), timer, observer, unsaved = false;
    const toc = byId('toc');
    const reminder = document.createElement('aside');
    reminder.id = 'studyReminder';
    reminder.setAttribute('role','status');
    reminder.innerHTML = '<div class="sr-card"><div class="sr-txt"><b class="sr-title"></b><span class="sr-body"></span></div><div class="sr-actions"><button class="sr-cta" type="button"></button><button class="sr-close" type="button" aria-label="إغلاق">✕</button></div></div>';
    document.body.append(reminder);
    hideReminder = () => {
      clearTimeout(timer);
      reminder.classList.remove('show');
      document.documentElement.classList.remove('study-reminder-open');
    };
    $('.sr-close',reminder).onclick = hideReminder;
    document.addEventListener('keydown',e => { if(e.key==='Escape') hideReminder(); });
    const checks = sec => all('.studied-row .studied',sec);
    const checked = b => !!done[b.dataset.key];
    const complete = id => {
      const bs = checks(view(id));
      return bs.length > 0 && bs.every(checked);
    };
    const term = unit ? 'الوحدة' : AR ? 'الفصل' : 'الشابتر';
    function celebrate(id) {
      const count = chapters.filter(complete).length, finished = count === chapters.length;
      $('.sr-title',reminder).textContent = finished ? 'برافو! خلّصتي شرح المادة كلها 🎉' : 'برافو! خلّصتي ' + term + ' 🎉';
      $('.sr-body',reminder).textContent = finished ? 'دلوقتي دور بنك الأسئلة. ابدئي بالسكاشن وراجعي اللي وقّفك.' :
        (count === chapters.length-1 ? (AR ? 'فاضل فصل واحد! ' : unit ? 'فاضل وحدة واحدة! ' : 'فاضل شابتر واحد! ') : count >= chapters.length/2 ? 'وصلتي لنص الطريق! ' : '') + (AR
          ? 'جرّبي تحلّي أسئلة الفصل ده عشان تثبّتي اللي ذاكرتيه.'
          : 'جرّبي تحلّي على ' + term + (unit ? ' دي' : ' ده') + ' عشان تثبّتي اللي ذاكرتيه.');
      const cta = $('.sr-cta',reminder);
      cta.textContent = finished ? 'افتحي بنك الأسئلة' : (AR ? 'حلّي أسئلة الفصل' : 'حلّي أسئلة ' + term);
      cta.onclick = () => { if(active === id) open(finished ? firstBank : 'quiz'); };
      reminder.classList.add('show');
      document.documentElement.classList.add('study-reminder-open');
      cheer.chapter(finished);
      timer = setTimeout(hideReminder, 14000);
    }
    const paint = b => {
      b.setAttribute('aria-pressed', checked(b));
      b.textContent = checked(b) ? (AR ? '✓ تمت المذاكرة' : '✓ Studied') : (AR ? 'علّميها كمذاكرة' : 'Mark as studied');
      $('h3', b.closest('.block')).classList.toggle('isdone',checked(b));
    };
    let n = 0;
    for (const h of all('section.view .block > h3')) {
      const block = h.parentElement, sec = block.closest('.view'), id = sec.id.slice(2);
      if (!block.id) block.id = 'study-' + (++n);
      const k = (block.dataset.origin || sec.id) + '|' + (block.dataset.title || h.textContent.trim());
      const title = document.createElement('span');
      title.className = 'h3t';
      title.append(...h.childNodes);
      h.append(title);
      h.insertAdjacentHTML('beforeend','<span class="h3done">' + (AR ? '✓ تمت المذاكرة' : '✓ Studied') + '</span>');
      const row = document.createElement('div');
      row.className = 'studied-row';
      const message = document.createElement('span');
      message.dir = 'rtl';
      message.setAttribute('role','status');
      const b = button('', () => {
        hideReminder();
        const becomingDone = !checked(b);
        if (!unsaved) done = load();
        if (becomingDone) done[k] = 1; else delete done[k];
        const saved = write(key,JSON.stringify(done));
        unsaved = !saved;
        for (const item of checks(sec)) paint(item);
        refresh();
        message.textContent = '';
        if (becomingDone) {
          if (isChapter(id)) {
            const bs = checks(sec), left = bs.length - bs.filter(checked).length;
            if (!left) celebrate(id);
            else if (left === 1) {
              message.textContent = 'قربتي تخلّصي، فاضل جزء واحد!';
              cheer.milestone(1);
            } else if (left === Math.floor(bs.length / 2)) {
              message.textContent = 'برافو، وصلتي لنص ' + term + '!';
              cheer.milestone(left);
            } else cheer.ok();
          } else cheer.ok();
        }
        if (!saved) message.textContent = 'التقدّم مش محفوظ على الجهاز.';
      });
      b.className = 'studied';
      b.dataset.key = k;
      row.append(message,b);
      block.append(row);
      paint(b);
    }
    // Chapter questions: one studied check per chapter (taken from the quiz filter bar) instead of
    // the two whole-section blocks, so progress is tracked chapter by chapter.
    const quiz = view('quiz'), quizFilters = byId('qFilters');
    const quizChapters = quizFilters ? all('button[data-f]', quizFilters)
      .filter(b => b.dataset.f && b.dataset.f !== 'all')
      .map(b => ({f: b.dataset.f, name: b.textContent.trim()})) : [];
    const quizKey = f => 'quiz|' + f;
    const quizDone = c => !!done[quizKey(c.f)];
    let quizCard = null, quizCount = null, quizBar = null;
    function paintQuiz() {
      if (!quizCard) return;
      let count = 0;
      for (const b of all('.qc-item', quizCard)) {
        const on = !!done[quizKey(b.dataset.f)];
        if (on) count++;
        b.setAttribute('aria-pressed', on);
      }
      const total = quizChapters.length, pct = total ? Math.round(count * 100 / total) : 0;
      quizCount.textContent = AR ? count + ' من ' + total + ' · ' + pct + '%' : count + ' / ' + total + ' · ' + pct + '%';
      quizBar.style.width = pct + '%';
      const stage = $('[data-stage="quiz"]', stages);
      if (stage) stage.dataset.count = count + '/' + total;
    }
    function toggleQuiz(f, fromToc) {
      hideReminder();
      if (!unsaved) done = load();
      const k = quizKey(f), on = !done[k];
      if (on) done[k] = 1; else delete done[k];
      const saved = write(key, JSON.stringify(done));
      unsaved = !saved;
      build();
      const total = quizChapters.length, count = quizChapters.filter(quizDone).length;
      if (on) {
        if (count === total) cheer.chapter(true);
        else if (count === total - 1) cheer.milestone(1);
        else cheer.ok();
      }
      if (fromToc) {
        const link = all('a[data-quiz="' + f + '"]', toc).filter(a => a.offsetParent !== null)[0];
        try { link?.focus({preventScroll: true}); } catch {}
      }
    }
    if (quiz && quizChapters.length) {
      quizCard = document.createElement('div');
      quizCard.id = 'quizCheck';
      quizCard.className = 'block quiz-check';
      quizCard.innerHTML = '<div class="qc-head"><div class="qc-titles"><b class="qc-title"></b><span class="qc-sub"></span></div><span class="qc-count" role="status"></span></div><div class="qc-bar" aria-hidden="true"><i></i></div><div class="qc-grid"></div>';
      $('.qc-title', quizCard).textContent = AR ? (unit ? 'تشيك الوحدات' : 'تشيك الشابترات') : (unit ? 'Unit checklist' : 'Chapter checklist');
      const sub = $('.qc-sub', quizCard);
      sub.textContent = 'علّمي كل ' + (unit ? 'وحدة' : 'شابتر') + ' خلّصتي ' + (unit ? 'أسئلتها' : 'أسئلته');
      sub.dir = 'rtl';
      quizCount = $('.qc-count', quizCard);
      quizBar = $('.qc-bar i', quizCard);
      const grid = $('.qc-grid', quizCard);
      for (const c of quizChapters) {
        const b = button('', () => toggleQuiz(c.f, false));
        b.className = 'qc-item';
        b.dataset.f = c.f;
        b.innerHTML = '<span class="dot" aria-hidden="true"></span><span class="qc-name"></span>';
        b.lastChild.textContent = c.name;
        grid.append(b);
      }
      const tabsEl = $('.qtabs', quiz);
      if (tabsEl) tabsEl.before(quizCard); else $('.chap-head', quiz).after(quizCard);
    }
    const jump = block => {
      const qs = block.closest('.qs');
      if (qs?.hidden) $('[data-qs="' + (qs.id === 'qsObj' ? 'obj' : 'essay') + '"]').click();
      const details = $('.toc-mob',toc);
      if (details) details.open = false;
      block.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    };
    function build() {
      const sec = view(active);
      const quizView = active === 'quiz' && quizCard;
      const items = quizView ? [] : blocks(sec).filter(b => !b.hidden && !b.closest('.pb-block[hidden]'));
      const total = quizView ? quizChapters.length : items.length;
      const count = quizView ? quizChapters.filter(quizDone).length : items.filter(b => checked($('.studied',b))).length;
      const pct = total ? Math.round(count*100/total) : 0;
      const detailsWasOpen = $('.toc-mob',toc)?.open;
      toc.style.setProperty('--k',getComputedStyle(sec).getPropertyValue('--k'));
      toc.innerHTML = '<div class="toc-in"><div class="toc-h">' + (AR ? 'في هذه الصفحة' : 'On this page') + '</div><div class="toc-pt"><b></b></div><div class="toc-prog"><i></i></div><div class="toc-pt summary"></div></div><details class="toc-mob"><summary></summary></details>';
      if (detailsWasOpen) $('.toc-mob',toc).open = true;
      $('.toc-pt b',toc).textContent = $('.chap-head h2',sec).textContent;
      $('.toc-prog i',toc).style.width = pct + '%';
      $('.summary',toc).textContent = AR
        ? count + ' من ' + total + (quizView ? ' شابتر تمت مذاكرتها · ' : ' تمت مذاكرتها · ') + pct + '%'
        : count+' of '+total+(quizView ? (unit ? ' units' : ' chapters') : '')+' studied · '+pct+'%';
      $('summary',toc).textContent = AR
        ? 'المحتويات · ' + count + '/' + total + ' تمت مذاكرتها'
        : 'Contents · '+count+'/'+total+' studied';
      const list = document.createElement('ol');
      if (quizView) {
        for (const c of quizChapters) {
          const li = document.createElement('li'), a = document.createElement('a'), on = quizDone(c);
          a.href = '#' + quizCard.id;
          a.dataset.quiz = c.f;
          a.setAttribute('role', 'checkbox');
          a.setAttribute('aria-checked', on);
          a.classList.toggle('done', on);
          a.title = AR ? (on ? 'إلغاء التشيك' : 'علّميها كخلّصت') : (on ? 'Unmark chapter' : 'Mark chapter as done');
          a.innerHTML = '<span class="dot"></span><span></span>';
          a.lastChild.textContent = c.name;
          li.append(a);
          list.append(li);
        }
      } else {
        for (const block of items) {
          const li = document.createElement('li'), a = document.createElement('a');
          a.href = '#' + block.id;
          a.dataset.id = block.id;
          a.classList.toggle('done',checked($('.studied',block)));
          a.innerHTML = '<span class="dot"></span><span></span>';
          a.lastChild.textContent = $('.h3t',block).textContent.replace('★','').trim();
          li.append(a);
          list.append(li);
        }
      }
      $('.toc-in',toc).append(list);
      $('.toc-mob',toc).append(list.cloneNode(true));
      observer?.disconnect();
      if (!quizView) {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) if(entry.isIntersecting)
            all('.toc-in a',toc).forEach(a => a.classList.toggle('cur',a.dataset.id === entry.target.id));
        },{rootMargin:'-110px 0px -55% 0px'});
        items.forEach(b => observer.observe(b));
      }
      const finished = chapters.filter(complete);
      $('[data-stage="chapters"]',stages).dataset.count = finished.length + '/' + chapters.length;
      chapters.forEach(id => tabById(id).classList.toggle('is-complete',finished.includes(id)));
      paintQuiz();
      const summary = {total:chapters.length, count:finished.length, title:label(chapter), id:chapter};
      write('studySummary:'+subject, JSON.stringify(summary));
    }
    toc.addEventListener('click',e => {
      const a = e.target.closest('a[data-id], a[data-quiz]');
      if (!a) return;
      e.preventDefault();
      if (a.hasAttribute('data-quiz')) toggleQuiz(a.dataset.quiz, true);
      else jump(byId(a.dataset.id));
    });
    refresh = build;
    document.addEventListener('qschange', () => { if (active === 'quiz') build(); });
    document.addEventListener('bankfilter', () => { if (active === 'pdfbank') build(); });
    if (active === 'quiz') practice(chapter);
    build();
    addEventListener('storage', e => {
      if (e.key !== key && e.key !== null) return;
      done = load();
      all('.studied-row .studied').forEach(paint);
      hideReminder();
      build();
    });
    const top = button(AR ? '↑ للأعلى' : '↑ Top', () => window.scrollTo({top:0}));
    top.className = 'totop';
    document.body.append(top);
    addEventListener('scroll', () => top.classList.toggle('show',scrollY > 700), {passive:true});
  }
  return {tabs, quiz, progress, cheer, current: () => active};
})();
