/* UI controller: navigation, reading progress, reflection prompt, install and offline registration. */
(() => {
  const sections = window.studySections || [];
  const nav = document.getElementById('navigation');
  const article = document.getElementById('studyContent');

  sections.forEach(section => {
    const link = document.createElement('a');
    link.href = `#${section.id}`;
    link.textContent = section.title;
    nav.appendChild(link);
    const node = document.createElement('section');
    node.className = 'study-section';
    node.id = section.id;
    node.innerHTML = `<h2>${section.title}</h2>${section.body}`;
    article.appendChild(node);
  });

  const sidebar = document.getElementById('sidebar');
  document.getElementById('menuToggle').addEventListener('click', () => sidebar.classList.toggle('open'));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) sidebar.classList.remove('open');
  });
  document.getElementById('printBtn').addEventListener('click', () => window.print());

  const progressBar = document.getElementById('progressBar');
  const progressText = document.getElementById('readingProgress');
  const navLinks = [...nav.querySelectorAll('a')];
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.round(window.scrollY / max * 100)) : 100;
    progressBar.style.width = pct + '%';
    progressText.textContent = pct + '% page progress';
    let current = sections[0]?.id;
    sections.forEach(s => { if (document.getElementById(s.id).getBoundingClientRect().top < 150) current = s.id; });
    navLinks.forEach(a => a.classList.toggle('active', a.hash === '#' + current));
  };
  window.addEventListener('scroll', updateProgress, {passive:true});
  updateProgress();

  const topic = document.getElementById('topicSelect');
  const audience = document.getElementById('audienceSelect');
  const output = document.getElementById('promptOutput');
  const prompt = document.getElementById('generatedPrompt');
  document.getElementById('continueBtn').addEventListener('click', () => {
    prompt.value = `Proceed with option ${topic.value} for ${audience.value}. Use a 20-point biblical exegesis checklist where applicable, examine opposing interpretations fairly, and prioritize Scripture in context. Distinguish facts, interpretations, and theological inferences.`;
    output.hidden = false;
  });
  document.getElementById('copyPromptBtn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(prompt.value); document.getElementById('copyPromptBtn').textContent = 'Copied'; }
    catch { prompt.select(); document.execCommand('copy'); document.getElementById('copyPromptBtn').textContent = 'Copied'; }
  });

  let installEvent;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault(); installEvent = event;
    document.getElementById('installBtn').hidden = false;
  });
  document.getElementById('installBtn').addEventListener('click', async () => {
    if (!installEvent) return;
    installEvent.prompt(); await installEvent.userChoice;
    installEvent = null; document.getElementById('installBtn').hidden = true;
  });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(console.error));
  }
})();
