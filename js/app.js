/* Topic catalog navigation and PWA controller. */
(() => {
  const topics = window.studyTopics || [];
  const allSections = topics.flatMap(topic => topic.sections || []);
  const nav = document.getElementById('navigation');
  const article = document.getElementById('studyContent');

  topics.forEach((topic, index) => {
    const group = document.createElement('div');
    group.className = 'topic-group';
    const topicLink = document.createElement('a');
    topicLink.className = 'topic-link';
    topicLink.href = '#' + (topic.sections && topic.sections[0] ? topic.sections[0].id : 'home');
    topicLink.innerHTML = '<span class="topic-number">' + String(index + 1).padStart(2, '0') + '</span><span>' + topic.title + '</span>';
    group.appendChild(topicLink);

    const sectionNav = document.createElement('div');
    sectionNav.className = 'topic-sections';
    (topic.sections || []).forEach(section => {
      const link = document.createElement('a');
      link.href = '#' + section.id;
      link.textContent = section.title;
      sectionNav.appendChild(link);
      const node = document.createElement('section');
      node.className = 'study-section';
      node.id = section.id;
      node.innerHTML = '<h2>' + section.title + '</h2>' + section.body + (topic.source ? '<div class="source-attribution"><strong>Source:</strong> ' + topic.source.publisher + ' — <a href="' + topic.source.url + '" target="_blank" rel="noopener noreferrer">' + topic.source.title + '</a>. Study notes summarize the source; this is not a verbatim reproduction.</div>' : '');
      article.appendChild(node);
    });
    if (topic.source) {
      const source = document.createElement('a');
      source.className = 'topic-source-link';
      source.href = topic.source.url;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      source.textContent = 'Original source: GotQuestions.org ↗';
      source.setAttribute('aria-label', 'Open original GotQuestions.org article: ' + topic.title);
      group.appendChild(source);
    }
    group.appendChild(sectionNav);
    nav.appendChild(group);
  });

  const futureNote = document.createElement('div');
  futureNote.className = 'future-topics-note';
  futureNote.textContent = 'More study topics will be added here';
  nav.appendChild(futureNote);

  const sidebar = document.getElementById('sidebar');
  document.getElementById('menuToggle').addEventListener('click', () => sidebar.classList.toggle('open'));
  nav.addEventListener('click', event => { if (event.target.closest('a')) sidebar.classList.remove('open'); });
  document.getElementById('printBtn').addEventListener('click', () => window.print());

  const progressBar = document.getElementById('progressBar');
  const progressText = document.getElementById('readingProgress');
  const navLinks = Array.from(nav.querySelectorAll('a'));
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.round(window.scrollY / max * 100)) : 100;
    progressBar.style.width = pct + '%';
    progressText.textContent = pct + '% page progress';
    let current = allSections[0] ? allSections[0].id : '';
    allSections.forEach(section => { const element = document.getElementById(section.id); if (element && element.getBoundingClientRect().top < 150) current = section.id; });
    navLinks.forEach(link => link.classList.toggle('active', link.hash === '#' + current));
  };
  window.addEventListener('scroll', updateProgress, {passive:true});
  updateProgress();

  const topic = document.getElementById('topicSelect');
  const audience = document.getElementById('audienceSelect');
  const output = document.getElementById('promptOutput');
  const prompt = document.getElementById('generatedPrompt');
  document.getElementById('continueBtn').addEventListener('click', () => {
    prompt.value = 'Proceed with option ' + topic.value + ' for ' + audience.value + '. Use a 20-point biblical exegesis checklist where applicable, examine opposing interpretations fairly, and prioritize Scripture in context. Distinguish facts, interpretations, and theological inferences.';
    output.hidden = false;
  });
  document.getElementById('copyPromptBtn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(prompt.value); document.getElementById('copyPromptBtn').textContent = 'Copied'; }
    catch { prompt.select(); document.execCommand('copy'); document.getElementById('copyPromptBtn').textContent = 'Copied'; }
  });

  let installEvent;
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); installEvent = event; document.getElementById('installBtn').hidden = false; });
  document.getElementById('installBtn').addEventListener('click', async () => {
    if (!installEvent) return;
    installEvent.prompt(); await installEvent.userChoice;
    installEvent = null; document.getElementById('installBtn').hidden = true;
  });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(console.error));
  }
})();
