/* "Ask about me" FAQ chat. Answers come only from the entries below, so it never says anything untrue. */
(function () {
  var EMAIL = 'mathurlavanya17@gmail.com';

  var FAQ = [
    { id: 'intro', q: 'Who is Lavanya?',
      k: ['who is', 'who', 'introduce', 'summary', 'yourself', 'hi', 'hello', 'hey', '~background', '~about'],
      a: 'Lavanya is an Associate PM candidate in Chicago, finishing an M.S. in Product Design & Development Management at Northwestern (’27). She pairs a business background (MBA) with hands-on user research, and her product work focuses on healthcare and AI.',
      next: ['roles', 'project', 'auth'] },
    { id: 'roles', q: 'What roles is she looking for?',
      k: ['role', 'roles', 'looking', 'seeking', 'available', 'availability', 'start', 'when', 'full-time', 'full time', 'contract', 'job', 'hire', 'hiring', 'open to', 'product operations', 'product ops', 'operations'],
      a: 'Full-time or contract roles as an Associate Product Manager, Product Operations Manager or 0-to-1 Product Manager, starting June 2027, based in Chicago.',
      next: ['auth', 'project', 'contact'] },
    { id: 'auth', q: 'Does she need visa sponsorship?',
      k: ['visa', 'sponsor', 'sponsorship', 'authorization', 'authorized', 'work permit', 'eligible', 'h1b', 'citizen', 'green card', 'legal'],
      a: 'No. Lavanya is awaiting authorization to work in the U.S. and will not require sponsorship, now or in the future.',
      next: ['roles', 'contact'] },
    { id: 'project', q: 'What’s her strongest project?',
      k: ['project', 'strongest', 'best', 'case study', 'portfolio', 'line of sight', 'work sample', 'example'],
      a: 'Line of Sight, a healthcare analytics product. She led discovery across 30+ interviews, wrote the PRDs and a prioritized backlog with HIPAA/FHIR requirements, and scoped the MVP with an AI/ML engineer.',
      link: ['/case-studies/line-of-sight.html', 'Read the Line of Sight case study'],
      next: ['zebra', 'pm', 'ai'] },
    { id: 'scale', q: 'Has she built an AI product herself?',
      k: ['built', 'build', 'builder', 'ask my scale', 'omron', 'scale', 'chatbot', 'chat bot', 'bot', 'n8n', 'supabase', 'vercel', 'shipped app', 'live app'],
      a: 'Yes. Ask My Scale is a live AI assistant that answers patients’ questions about a body composition scale using only its manual. She prototyped it in n8n, then rebuilt it with Claude Code as a team of Claude agents on Supabase and Vercel. It caught all 8 emergencies in 34 safety tests and leaked nothing in 32 privacy tests.',
      link: ['/case-studies/ask-my-scale.html', 'Read the Ask My Scale case study'],
      next: ['ai', 'project'] },
    { id: 'zebra', q: 'What is she working on now?',
      k: ['right now', 'current', 'currently', 'zebra', 'capstone', 'ongoing', 'working on', 'latest', '~now'],
      a: 'An industry capstone with Zebra Technologies through Northwestern. Discovery is done: 24 interviews narrowed the work to one clear problem, a beachhead persona and their journey, and competitive mapping and market sizing pointed to a potential opportunity. Concept design and solutioning are now in progress.',
      link: ['/case-studies/zebra.html', 'Read the Zebra capstone case study'],
      next: ['project', 'how'] },
    { id: 'pm', q: 'What product experience does she have?',
      k: ['pm experience', 'product experience', 'intern', 'internship', 'northstarz', 'novelio', 'shipped', 'air india', 'sats', '~experience', '~worked'],
      a: 'As a Product Intern at Northstarz.AI she co-owned an AI recruitment dashboard from concept to shipped feature and ran evals that took the model’s predictability score to 90%. At Air India SATS, a product-adjacent role in B2B SaaS and service learning products, she rolled out a learning product that raised the Net Promoter Score of high-value clients by 70%.',
      next: ['project', 'ai', 'skills'] },
    { id: 'ai', q: 'What AI experience does she have?',
      k: ['ai', 'artificial', 'llm', 'machine learning', 'ml', 'eval', 'evals', 'rag', 'agent', 'agents', 'claude', 'gpt', 'prompt', 'genai'],
      a: 'She ran offline and online evals on an AI recruitment model at Northstarz.AI, scoped an AI-driven MVP for Line of Sight, and built Ask My Scale, a live multi-agent assistant, with Claude Code, n8n, Supabase and Vercel.',
      next: ['scale', 'skills'] },
    { id: 'health', q: 'Does she know healthcare?',
      k: ['healthcare', 'health', 'medical', 'hospital', 'clinical', 'hipaa', 'fhir', 'medtech', 'femtech', 'patient'],
      a: 'Yes. She built HIPAA, FHIR and SMART on FHIR compliance requirements into Line of Sight, built Ask My Scale for patients using a connected health device, and did a UX teardown of NinthMoon’s reproductive-care app.',
      link: ['/case-studies/ninthmoon.html', 'See the NinthMoon teardown'],
      next: ['project', 'skills'] },
    { id: 'skills', q: 'What tools and skills does she use?',
      k: ['skill', 'tool', 'stack', 'figma', 'jira', 'sql', 'amplitude', 'tableau', 'toolkit', '~know'],
      a: 'Discovery (interviews, usability testing, Qualtrics), strategy (opportunity sizing, PRDs, roadmaps, MoSCoW), design (Figma, Miro), data (A/B testing, SQL, Amplitude, Tableau) and AI (evals, RAG, agents). The full list is in her product toolkit.',
      link: ['/#toolkit', 'Open her product toolkit'],
      next: ['ai', 'health'] },
    { id: 'why', q: 'Why product management?',
      k: ['why pm', 'why product', 'product management', 'transition', 'switch', 'pivot', 'career change', 'motivation', '~why', '~career'],
      a: 'Her path ran through HR, learning and marketing across India, Canada and the U.S. The common thread was understanding people and helping teams act together. Product management is where those meet business outcomes.',
      next: ['how', 'pm'] },
    { id: 'how', q: 'How does she work?',
      k: ['how does she work', 'work style', 'style', 'approach', 'strength', 'personality', 'describe her', 'values', 'human centered', 'design thinking', 'desirability', 'feasibility', 'viability', 'framework', 'philosophy', '~team', '~teams'],
      a: 'Grounded in the human-centered design of her Northwestern MPD² program, she tests every decision for desirability (do people want it?), feasibility (can we build it?) and viability (should the business do it?). In three words she’s empathetic, iterative and a storyteller.',
      next: ['why', 'project'] },
    { id: 'edu', q: 'What’s her education?',
      k: ['education', 'degree', 'school', 'university', 'northwestern', 'mba', 'study', 'studied', 'graduate', 'graduation', 'gpa', 'masters'],
      a: 'M.S. Product Design & Development Management, Northwestern (expected 2027); PG Degree in HR Management with honors, Conestoga College, Canada; MBA, NMIMS; BBA with honors, GGSIP University.',
      next: ['roles', 'skills'] },
    { id: 'pay', q: 'What are her salary expectations?',
      k: ['salary', 'pay', 'compensation', 'rate', 'expectation', 'expectations', 'money', 'ctc'],
      a: 'Lavanya is happy to discuss compensation directly. The best way to reach her is email.',
      email: true, next: ['roles', 'contact'] },
    { id: 'where', q: 'Where is she based?',
      k: ['~where', 'located', 'location', 'based', 'city', 'relocate', 'relocation', 'remote', 'remotely', 'hybrid', 'onsite', 'chicago'],
      a: 'She’s based in Chicago, IL. For questions about remote, hybrid or relocation, email her directly.',
      email: true, next: ['roles', 'auth'] },
    { id: 'resume', q: 'Can I see her résumé?',
      k: ['resume', 'résumé', 'cv', 'pdf', 'download'],
      a: 'Yes, here it is.',
      link: ['/assets/Lavanya_Mathur_Resume.pdf', 'Download résumé (PDF)', true],
      next: ['contact', 'roles'] },
    { id: 'contact', q: 'How do I contact her?',
      k: ['contact', 'reach', 'email', 'mail', 'linkedin', 'call', 'phone', 'connect', 'interview', 'schedule', '~talk'],
      a: 'Email is best: ' + EMAIL + '. You can also find her on LinkedIn.',
      email: true, link: ['https://linkedin.com/in/lavanyamathur', 'LinkedIn ↗'],
      next: ['resume', 'roles'] }
  ];
  var byId = {}; FAQ.forEach(function (f) { byId[f.id] = f; });
  var STARTERS = ['roles', 'auth', 'project', 'zebra'];

  function norm(s) { return ' ' + s.toLowerCase().replace(/[^a-z0-9+ ]+/g, ' ').replace(/\s+/g, ' ') + ' '; }
  function match(text) {
    var t = norm(text), best = null, bestScore = 0;
    FAQ.forEach(function (f) {
      var score = 0;
      f.k.forEach(function (k) {
        var weak = k.charAt(0) === '~', w = norm(weak ? k.slice(1) : k).trim();
        // A phrase counts double, a broad word like "how" or "about" counts half; plurals match too.
        if (t.indexOf(' ' + w + ' ') !== -1 || t.indexOf(' ' + w + 's ') !== -1) score += weak ? 0.5 : (w.indexOf(' ') > -1 ? 2 : 1);
      });
      if (score > bestScore) { bestScore = score; best = f; }
    });
    return best;
  }

  // Build the widget
  var root = document.createElement('div');
  root.className = 'chat';
  root.innerHTML =
    '<button class="chat-fab" type="button" aria-expanded="false" aria-controls="chat-panel">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>' +
      '<span>Ask about me</span></button>' +
    '<section class="chat-panel" id="chat-panel" role="dialog" aria-label="Ask about Lavanya" hidden>' +
      '<header class="chat-top"><div><b>Ask about Lavanya</b><small>Quick answers for recruiters</small></div>' +
      '<button class="chat-close" type="button" aria-label="Close chat">×</button></header>' +
      '<div class="chat-log" aria-live="polite"></div>' +
      '<form class="chat-form"><label class="sr-only" for="chat-input">Type a question</label>' +
      '<input id="chat-input" type="text" autocomplete="off" placeholder="Type a question…">' +
      '<button type="submit" aria-label="Send">→</button></form>' +
    '</section>';
  document.body.appendChild(root);

  var fab = root.querySelector('.chat-fab'), panel = root.querySelector('.chat-panel'),
      log = root.querySelector('.chat-log'), form = root.querySelector('.chat-form'),
      input = root.querySelector('#chat-input'), started = false;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

  function copyBtn() {
    var b = el('button', 'chat-chip', 'Copy email'); b.type = 'button';
    b.addEventListener('click', function () {
      var done = function () { b.textContent = 'Copied ✓'; setTimeout(function () { b.textContent = 'Copy email'; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(EMAIL).then(done, function () { b.textContent = EMAIL; });
      else b.textContent = EMAIL;
    });
    return b;
  }

  function chips(ids) {
    var wrap = el('div', 'chat-chips');
    ids.forEach(function (id) {
      var b = el('button', 'chat-chip', byId[id].q); b.type = 'button';
      b.addEventListener('click', function () { ask(byId[id].q, byId[id]); });
      wrap.appendChild(b);
    });
    return wrap;
  }

  function bot(text, f) {
    var m = el('div', 'msg bot'); m.appendChild(el('p', null, text));
    if (f && (f.link || f.email)) {
      var act = el('div', 'chat-chips');
      if (f.link) {
        var a = el('a', 'chat-chip link', f.link[1]); a.href = f.link[0];
        if (f.link[2]) a.setAttribute('download', '');
        if (/^https?:/.test(f.link[0])) { a.target = '_blank'; a.rel = 'noopener'; }
        act.appendChild(a);
      }
      if (f.email) act.appendChild(copyBtn());
      m.appendChild(act);
    }
    log.appendChild(m);
  }

  function ask(text, f) {
    log.appendChild(el('div', 'msg me', text));
    f = f || match(text);
    if (f) { bot(f.a, f); log.appendChild(chips(f.next)); }
    else {
      bot('I don’t have an answer for that one yet. Lavanya would be glad to answer it herself: ' + EMAIL, { email: true });
      log.appendChild(chips(STARTERS));
    }
    log.scrollTop = log.scrollHeight;
  }

  function open(show) {
    panel.hidden = !show;
    fab.setAttribute('aria-expanded', show);
    root.classList.toggle('open', show);
    if (show && !started) {
      started = true;
      bot('Hi! I can answer common questions about Lavanya. Pick one or type your own.');
      log.appendChild(chips(STARTERS));
    }
    if (show) input.focus(); else fab.focus();
  }

  fab.addEventListener('click', function () { open(panel.hidden); });
  root.querySelector('.chat-close').addEventListener('click', function () { open(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) open(false); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = input.value.trim(); if (!v) return;
    input.value = ''; ask(v);
  });
})();
