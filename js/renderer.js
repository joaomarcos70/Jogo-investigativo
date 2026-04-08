function renderCaseSelection() {
  const caseGrid = document.getElementById('case-grid');
  caseGrid.innerHTML = '';
  
  const cases = [
    { id: 'blackwood', data: casoBlackwood },
    { id: 'hotel', data: casoHotel },
    { id: 'hospital', data: casoHospital }
  ];
  
  cases.forEach(c => {
    const card = document.createElement('div');
    card.className = 'case-card';
    card.innerHTML = `
      <div class="case-card-icon">${c.data.icon}</div>
      <div class="case-card-name">${c.data.titulo}</div>
      <div class="case-card-desc">${c.data.subtitulo}</div>
      <div class="case-card-meta">
        <span>👥 ${c.data.meta.jogadores}</span>
        <span>⏱ ${c.data.meta.duracao}</span>
      </div>
    `;
    card.onclick = () => selectCase(c.id);
    caseGrid.appendChild(card);
  });
  
  const randomCard = document.createElement('div');
  randomCard.className = 'case-card case-random';
  randomCard.innerHTML = `
    <div class="case-card-icon">🎲</div>
    <div class="case-card-name">Mistério Aleatório</div>
    <div class="case-card-desc">Deixe o destino decidir. Um caso será escolhido randomicamente.</div>
    <div class="case-card-meta">
      <span>🔀 Surprise!</span>
      <span>🧠 Alta rejogabilidade</span>
    </div>
  `;
  randomCard.onclick = () => selectCase('random');
  caseGrid.appendChild(randomCard);
}

function renderScenes() {
  const grid = document.getElementById('scene-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  const scenes = gameState.currentCase.locales;
  
  scenes.forEach(scene => {
    const visited = gameState.visitedScenes.has(scene.id);
    const div = document.createElement('div');
    div.className = `scene-card${visited ? ' visited' : ''}`;
    div.innerHTML = `
      <div class="scene-icon">${scene.icon}</div>
      <div class="scene-name">${scene.name}</div>
      <div class="scene-desc">${scene.desc}</div>
      <div class="scene-clues">Evidências: <span>${scene.evidences.length}</span></div>
    `;
    div.onclick = () => openScene(scene.id);
    grid.appendChild(div);
  });
}

function renderSuspects() {
  const grid = document.getElementById('suspect-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  const suspects = gameState.currentCase.suspects;
  
  suspects.forEach(s => {
    grid.innerHTML += `
      <div class="suspect-card">
        <div class="suspect-header">
          <div class="suspect-avatar">${s.avatar}</div>
          <div>
            <div class="suspect-name">${s.name}</div>
            <div class="suspect-role">${s.role}</div>
          </div>
        </div>
        <div class="suspect-body">
          <p>${s.desc}</p>
          <div class="suspect-label">Alibi</div>
          <div class="suspect-alibi">${s.alibi}</div>
          <div class="motive-tag">Motivo: ${s.motive}</div>
        </div>
      </div>`;
  });
}

function renderClues() {
  const grid = document.getElementById('clue-grid');
  if (!grid) return;
  
  if (gameState.clues.length === 0) {
    grid.innerHTML = '<p class="empty-state">Nenhuma pista coletada ainda.<br>Investigue os locais para encontrar evidências.</p>';
    return;
  }
  
  grid.innerHTML = '';
  gameState.clues.forEach(c => {
    grid.innerHTML += `
      <div class="clue-card">
        <div class="clue-card-icon">${c.icon}</div>
        <div class="clue-card-name">${c.name}</div>
        <div class="clue-card-desc">${c.tag}</div>
        <div class="clue-card-from">📍 ${c.sceneName}</div>
      </div>`;
  });
}

function renderHints() {
  const list = document.getElementById('hint-list');
  if (!list) return;
  
  list.innerHTML = '';
  
  const hints = gameState.currentCase.hints;
  
  hints.forEach(h => {
    const li = document.createElement('li');
    li.className = 'hint-item';
    li.id = `hint-${h.id}`;
    li.innerHTML = `
      <span class="hint-icon">🔒</span> 
      <strong>${h.title}</strong> 
      <span class="hint-cost">(clique para revelar)</span>
      <div class="hint-text">${h.text}</div>
    `;
    li.onclick = () => revealHint(h.id, li);
    list.appendChild(li);
  });
}

function renderAccusationTab() {
  const panel = document.getElementById('accusation-panel');
  if (!panel) return;
  
  const suspects = gameState.currentCase.suspects;
  
  panel.innerHTML = `
    <div class="section-title">Acusação Final</div>
    <div class="narration">
      Esta é a etapa final. Discutam as pistas coletadas, confrontem os alibis e cheguem a um consenso. 
      <strong>Digite o nome do assassino</strong> — você pode escrever o nome completo, apenas o primeiro nome, 
      ou até a profissão do suspeito. O sistema é inteligente e aceita variações.
    </div>

    <div id="accusation-lock-msg" style="display:none;">
      <div class="warning-box">
        ⚠️ Vocês ainda não investigaram todos os locais. Recomendamos examinar todas as evidências antes de acusar. Mas se estiverem prontos, podem prosseguir.
      </div>
    </div>

    <div class="accusation-hint">
      <p style="margin-bottom: 0.5rem;">💡 <strong>Dicas para digitar:</strong></p>
      <ul style="margin-left: 1.5rem; color: var(--text2);">
        <li>Pode digitar: <em>"Maria Silva"</em>, <em>"Maria"</em>, <em>"Silva"</em> ou <em>"enfermeira"</em></li>
        <li>Acentos e maiúsculas não importam</li>
        <li>Profissões também são aceitas (ex: <em>"cozinheiro"</em>, <em>"advogado"</em>)</li>
      </ul>
    </div>

    <div style="margin-bottom: 1rem;">
      <label style="display: block; margin-bottom: 0.5rem; color: var(--text2);">O assassino é:</label>
      <input 
        type="text" 
        id="accusation-input" 
        class="accusation-free-input" 
        placeholder="Digite o nome do suspeito aqui..."
        autocomplete="off"
      />
    </div>

    <div class="warning-box" style="margin-bottom: 1.5rem;">
      ⚠️ <strong>Atenção:</strong> Você terá apenas <strong>uma chance</strong> de fazer a acusação. 
      Uma acusação incorreta encerra o caso sem solução.
    </div>

    <div style="text-align:center; margin-top:2rem;">
      <button class="btn-red" onclick="makeAccusation()" style="font-size:1.1rem; padding:1rem 2.5rem; letter-spacing:2px;">
        ⚖️ FAZER A ACUSAÇÃO
      </button>
    </div>

    <div style="margin-top: 2rem; padding: 1rem; background: var(--bg3); border-radius: 4px;">
      <p style="font-size: 0.85rem; color: var(--text2); margin-bottom: 0.5rem;">📋 Suspeitos deste caso:</p>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        ${suspects.map(s => `<span style="background: var(--bg2); padding: 0.25rem 0.75rem; border-radius: 3px; font-size: 0.85rem; color: var(--gold);">${s.name}</span>`).join('')}
      </div>
    </div>
  `;
  
  const input = document.getElementById('accusation-input');
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') makeAccusation();
    });
  }
  
  checkAccusationLock();
}

function renderMainNarration() {
  const narration = document.getElementById('main-narration');
  if (!narration) return;
  
  const caso = gameState.currentCase;
  narration.innerHTML = `
    Bem-vindos ao <strong>${caso.titulo}</strong>. 
    O corpo de <strong>${caso.vitima.nome}</strong> foi encontrado às 23h47. 
    Os suspeitos foram retidos. Cada local pode guardar pistas vitais — examinem com cuidado.
  `;
}
