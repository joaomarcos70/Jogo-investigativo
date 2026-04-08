const AccusationEngine = {
  validateAccusation(suspectId, motiveId, caseData) {
    if (!caseData) {
      return { valid: false, error: 'Caso não carregado' };
    }

    const correctSuspect = caseData.solutions.accusable;
    const correctMotive = caseData.solutions.motive;

    const suspectMatch = suspectMatchFlexible(suspectId, correctSuspect, caseData);
    const motiveMatch = motiveMatchFlexible(motiveId, correctMotive, caseData);

    return {
      valid: suspectMatch && motiveMatch,
      suspectCorrect: suspectMatch,
      motiveCorrect: motiveMatch,
      correctSuspect: correctSuspect,
      correctMotive: correctMotive
    };
  }
};

function suspectMatchFlexible(inputSuspect, correctSuspect, caseData) {
  if (!inputSuspect || !correctSuspect) return false;
  if (inputSuspect === correctSuspect) return true;

  const suspectData = caseData.suspects.find(s => s.id === inputSuspect);
  if (!suspectData) return false;

  if (suspectData.keywords) {
    const normalizedInput = inputSuspect.toLowerCase();
    const normalizedCorrect = correctSuspect.toLowerCase();

    if (suspectData.keywords.some(kw =>
      kw.toLowerCase().includes(normalizedCorrect) ||
      normalizedCorrect.includes(kw.toLowerCase())
    )) {
      return true;
    }
  }

  return false;
}

function motiveMatchFlexible(inputMotive, correctMotive, caseData) {
  if (!inputMotive || !correctMotive) return false;
  if (inputMotive === correctMotive) return true;

  const motiveData = caseData.motives.find(m => m.id === inputMotive);
  if (!motiveData) return false;

  if (motiveData.keywords) {
    const normalizedInput = inputMotive.toLowerCase();
    const normalizedCorrect = correctMotive.toLowerCase();

    if (motiveData.keywords.some(kw =>
      kw.toLowerCase().includes(normalizedCorrect) ||
      normalizedCorrect.includes(kw.toLowerCase())
    )) {
      return true;
    }
  }

  return false;
}

function findSuspectByName(name, caseData) {
  if (!name || !caseData) return null;

  const normalizedName = normalizeText(name);

  for (const suspect of caseData.suspects) {
    if (suspect.keywords) {
      if (suspect.keywords.some(kw => normalizeText(kw).includes(normalizedName))) {
        return suspect.id;
      }
    }

    if (normalizeText(suspect.name).includes(normalizedName)) {
      return suspect.id;
    }
  }

  return null;
}

function findMotiveByName(name, caseData) {
  if (!name || !caseData) return null;

  const normalizedName = normalizeText(name);

  for (const motive of caseData.motives) {
    if (motive.keywords) {
      if (motive.keywords.some(kw => normalizeText(kw).includes(normalizedName))) {
        return motive.id;
      }
    }

    if (normalizeText(motive.label).includes(normalizedName)) {
      return motive.id;
    }
  }

  return null;
}

function getAccusationFeedback(result) {
  if (result.valid) {
    return {
      success: true,
      title: 'Acusação Correta!',
      message: 'Vocês identificaram o verdadeiro culpado!'
    };
  }

  let feedback = 'Acusação incorreta. ';

  if (!result.suspectCorrect && !result.motiveCorrect) {
    feedback += 'Nem o suspeito nem o motivo estão corretos.';
  } else if (!result.suspectCorrect) {
    feedback += 'O suspeito está errado.';
  } else if (!result.motiveCorrect) {
    feedback += 'O suspeito está correto, mas o motivo está errado.';
  }

  return {
    success: false,
    title: 'Acusação Incorreta',
    message: feedback
  };
}
