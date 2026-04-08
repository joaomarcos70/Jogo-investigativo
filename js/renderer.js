const Renderer = {
  renderLocaleList(locales) {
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
      card.addEventListener('click', () => {
        openLocale(locale.id);
      });
      container.appendChild(card);
    });
  },

  renderEvidenceList(evidences) {
    const container = document.getElementById('evidences-container');
    container.innerHTML = '';

    evidences.forEach(ev => {
      const card = document.createElement('div');
      card.className = `evidence-card ${ev.collected ? 'collected' : ''} ${ev.puzzle ? 'has-puzzle' : ''}`;
      card.innerHTML = `
        <div class="evidence-icon">${ev.icon}</div>
        <div class="evidence-info">
          <div class="evidence-name">${ev.name}</div>
          <div class="evidence-desc">${ev.desc}</div>
        </div>
      `;
      card.addEventListener('click', () => {
        openEvidence(ev.id);
      });
      container.appendChild(card);
    });
  },

  renderSuspectList(suspects) {
    const container = document.getElementById('suspects-list');
    container.innerHTML = '';

    suspects.forEach(suspect => {
      const card = document.createElement('div');
      card.className = 'suspect-card';
      card.dataset.suspectId = suspect.id;
      card.innerHTML = `
        <div class="suspect-avatar">${suspect.avatar}</div>
        <div class="suspect-name">${suspect.name}</div>
        <div class="suspect-role">${suspect.role}</div>
      `;
      container.appendChild(card);
    });
  },

  renderMotiveList(motives) {
    const container = document.getElementById('motive-options');
    container.innerHTML = '';

    motives.forEach(motive => {
      const btn = document.createElement('button');
      btn.className = 'motive-btn';
      btn.dataset.motiveId = motive.id;
      btn.textContent = motive.label;
      container.appendChild(btn);
    });
  },

  renderHints(hints) {
    const container = document.getElementById('hints-list');
    container.innerHTML = '';

    hints.forEach(hint => {
      const item = document.createElement('div');
      item.className = 'hint-item';
      item.innerHTML = `
        <div class="hint-title">${hint.title}</div>
        <div class="hint-text">${hint.text}</div>
      `;
      container.appendChild(item);
    });
  },

  renderLog(entries) {
    const container = document.getElementById('log-content');
    container.innerHTML = '';

    entries.forEach(entry => {
      const div = document.createElement('div');
      div.className = `log-entry ${entry.type || ''}`;
      div.innerHTML = `
        <span class="log-time">${entry.time}</span>
        ${entry.message}
      `;
      container.appendChild(div);
    });
  },

  updateTimer(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const display = `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    document.getElementById('timer-display').textContent = display;
  },

  updateQRProgress(collected) {
    const dots = document.querySelectorAll('.qr-dot');
    dots.forEach((dot, index) => {
      if (collected[index]) {
        dot.classList.add('collected');
      } else {
        dot.classList.remove('collected');
      }
    });
  },

  updateEvidenceList(evidence) {
    const list = document.getElementById('evidences-list');
    const li = document.createElement('li');
    li.innerHTML = `${evidence.icon} ${evidence.name}`;
    list.appendChild(li);
  },

  showFeedback(elementId, message, type) {
    const el = document.getElementById(elementId);
    el.textContent = message;
    el.className = type;
  }
};
