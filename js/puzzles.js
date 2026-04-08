const PuzzleEngine = {
  validateAnswer(userAnswer, puzzle) {
    if (!puzzle || !puzzle.answers) {
      console.error('[Puzzle] Puzzle inválido ou sem respostas definidas');
      return { valid: false, message: 'Erro interno do puzzle' };
    }

    const normalizedUser = normalizeText(userAnswer);

    for (const answer of puzzle.answers) {
      const normalizedAnswer = normalizeText(answer);
      if (fuzzyMatch(normalizedUser, normalizedAnswer, 0.8)) {
        return {
          valid: true,
          message: puzzle.successMsg,
          matchedAnswer: answer
        };
      }
    }

    return {
      valid: false,
      message: 'Resposta incorreta. Tente novamente.'
    };
  },

  getHint(puzzle) {
    return puzzle.hint || 'Sem dica disponível.';
  },

  markAsSolved(puzzleId) {
    console.log(`[Puzzle] Resolvido: ${puzzleId}`);
    addLog(`Puzzle resolvido: ${puzzleId}`);
  }
};

function validatePuzzleAnswer(evId, userAnswer) {
  const locale = gameState.currentCase?.locales.find(s => s.evidences.some(e => e.id === evId));
  const evidence = locale?.evidences.find(e => e.id === evId);

  if (!evidence || !evidence.puzzle) {
    return { valid: false, message: 'Puzzle não encontrado' };
  }

  return PuzzleEngine.validateAnswer(userAnswer, evidence.puzzle);
}

function normalizeText(text) {
  if (!text) return '';

  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function fuzzyMatch(str1, str2, threshold = 0.8) {
  if (!str1 || !str2) return false;
  if (str1 === str2) return true;

  const s1 = str1.toLowerCase().trim();
  const s2 = str2.toLowerCase().trim();

  if (s1 === s2) return true;

  if (s1.includes(s2) || s2.includes(s1)) return true;

  const distance = levenshteinDistance(s1, s2);
  const maxLength = Math.max(s1.length, s2.length);
  const similarity = 1 - (distance / maxLength);

  return similarity >= threshold;
}

function levenshteinDistance(str1, str2) {
  const m = str1.length;
  const n = str2.length;

  if (m === 0) return n;
  if (n === 0) return m;

  const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }

  return dp[m][n];
}

function decodeCesar(text, shift = 3) {
  const result = [];

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (char.match(/[a-z]/i)) {
      const code = text.charCodeAt(i);

      if (code >= 65 && code <= 90) {
        let decoded = ((code - 65 - shift + 26) % 26) + 65;
        result.push(String.fromCharCode(decoded));
      }
      else if (code >= 97 && code <= 122) {
        let decoded = ((code - 97 - shift + 26) % 26) + 97;
        result.push(String.fromCharCode(decoded));
      }
      else {
        result.push(char);
      }
    }
    else if (char === 'ã' || char === 'á' || char === 'à' || char === 'â') {
      result.push('a');
    }
    else if (char === 'é' || char === 'è' || char === 'ê') {
      result.push('e');
    }
    else if (char === 'í' || char === 'ì' || char === 'î') {
      result.push('i');
    }
    else if (char === 'ó' || char === 'ò' || char === 'ô' || char === 'õ') {
      result.push('o');
    }
    else if (char === 'ú' || char === 'ù' || char === 'û') {
      result.push('u');
    }
    else {
      result.push(char);
    }
  }

  return result.join('');
}
