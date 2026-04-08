const CASES = {
  blackwood: casoBlackwood,
  hotel: casoHotel,
  hospital: casoHospital
};

let gameState = {
  currentCase: null,
  clues: [],
  visitedScenes: new Set(),
  timerInterval: null,
  secondsLeft: 90 * 60,
  hintsRevealed: 0,
  phase: 1,
  currentScene: null
};

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function selectCase(caseId) {
  if (caseId === 'random') {
    const caseIds = Object.keys(CASES);
    const randomIndex = Math.floor(Math.random() * caseIds.length);
    caseId = caseIds[randomIndex];
  }
  
  gameState.currentCase = CASES[caseId];
  gameState.clues = [];
  gameState.visitedScenes = new Set();
  gameState.hintsRevealed = 0;
  gameState.secondsLeft = 90 * 60;
  
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
  }
  
  showIntroScreen();
}

function showIntroScreen() {
  document.getElementById('screen-case-select').style.display = 'none';
  document.getElementById('screen-intro').style.display = 'flex';
  document.getElementById('screen-game').style.display = 'none';
  document.getElementById('screen-reveal').style.display = 'none';
  
  const caso = gameState.currentCase;
  
  document.querySelector('.title-deco').textContent = `✦ CASO ${caso.id.toUpperCase()} ✦`;
  document.querySelector('.main-title').innerHTML = caso.titulo.replace('A Última Noite', '').replace('O Assassinato', '');
  document.querySelector('.subtitle').textContent = caso.subtitulo;
  
  const introCard = document.querySelector('.intro-card');
  introCard.innerHTML = caso.intro;
  
  const badgeRow = document.querySelector('.badge-row');
  badgeRow.innerHTML = `
    <div class="badge"><span>👥</span> ${caso.meta.jogadores}</div>
    <div class="badge"><span>⏱</span> ${caso.meta.duracao}</div>
    <div class="badge"><span>🧩</span> ${caso.meta.dificuldade}</div>
    <div class="badge"><span>🤝</span> Cooperativo</div>
  `;
}

function startGame() {
  document.getElementById('screen-intro').style.display = 'none';
  document.getElementById('screen-game').style.display = 'flex';
  
  document.querySelector('.logo').textContent = `🔍 ${gameState.currentCase.id.toUpperCase()}`;
  
  renderScenes();
  renderSuspects();
  renderHints();
  
  updateClueCount();
  updateProgress();
  
  startTimer();
  
  switchTab('cenas');
}

function startTimer() {
  gameState.timerInterval = setInterval(() => {
    gameState.secondsLeft--;
    const m = Math.floor(gameState.secondsLeft / 60);
    const s = gameState.secondsLeft % 60;
    const display = document.getElementById('timer-display');
    display.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    
    if (gameState.secondsLeft <= 300) display.classList.add('urgent');
    if (gameState.secondsLeft <= 0) {
      clearInterval(gameState.timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function handleTimeout() {
  const revelacao = gameState.currentCase.revelacao.lose;
  showRevealScreen(revelacao);
}

function markVisited(sceneId) {
  gameState.visitedScenes.add(sceneId);
  updateProgress();
  renderScenes();
  checkAccusationLock();
}

function updateProgress() {
  const scenes = gameState.currentCase.locales;
  const total = scenes.length;
  const visited = gameState.visitedScenes.size;
  const pct = Math.round((visited / total) * 100);
  
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('progress-label').textContent = `Investigação: ${visited} de ${total} locais visitados`;
}

function updateClueCount() {
  document.getElementById('clue-count').textContent = gameState.clues.length;
}

function collectEvidence(ev, scene) {
  if (!gameState.clues.some(c => c.id === ev.id)) {
    gameState.clues.push({ ...ev, sceneId: scene.id, sceneName: scene.name });
    updateClueCount();
    renderClues();
    addLog(`Evidência coletada: ${ev.name}`);
  }
}

function checkAccusationLock() {
  const total = gameState.currentCase.locales.length;
  const msg = document.getElementById('accusation-lock-msg');
  if (msg) {
    msg.style.display = gameState.visitedScenes.size < total ? 'block' : 'none';
  }
}

function addLog(msg) {
  console.log(`[${new Date().toLocaleTimeString()}] ${msg}`);
}

let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000);
}

function switchTab(name) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('panel-' + name).classList.add('active');
  document.getElementById('tab-' + name).classList.add('active');
  if (name === 'acusacao') {
    checkAccusationLock();
    renderAccusationTab();
  }
}

function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
  renderScenes();
}

function openHints() {
  openModal('hints-modal');
}

function escStr(str) {
  if (!str) return '';
  return str.replace(/'/g, "\\'").replace(/"/g, '\\"');
}

function openScene(sceneId) {
  const scene = gameState.currentCase.locales.find(s => s.id === sceneId);
  if (!scene) return;
  
  gameState.currentScene = scene;
  
  document.getElementById('scene-modal-title').textContent = `${scene.icon} ${scene.name}`;
  document.getElementById('scene-modal-subtitle').textContent = scene.narration;
  
  const content = document.getElementById('scene-modal-content');
  content.innerHTML = '<ul class="evidence-list" id="evidence-list-modal"></ul>';
  
  const ul = content.querySelector('#evidence-list-modal');
  scene.evidences.forEach(ev => {
    const collected = gameState.clues.some(c => c.id === ev.id);
    const li = document.createElement('li');
    li.className = `evidence-item${collected ? ' collected' : ''}`;
    li.dataset.evid = ev.id;
    li.innerHTML = `
      <div class="ev-icon">${ev.icon}</div>
      <div class="ev-body">
        <div class="ev-name">${ev.name}</div>
        <div class="ev-desc">${ev.desc}</div>
        <div class="ev-tag">${ev.tag}</div>
        ${collected ? '<div class="ev-collected-tag">✓ Evidência coletada</div>' : ''}
      </div>
    `;
    if (!collected) {
      li.onclick = () => examineEvidence(ev, scene, li);
    }
    ul.appendChild(li);
  });
  
  openModal('scene-modal');
  markVisited(sceneId);
}

function examineEvidence(ev, scene, li) {
  if (ev.puzzle) {
    showPuzzle(ev, scene, li);
  } else {
    collectEvidence(ev, scene);
    li.classList.add('collected');
    li.innerHTML += '<div class="ev-collected-tag">✓ Evidência coletada</div>';
    li.style.cursor = 'default';
    li.onclick = null;
    showToast(`✓ Pista coletada: ${ev.name}`);
  }
}

function showPuzzle(ev, scene, li) {
  const existingPuzzle = document.getElementById('puzzle-inline');
  if (existingPuzzle) existingPuzzle.remove();
  
  const answersJson = JSON.stringify(ev.puzzle.answers.map(a => a.toLowerCase()));
  
  const box = document.createElement('div');
  box.className = 'puzzle-box';
  box.id = 'puzzle-inline';
  box.innerHTML = `
    <div class="puzzle-label">${ev.puzzle.label}</div>
    <div class="puzzle-question">${ev.puzzle.question}</div>
    <input class="puzzle-input" id="puzzle-input-field" placeholder="Sua resposta..." autocomplete="off" />
    <div style="display:flex;gap:.75rem;align-items:center;">
      <button class="btn btn-sm" onclick="checkPuzzleAnswer('${ev.id}')">Confirmar</button>
      <button class="btn-outline btn-sm" onclick="showPuzzleHint('${escStr(ev.puzzle.hint)}')">Ver dica</button>
    </div>
    <div class="puzzle-feedback" id="puzzle-feedback"></div>
  `;
  
  li.parentElement.insertBefore(box, li.nextSibling);
  
  box.querySelector('#puzzle-input-field').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkPuzzleAnswer(ev.id);
  });
  
  box.querySelector('#puzzle-input-field').focus();
}

function checkPuzzleAnswer(evId) {
  const scene = gameState.currentCase.locales.find(s => s.evidences.some(e => e.id === evId));
  const ev = scene ? scene.evidences.find(e => e.id === evId) : null;
  if (!ev) return;
  
  const input = document.getElementById('puzzle-input-field');
  const feedback = document.getElementById('puzzle-feedback');
  if (!input) return;
  
  const userAnswer = input.value.trim().toLowerCase();
  
  if (checkPuzzleAnswerLogic(userAnswer, ev.puzzle.answers)) {
    feedback.textContent = '✓ ' + ev.puzzle.successMsg;
    feedback.className = 'puzzle-feedback feedback-success';
    
    collectEvidence(ev, scene);
    
    const li = document.querySelector(`[data-evid="${evId}"]`);
    if (li) {
      li.classList.add('collected');
      li.onclick = null;
      const evBody = li.querySelector('.ev-body');
      if (evBody && !evBody.querySelector('.ev-collected-tag')) {
        evBody.innerHTML += '<div class="ev-collected-tag">✓ Evidência coletada</div>';
      }
    }
    
    input.disabled = true;
    const confirmBtn = document.querySelector('.puzzle-box .btn');
    if (confirmBtn) confirmBtn.disabled = true;
    
    showToast('🧩 Puzzle resolvido!');
    addLog(`Puzzle resolvido: ${evId}`);
  } else {
    feedback.textContent = '✗ Resposta incorreta. Tente novamente.';
    feedback.className = 'puzzle-feedback feedback-error';
    input.value = '';
    input.focus();
  }
}

function showPuzzleHint(hint) {
  showToast('💡 ' + hint);
}

function revealHint(id, el) {
  if (el.classList.contains('revealed')) return;
  el.classList.add('revealed');
  el.querySelector('.hint-icon').textContent = '💡';
  el.querySelector('.hint-cost').textContent = '';
  el.querySelector('.hint-text').style.display = 'block';
  gameState.hintsRevealed++;
  addLog(`Dica ${id} revelada`);
}

function makeAccusation() {
  const suspectInput = document.getElementById('accusation-input').value.trim();
  
  if (!suspectInput) {
    showToast('⚠️ Digite o nome do suspeito antes de acusar.');
    return;
  }
  
  clearInterval(gameState.timerInterval);
  
  const matchResult = matchSuspect(suspectInput, gameState.currentCase.suspects);
  
  const isWin = matchResult.matched && matchResult.suspect.id === gameState.currentCase.solutions.accusable;
  
  const revelacao = isWin ? gameState.currentCase.revelacao.win : gameState.currentCase.revelacao.lose;
  revelacao.accusedName = suspectInput;
  revelacao.matchedName = matchResult.matched ? matchResult.suspect.name : null;
  
  showRevealScreen(revelacao);
}

function showRevealScreen(revelacao) {
  document.getElementById('screen-game').style.display = 'none';
  const revealScreen = document.getElementById('screen-reveal');
  revealScreen.style.display = 'flex';
  
  document.getElementById('reveal-title').textContent = revelacao.title;
  
  const resultDiv = document.getElementById('reveal-result');
  if (revelacao.accusedName) {
    const matchedText = revelacao.matchedName 
      ? `Você digitou "${revelacao.accusedName}" e identificou ${revelacao.matchedName}.`
      : `Você digitou "${revelacao.accusedName}" mas não encontramos um suspeito com esse nome.`;
    resultDiv.innerHTML = `
      <div class="${revelacao === gameState.currentCase.revelacao.win ? 'result-win' : 'result-lose'}">${revelacao.result}</div>
      <p style="margin-top:1rem; color:var(--text2);">${matchedText}</p>
    `;
  } else {
    resultDiv.innerHTML = `<div class="${revelacao === gameState.currentCase.revelacao.win ? 'result-win' : 'result-lose'}">${revelacao.result}</div>`;
  }
  
  document.getElementById('reveal-story').innerHTML = revelacao.story;
}

function restartGame() {
  document.getElementById('screen-reveal').style.display = 'none';
  document.getElementById('screen-case-select').style.display = 'flex';
  document.getElementById('timer-display').classList.remove('urgent');
}

window.addEventListener('load', () => {
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
        renderScenes();
      }
    });
  });
});
