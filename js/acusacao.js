function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractWords(text) {
  return normalizeText(text).split(' ').filter(w => w.length > 1);
}

function matchSuspect(userInput, suspects) {
  const normalizedInput = normalizeText(userInput);
  const inputWords = extractWords(userInput);
  
  let bestMatch = null;
  let bestScore = 0;
  let matchDetails = '';
  
  for (const suspect of suspects) {
    const suspectName = normalizeText(suspect.name);
    const firstName = suspect.name.split(' ')[0].toLowerCase();
    const lastName = suspect.name.split(' ').slice(1).join(' ').toLowerCase();
    const normalizedLastName = normalizeText(lastName);
    
    const roleNormalized = normalizeText(suspect.role);
    const roleWords = extractWords(suspect.role);
    
    const keywordsNormalized = suspect.keywords.map(k => normalizeText(k));
    
    let score = 0;
    let details = [];
    
    if (normalizedInput === suspectName || normalizedInput === normalizeText(suspect.name)) {
      score = 100;
      details.push('nome completo');
    }
    else if (normalizedInput.includes(firstName) && normalizedInput.length < firstName.length + 5) {
      score = 90;
      details.push('primeiro nome');
    }
    else if (normalizedInput.includes(normalizedLastName) && normalizedLastName.length > 3) {
      score = 85;
      details.push('sobrenome');
    }
    else {
      const nameWords = extractWords(suspect.name);
      let matchedNameWords = 0;
      let unmatchedInputWords = [...inputWords];
      
      for (const word of nameWords) {
        if (inputWords.some(iw => iw.includes(word) || word.includes(iw))) {
          matchedNameWords++;
        }
      }
      
      if (matchedNameWords > 0) {
        score = Math.min(80, matchedNameWords * 30);
        details.push('partes do nome');
      }
    }
    
    for (const keyword of keywordsNormalized) {
      if (normalizedInput.includes(keyword) || keyword.includes(normalizedInput)) {
        score = Math.max(score, 75);
        details.push('keyword');
        break;
      }
    }
    
    for (const roleWord of roleWords) {
      if (inputWords.some(iw => roleWord.includes(iw) || iw.includes(roleWord))) {
        score = Math.max(score, 70);
        details.push('profissão');
        break;
      }
    }
    
    for (const inputWord of inputWords) {
      for (const keyword of keywordsNormalized) {
        if (keyword.includes(inputWord) || inputWord.includes(keyword)) {
          score = Math.max(score, 65);
          details.push('similar a keyword');
          break;
        }
      }
      
      if (roleNormalized.includes(inputWord)) {
        score = Math.max(score, 60);
        details.push('profissão similar');
      }
    }
    
    if (score > bestScore) {
      bestScore = score;
      bestMatch = suspect;
      matchDetails = details.join(', ');
    }
  }
  
  const threshold = 50;
  
  if (bestScore >= threshold) {
    console.log(`[Acusação] Match: "${userInput}" -> ${bestMatch.name} (score: ${bestScore}, ${matchDetails})`);
    return {
      matched: true,
      suspect: bestMatch,
      score: bestScore,
      details: matchDetails
    };
  } else {
    console.log(`[Acusação] No match: "${userInput}" (best score: ${bestScore})`);
    return {
      matched: false,
      suspect: null,
      score: bestScore,
      details: 'Nenhuma correspondência encontrada'
    };
  }
}

function checkPuzzleAnswerLogic(userAnswer, correctAnswers) {
  const normalizedUser = normalizeText(userAnswer);
  
  for (const answer of correctAnswers) {
    const normalizedAnswer = normalizeText(answer);
    
    if (normalizedUser === normalizedAnswer) {
      return true;
    }
    
    if (normalizedUser.includes(normalizedAnswer) || normalizedAnswer.includes(normalizedUser)) {
      return true;
    }
    
    if (levenshteinSimilarity(normalizedUser, normalizedAnswer) > 0.8) {
      return true;
    }
  }
  
  return false;
}

function levenshteinSimilarity(s1, s2) {
  const len1 = s1.length;
  const len2 = s2.length;
  
  if (len1 === 0) return len2 === 0 ? 1 : 0;
  if (len2 === 0) return 0;
  
  const matrix = [];
  
  for (let i = 0; i <= len1; i++) {
    matrix[i] = [i];
  }
  
  for (let j = 0; j <= len2; j++) {
    matrix[0][j] = j;
  }
  
  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  
  const maxLen = Math.max(len1, len2);
  const distance = matrix[len1][len2];
  
  return 1 - (distance / maxLen);
}

function fuzzyMatch(answer, userAnswer, threshold = 0.8) {
  const normalizedAnswer = normalizeText(answer);
  const normalizedUser = normalizeText(userAnswer);
  
  if (normalizedAnswer === normalizedUser) return true;
  if (normalizedUser.includes(normalizedAnswer)) return true;
  if (normalizedAnswer.includes(normalizedUser)) return true;
  
  if (levenshteinSimilarity(normalizedUser, normalizedAnswer) >= threshold) {
    return true;
  }
  
  return false;
}
