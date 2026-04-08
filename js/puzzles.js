const PuzzleEngine = {
  validateAnswer(userAnswer, puzzle) {
    if (!puzzle || !puzzle.answers) {
      console.error('[Puzzle] Puzzle inválido ou sem respostas definidas');
      return { valid: false, message: 'Erro interno do puzzle' };
    }
    
    const normalizedUser = normalizeText(userAnswer);
    
    for (const answer of puzzle.answers) {
      if (fuzzyMatch(normalizedUser, answer, 0.8)) {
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
  const scene = gameState.currentCase.locales.find(s => s.evidences.some(e => e.id === evId));
  const ev = scene ? scene.evidences.find(e => e.id === evId) : null;
  
  if (!ev || !ev.puzzle) {
    return { valid: false, message: 'Puzzle não encontrado' };
  }
  
  return PuzzleEngine.validateAnswer(userAnswer, ev.puzzle);
}
