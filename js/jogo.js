const gameState = {
  currentCase: null,
  currentLocale: null,
  currentEvidence: null,
  timerInterval: null,
  timeRemaining: 90 * 60,
  solvedPuzzles: [],
  collectedEvidences: [],
  qrPieces: [false, false, false, false],
  hintsUsed: 0,
  log: [],
  gameStarted: false,
  selectedSuspect: null,
  selectedMotive: null
};

const cases = {
  blackwood: casoBlackwood,
  hotel: casoHotel,
  hospital: casoHospital
};

function initGame() {
  setupEventListeners();
  showScreen('intro-screen');
  addLog('Sistema inicializado.');
}

function setupEventListeners() {
  document.querySelectorAll('.case-btn').forEach(btn => {
    btn.addEventListener('click', () => startCase(btn.dataset.case));
  });

  document.getElementById('btn-menu').addEventListener('click', () => showScreen('intro-screen'));
  document.getElementById('btn-hints').addEventListener('click', showHints);
  document.getElementById('btn-log').addEventListener('click', showLog);
  document.getElementById('btn-accuse').addEventListener('click', showAccusation);
  document.getElementById('btn-restart').addEventListener('click', restartGame);

  document.getElementById('btn-back-locale').addEventListener('click', () => showScreen('case-screen'));
  document.getElementById('btn-back-evidence').addEventListener('click', () => showScreen('locale-screen'));
  document.getElementById('btn-back-hint').addEventListener('click', () => showScreen('locale-screen'));
  document.getElementById('btn-back-log').addEventListener('click', () => showScreen('case-screen'));
  document.getElementById('btn-back-accusation').addEventListener('click', () => showScreen('case-screen'));
  document.getElementById('btn-back-qr').addEventListener('click', () => showScreen('case-screen'));

  document.getElementById('btn-submit-answer').addEventListener('click', submitAnswer);
  document.getElementById('puzzle-answer').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') submitAnswer();
  });

  document.getElementById('btn-scan-qr').addEventListener('click', scanQR);
  document.getElementById('btn-qr-understood').addEventListener('click', closeQRModal);

  document.getElementById('btn-confirm-accusation').addEventListener('click', confirmAccusation);

  document.getElementById('modal-close').addEventListener('click', closeModal);
}

function startCase(caseId) {
  const caseData = cases[caseId];
  if (!caseData) return;

  gameState.currentCase = caseData;
  gameState.solvedPuzzles = [];
  gameState.collectedEvidences = [];
  gameState.qrPieces = [false, false, false, false];
  gameState.hintsUsed = 0;
  gameState.log = [];
  gameState.gameStarted = true;
  gameState.timeRemaining = 90 * 60;
  gameState.selectedSuspect = null;
  gameState.selectedMotive = null;

  resetEvidenceCollection();

  document.getElementById('case-title').textContent = caseData.titulo;
  document.getElementById('case-intro').innerHTML = caseData.intro;

  renderLocales(caseData.locales);

  startTimer();
  showScreen('case-screen');
  addLog(`Caso iniciado: ${caseData.titulo}`);
}

function resetEvidenceCollection() {
  if (gameState.currentCase) {
    gameState.currentCase.locales.forEach(locale => {
      locale.evidences.forEach(ev => {
        ev.collected = false;
      });
    });
  }
}

function startTimer() {
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
  }

  gameState.timerInterval = setInterval(() => {
    gameState.timeRemaining--;

    const minutes = Math.floor(gameState.timeRemaining / 60);
    const seconds = gameState.timeRemaining % 60;
    const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    const timerEl = document.getElementById('timer-display');
    timerEl.textContent = display;

    const timerContainer = document.getElementById('game-timer');
    timerContainer.classList.remove('warning', 'danger');

    if (gameState.timeRemaining <= 60) {
      timerContainer.classList.add('danger');
    } else if (gameState.timeRemaining <= 300) {
      timerContainer.classList.add('warning');
    }

    if (gameState.timeRemaining <= 0) {
      clearInterval(gameState.timerInterval);
      endGame(false);
    }
  }, 1000);
}

function stopTimer() {
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
    gameState.timerInterval = null;
  }
}

function renderLocales(locales) {
  const container = document.getElementById('locales-container');
  container.innerHTML = '';

  locales.forEach(locale => {
    const card = document.createElement('div');
    card.className = 'locale-card';
    card.innerHTML = `
      <div class="locale-icon">${locale.icon}</div>
      <div class="locale-name">${locale.name}</div>
      <div class="locale-desc">${locale.desc}</div>
    `;
    card.addEventListener('click', () => openLocale(locale.id));
    container.appendChild(card);
  });
}

function openLocale(localeId) {
  const locale = gameState.currentCase.locales.find(l => l.id === localeId);
  if (!locale) return;

  gameState.currentLocale = locale;

  document.getElementById('locale-title').textContent = locale.name;
  document.getElementById('locale-narration').textContent = locale.narration;

  const container = document.getElementById('evidences-container');
  container.innerHTML = '';

  locale.evidences.forEach(ev => {
    const card = document.createElement('div');
    card.className = `evidence-card ${ev.collected ? 'collected' : ''} ${ev.puzzle ? 'has-puzzle' : ''}`;
    card.innerHTML = `
      <div class="evidence-icon">${ev.icon}</div>
      <div class="evidence-info">
        <div class="evidence-name">${ev.name}</div>
        <div class="evidence-desc">${ev.desc}</div>
      </div>
    `;
    card.addEventListener('click', () => openEvidence(locale.id, ev.id));
    container.appendChild(card);
  });

  showScreen('locale-screen');
}

function openEvidence(localeId, evidenceId) {
  const locale = gameState.currentCase.locales.find(l => l.id === localeId);
  const evidence = locale?.evidences.find(e => e.id === evidenceId);
  if (!evidence) return;

  gameState.currentEvidence = evidence;

  if (!evidence.collected) {
    evidence.collected = true;
    gameState.collectedEvidences.push({
      id: evidence.id,
      name: evidence.name,
      icon: evidence.icon
    });
    addLog(`Evidência coletada: ${evidence.name}`, 'evidence');
    updateEvidenceList();
  }

  document.getElementById('evidence-title').textContent = evidence.name;

  const content = document.getElementById('evidence-content');
  content.innerHTML = `
    <p class="evidence-full-desc">${evidence.desc}</p>
    <span class="evidence-tag">${evidence.tag}</span>
  `;

  const puzzleSection = document.getElementById('puzzle-section');

  if (evidence.puzzle) {
    puzzleSection.classList.remove('hidden');
    document.getElementById('puzzle-label').textContent = evidence.puzzle.label;
    document.getElementById('puzzle-question').textContent = evidence.puzzle.question;
    document.getElementById('puzzle-answer').value = '';
    document.getElementById('puzzle-answer').placeholder = 'Digite sua resposta...';
    document.getElementById('puzzle-feedback').textContent = '';
    document.getElementById('puzzle-feedback').className = '';

    const answerInput = document.getElementById('puzzle-answer');
    if (evidence.puzzle.requiresQR && !allQRPiecesCollected()) {
      answerInput.disabled = true;
      answerInput.placeholder = 'Complete o QR Code primeiro...';
    } else {
      answerInput.disabled = false;
    }
  } else {
    puzzleSection.classList.add('hidden');
  }

  showScreen('evidence-screen');
}

function submitAnswer() {
  const evidence = gameState.currentEvidence;
  if (!evidence?.puzzle) return;

  const input = document.getElementById('puzzle-answer');
  const feedback = document.getElementById('puzzle-feedback');
  const answer = input.value.trim();

  if (!answer) {
    feedback.textContent = 'Digite uma resposta.';
    feedback.className = 'error';
    return;
  }

  const result = PuzzleEngine.validateAnswer(answer, evidence.puzzle);

  if (result.valid) {
    feedback.textContent = result.message;
    feedback.className = 'success';

    if (!gameState.solvedPuzzles.includes(evidence.puzzle.id)) {
      gameState.solvedPuzzles.push(evidence.puzzle.id);
      addLog(`Puzzle resolvido: ${evidence.puzzle.label}`, 'puzzle-solved');

      if (evidence.puzzle.qrPiece) {
        collectQRPiece();
      }
    }

    if (evidence.puzzle.requiresQR) {
      setTimeout(() => {
        showScreen('locale-screen');
      }, 2000);
    }
  } else {
    feedback.textContent = result.message;
    feedback.className = 'error';
    addLog(`Tentativa incorreta: ${answer}`, 'puzzle-failed');
  }
}

function collectQRPiece() {
  for (let i = 0; i < 4; i++) {
    if (!gameState.qrPieces[i]) {
      gameState.qrPieces[i] = true;
      addLog(`Pedaço ${i + 1} do QR Code coletado!`, 'qr-collected');
      updateQRProgress();
      break;
    }
  }
}

function updateQRProgress() {
  const dots = document.querySelectorAll('.qr-dot');
  dots.forEach((dot, index) => {
    if (gameState.qrPieces[index]) {
      dot.classList.add('collected');
    } else {
      dot.classList.remove('collected');
    }
  });

  if (allQRPiecesCollected()) {
    addLog('QR Code completo! Monte o QR e escaneie.', 'qr-complete');
  }
}

function allQRPiecesCollected() {
  return gameState.qrPieces.every(p => p);
}

function scanQR() {
  const modal = document.getElementById('qr-modal');
  modal.classList.remove('hidden');

  const hintText = document.querySelector('.hint-text');
  if (hintText) {
    hintText.textContent = gameState.currentCase.qrHint.text;
  }
}

function closeQRModal() {
  document.getElementById('qr-modal').classList.add('hidden');
  addLog('QR Code escaneado. Conhecimento adquirido.', 'qr-scanned');
}

function updateEvidenceList() {
  const list = document.getElementById('evidences-list');
  list.innerHTML = '';

  gameState.collectedEvidences.forEach(ev => {
    const li = document.createElement('li');
    li.innerHTML = `${ev.icon} ${ev.name}`;
    list.appendChild(li);
  });
}

function showHints() {
  const hints = gameState.currentCase?.hints || [];
  const container = document.getElementById('hints-list');
  container.innerHTML = '';

  hints.forEach(hint => {
    const item = document.createElement('div');
    item.className = 'hint-item';
    item.innerHTML = `
      <div class="hint-title">${hint.title}</div>
      <div class="hint-text">${hint.text}</div>
      <div class="hint-cost">Custo: ${hint.cost} dica(s)</div>
    `;
    container.appendChild(item);
  });

  showScreen('hint-screen');
}

function showLog() {
  const container = document.getElementById('log-content');
  container.innerHTML = '';

  gameState.log.forEach(entry => {
    const div = document.createElement('div');
    div.className = `log-entry ${entry.type || ''}`;
    div.innerHTML = `<span class="log-time">${entry.time}</span> ${entry.message}`;
    container.appendChild(div);
  });

  showScreen('log-screen');
}

function showAccusation() {
  const suspects = gameState.currentCase?.suspects || [];
  const motives = gameState.currentCase?.motives || [];

  const suspectsContainer = document.getElementById('suspects-list');
  suspectsContainer.innerHTML = '';

  suspects.forEach(suspect => {
    const card = document.createElement('div');
    card.className = 'suspect-card';
    card.innerHTML = `
      <div class="suspect-avatar">${suspect.avatar}</div>
      <div class="suspect-name">${suspect.name}</div>
      <div class="suspect-role">${suspect.role}</div>
    `;
    card.addEventListener('click', () => selectSuspect(suspect.id, card));
    suspectsContainer.appendChild(card);
  });

  const motivesContainer = document.getElementById('motive-options');
  motivesContainer.innerHTML = '';

  motives.forEach(motive => {
    const btn = document.createElement('button');
    btn.className = 'motive-btn';
    btn.textContent = motive.label;
    btn.addEventListener('click', () => selectMotive(motive.id, btn));
    motivesContainer.appendChild(btn);
  });

  document.getElementById('accusation-summary').classList.add('hidden');
  document.getElementById('btn-confirm-accusation').classList.add('hidden');

  showScreen('accusation-screen');
}

function selectSuspect(suspectId, cardElement) {
  gameState.selectedSuspect = suspectId;

  document.querySelectorAll('.suspect-card').forEach(c => c.classList.remove('selected'));
  cardElement.classList.add('selected');

  updateAccusationSummary();
}

function selectMotive(motiveId, btnElement) {
  gameState.selectedMotive = motiveId;

  document.querySelectorAll('.motive-btn').forEach(b => b.classList.remove('selected'));
  btnElement.classList.add('selected');

  updateAccusationSummary();
}

function updateAccusationSummary() {
  if (!gameState.selectedSuspect || !gameState.selectedMotive) return;

  const suspect = gameState.currentCase.suspects.find(s => s.id === gameState.selectedSuspect);
  const motive = gameState.currentCase.motives.find(m => m.id === gameState.selectedMotive);

  document.getElementById('accusation-suspect').innerHTML = `<strong>Suspeito:</strong> ${suspect?.name}`;
  document.getElementById('accusation-motive').innerHTML = `<strong>Motivo:</strong> ${motive?.label}`;

  document.getElementById('accusation-summary').classList.remove('hidden');
  document.getElementById('btn-confirm-accusation').classList.remove('hidden');
}

function confirmAccusation() {
  if (!gameState.selectedSuspect || !gameState.selectedMotive) {
    showModal('Atenção', 'Selecione um suspeito e um motivo.');
    return;
  }

  const correct = gameState.selectedSuspect === gameState.currentCase.solutions.accusable &&
                  gameState.selectedMotive === gameState.currentCase.solutions.motive;

  endGame(correct);
}

function endGame(won) {
  stopTimer();

  const content = document.getElementById('result-content');
  const revelacao = won ? gameState.currentCase.revelacao.win : gameState.currentCase.revelacao.lose;

  content.className = won ? 'win' : 'lose';
  content.innerHTML = `
    <h2>${revelacao.title}</h2>
    <p>${revelacao.result}</p>
    <div id="result-story">${revelacao.story}</div>
  `;

  showScreen('result-screen');
  addLog(won ? 'Caso resolvido! Acusação correta.' : 'Caso não resolvido. O culpado escapou.', won ? 'win' : 'lose');
}

function restartGame() {
  stopTimer();
  gameState.gameStarted = false;
  showScreen('intro-screen');
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function showModal(title, message) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-message').textContent = message;
  document.getElementById('modal-container').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-container').classList.add('hidden');
}

function addLog(message, type = '') {
  const now = new Date();
  const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

  gameState.log.unshift({
    time,
    message,
    type
  });
}

document.addEventListener('DOMContentLoaded', initGame);
