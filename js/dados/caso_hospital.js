const casoHospital = {
  id: 'hospital',
  titulo: 'O Assassinato no Hospital Santa Luzia',
  subtitulo: 'Caso #3 — Morte na UTI',
  icon: '🏥',
  intro: `O respeitado diretor do Hospital Santa Luzia, <strong>Dr. Ricardo Fonseca</strong>, foi encontrado morto em sua sala de reuniões na madrugada de uma segunda-feira. A autópsia revelou overdose de insulina. Seis pessoas tinham acesso à sala naquela noite: médicos, enfermeiros e administradores. Todos tinham motivos. Todos tinham segredos. Vocês têm <strong>90 minutos</strong> para desvendar quem cruzou a linha entre healer e assassino.`,

  vitima: {
    nome: 'Dr. Ricardo Fonseca',
    role: 'Diretor do Hospital Santa Luzia, 55 anos',
    icon: '⚕️'
  },

  meta: {
    jogadores: '5-6 jogadores',
    duracao: '~90 minutos',
    dificuldade: 'Muito Alta'
  },

  qrHint: {
    text: `"Na Roma antiga, os médicos conheciam uma planta que fortalecia o coração em pequenas doses, mas em grandes doses causava PARADA CARDÍACA. Os Césares chamavam essa planta de 'dedaleira'..."`
  },

  locales: [
    {
      id: 'sala_reuniao',
      name: 'Sala de Reuniões da Direção',
      icon: '🏢',
      desc: 'Onde Dr. Ricardo foi encontrado. Sala de vidro, segredos a descoberto.',
      narration: 'A sala está intacta — exceto pelo corpo. Ricardo foi encontrado na cadeira da cabeceira da mesa, uma caneca de café ao lado. Os papéis espalhados indicam uma reunião que nunca aconteceu.',
      evidences: [
        {
          id: 'cafe',
          icon: '☕',
          name: 'Caneca de café com resíduos',
          desc: 'O café da caneca foi adoçado com sacarina — Dr. Ricardo só usava açúcar.',
          tag: '→ A bebida foi preparada por outra pessoa',
          puzzle: null,
          collected: false
        },
        {
          id: 'relatorio_financeiro',
          icon: '📊',
          name: 'Relatório financeiro rasgado',
          desc: 'Fragmentos de um relatório de auditoria mencionando "desvios de R$2.3M".',
          tag: '→ O hospital estava sob investigação por fraude',
          puzzle: {
            id: 'puzzle_1',
            label: 'PUZZLE — FRAGMENTOS DA AUDITORIA',
            question: 'No material impresso (Envelope 1), organize os fragmentos do código. O fragmento especial mostra: "CÓDIGO: 2_4_8". Some as posições das letras decodificadas (D=4, E=5, S=19, U=21...) e encontre o primeiro dígito. Qual é o código do setor responsável?',
            answers: ['2048', 'dois zero quatro oito', '2048 setor'],
            hint: 'Some as posições das letras e reduza a um dígito: D+E+S+U+P+R+I+M = ?',
            successMsg: 'Correto! O código é 2048 — Setor de Suprimentos, chefiado por Pedro Nunes.',
            qrPiece: true
          },
          collected: false
        },
        {
          id: 'caneta_especial',
          icon: '🖊️',
          name: 'Caneta esferográfica prateada',
          desc: 'Uma caneta de luxo com as iniciais "M.F." gravadas. Dr. Ricardo usava apenas canetas pretas.',
          tag: '→ Alguém deixou a caneta propositalmente',
          puzzle: null,
          collected: false
        }
      ]
    },
    {
      id: 'uti',
      name: 'Unidade de Terapia Intensiva',
      icon: '💉',
      desc: 'O coração do hospital. Aqui se salvam vidas — e às vezes se tiram.',
      narration: 'A UTI funciona 24 horas. Ricardo visitava pacientes à meia-noite como parte de sua rotina. Os monitores mostram que ele esteve na UTI às 23h15. Depois, nada.',
      evidences: [
        {
          id: 'registro_acesso',
          icon: '📋',
          name: 'Registro de acesso da UTI',
          desc: 'O sistema biométrico registrou Dr. Ricardo na UTI às 23h15. Mas o próximo registro é às 6h30.',
          tag: '→ Alguém adulterou o sistema de registro',
          puzzle: null,
          collected: false
        },
        {
          id: 'ampola_insulina',
          icon: '💊',
          name: 'Ampola de insulina vazia',
          desc: 'No compartimento de descarte, uma ampola de insulina identificada como "estojo de emergência Dr. Fonseca".',
          tag: '→ A insulina foi administrada em dose letal',
          puzzle: {
            id: 'puzzle_2',
            label: 'PUZZLE — CÁLCULO DE DOSE',
            question: 'No material impresso (Envelope 2), calcule: Insulina = 100UI/ml, Ampola = 10ml. Dose letal = 10UI/kg. Peso de Ricardo = 85kg. Quantas ampolas são necessárias para uma overdose fatal?',
            answers: ['9', 'nove'],
            hint: 'Dose total = 10 × 85 = 850UI. UI por ampola = 100 × 10 = 1000UI.',
            successMsg: 'Correto! Seriam necessárias 9 ampolas para a dose letal. Apenas 1 foi encontrada no local.',
            qrPiece: true
          },
          collected: false
        }
      ]
    },
    {
      id: 'farmacia',
      name: 'Farmácia Central do Hospital',
      icon: '💊',
      desc: 'Guarda valiosa de medicamentos. O controle é rigoroso — quase.',
      narration: 'A farmácia do Santa Luzia é uma das mais completas da região. O controle de estoques é feito por um sistema informatizado, mas os funcionários admitem "falhas ocasionais".',
      evidences: [
        {
          id: 'registro_insulina',
          icon: '📦',
          name: 'Registro de saída de insulina',
          desc: 'O sistema mostra que 15 ampolas de insulina foram retiradas na última semana. Mas o livro físico registra apenas 8.',
          tag: '→ Estoque está sendo desviado há semanas',
          puzzle: null,
          collected: false
        },
        {
          id: 'senha_farmacia',
          icon: '🔐',
          name: 'Senha de acesso alterada',
          desc: 'A senha da farmácia foi alterada por Dra. Marina às 22h30.',
          tag: '→ Marina tinha acesso privilegiado',
          puzzle: {
            id: 'puzzle_3',
            label: 'PUZZLE — SENHA DA FARMÁCIA',
            question: 'No material impresso (Envelope 3), a nota de Marina diz: "A senha é a cura: REMÉDIO + FLOR = VIDA". Se REMÉDIO tem 7 letras e VIDA tem 4, quantos caracteres tem a senha?',
            answers: ['6', 'seis'],
            hint: 'A senha é baseada na fórmula: (letras de REMÉDIO) - 1 = caracteres.',
            successMsg: 'Correto! A senha tem 6 caracteres — "CURA" não, mas a contagem indica que Marina sabe a senha.',
            qrPiece: true
          },
          collected: false
        }
      ]
    },
    {
      id: 'sala_medicos',
      name: 'Sala de Descanso dos Médicos',
      icon: '🛋️',
      desc: 'Onde os médicos descansam entre plantões. Ou tramam.',
      narration: 'A sala está bagunçada — revistas velhas, café frio, e um quadro de avisos com recortes de jornal sobre "Fraude Hospitalar".',
      evidences: [
        {
          id: 'recortes_jornal',
          icon: '📰',
          name: 'Recortes sobre investigação',
          desc: 'Artigos sobre a CPI da Saúde e investigações do Ministério Público.',
          tag: '→ O hospital estava sob investigação oficial',
          puzzle: null,
          collected: false
        },
        {
          id: 'recibos_advg',
          icon: '🧾',
          name: 'Recibos de advogado',
          desc: 'Três recibos de consultoria jurídica em nome de Pedro Nunes.',
          tag: '→ Pedro se preparava para um processo',
          puzzle: {
            id: 'puzzle_4',
            label: 'PUZZLE — RECIBOS DE ADVOGADO',
            question: 'No material impresso (Envelope 4), some os valores: R$15.000 + R$8.500 + R$22.000. Qual é o total dos três principais recibos?',
            answers: ['45500', '45500,00', '45.500', '45500 reais'],
            hint: 'Some os três valores.',
            successMsg: 'Correto! Pedro gastou R$45.500 em honorários. Ele estava claramente preocupado com consequências legais.',
            qrPiece: true
          },
          collected: false
        }
      ]
    },
    {
      id: 'central_seguranca',
      name: 'Central de Segurança',
      icon: '📹',
      desc: 'Os olhos do hospital. Mas nem tudo é gravado.',
      narration: 'A central monitora 127 câmeras. O operador noturno, Sr. Wilson, jura que "não viu nada de estranho". Mas os logs mostram algo incomum.',
      evidences: [
        {
          id: 'logs_acesso',
          icon: '📂',
          name: 'Logs de acesso às câmeras',
          desc: 'O operador acessou a câmera da sala de reuniões 8 vezes em 30 minutos.',
          tag: '→ Wilson viu algo e omitiu dos registros',
          puzzle: null,
          collected: false
        },
        {
          id: 'fita_corrompida',
          icon: '📼',
          name: 'Fita de segurança corrompida',
          desc: 'A gravação das 23h50 às 0h10 está corrompida — 20 minutos críticos.',
          tag: '→ A gravação foi intencionalmente apagada',
          puzzle: {
            id: 'puzzle_final',
            label: 'ENIGMA FINAL — A RELAÇÃO PROIBIDA',
            question: 'O QR Code revelou: "Digitalis". Os Césares usavam a dedaleira em pequenas doses para o coração. Marina, como cardiologista, SABIA que doses altas causam parada cardíaca. Mas qual era a RELAÇÃO entre Marina e Ricardo?',
            answers: ['filha', 'pai', 'pai e filha', 'irma', 'irmao'],
            hint: 'Marina é médica E filha de Ricardo. Mas a nota menciona que Ricardo descobriu um segredo sobre Marina.',
            successMsg: '🎯 ENIGMA FINAL RESOLVIDO! Marina é filha de Ricardo. Mas Ricardo descobriu que Marina tinha um relacionamento proibido com Fernanda, sua ex-esposa. Para silenciar o pai, Marina o assassinou.',
            requiresQR: true
          },
          collected: false
        }
      ]
    }
  ],

  suspects: [
    {
      id: 'pedro',
      name: 'Pedro Nunes',
      role: 'Chefe do Setor de Suprimentos (47 anos)',
      avatar: '👨‍💼',
      desc: 'Responsável por compras do hospital há 12 anos. Controla R$50 milhões em contratos anuais.',
      alibi: '"Estava no plantão administrativo até as 23h."',
      keywords: ['pedro', 'nunes', 'chefe', 'suprimentos', 'compras']
    },
    {
      id: 'marina',
      name: 'Dra. Marina Fonseca',
      role: 'Médica da UTI, filha de Ricardo (32 anos)',
      avatar: '👩‍⚕️',
      desc: 'Cardiologista talentosa e filha do diretor. Mas há rumores de um relacionamento inapropriado.',
      alibi: '"Estava em plantão na UTI até meia-noite."',
      keywords: ['marina', 'fonseca', 'médica', 'medica', 'doutora', 'cardiologista', 'filha']
    },
    {
      id: 'antonio',
      name: 'Dr. Antônio Silva',
      role: 'Chefe do Conselho Administrativo (60 anos)',
      avatar: '👨‍⚕️',
      desc: 'Médico respeitado e fundador do hospital. Ricardo o substituiu na direção há 5 anos.',
      alibi: '"Dormia em casa. Não fui ao hospital naquele dia."',
      keywords: ['antonio', 'silva', 'chefe', 'conselho', 'fundador']
    },
    {
      id: 'ana',
      name: 'Ana Oliveira',
      role: 'Enfermeira-chefe da UTI (38 anos)',
      avatar: '👩‍⚕️',
      desc: 'Trabalha no Santa Luzia há 15 anos. Conhece todos os segredos do hospital.',
      alibi: '"Estava na UTI o tempo todo."',
      keywords: ['ana', 'oliveira', 'enfermeira', 'enfermeiro']
    },
    {
      id: 'jorge',
      name: 'Jorge Santos',
      role: 'Segurança do hospital (45 anos)',
      avatar: '👮',
      desc: 'Ex-policial militar, trabalha na segurança há 8 anos.',
      alibi: '"Estava na portaria até as 24h."',
      keywords: ['jorge', 'santos', 'segurança', 'seguranca', 'guarda']
    },
    {
      id: 'wilson',
      name: 'Wilson Costa',
      role: 'Operador da Central de Segurança (55 anos)',
      avatar: '👨‍💻',
      desc: 'Trabalha na segurança há 20 anos. Conhece cada câmera, cada ângulo morto.',
      alibi: '"Estava na central o tempo integral."',
      keywords: ['wilson', 'costa', 'segurança', 'seguranca', 'operador']
    }
  ],

  solutions: {
    accusable: 'marina',
    motive: 'segredo',
    motiveCategory: 'Segredo',
    method: 'insulina',
    accomplice: 'pedro'
  },

  motives: [
    { id: 'segredo', label: 'Segredo/Relacionamento', keywords: ['segredo', 'relacionamento', 'namorado', 'proibido'] },
    { id: 'dinheiro', label: 'Dinheiro/Corrupção', keywords: ['dinheiro', 'corrupção', 'desvio', 'fraude'] },
    { id: 'vinganca', label: 'Vingança', keywords: ['vingança', 'vinganca', 'desprezo'] },
    { id: 'poder', label: 'Poder/Carreira', keywords: ['poder', 'cargo', 'direção', 'chefia'] }
  ],

  hints: [
    { id: 1, title: 'Dica 1 — A Insulina', text: 'A insulina foi administrada por via intravenosa — não há outra forma de causar overdose tão rápida. Quem tinha acesso direto ao sistema de saúde de Ricardo?', cost: 0 },
    { id: 2, title: 'Dica 2 — A Caneta', text: 'A caneta com iniciais M.F. pertencia a alguém com acesso à sala de reuniões.', cost: 1 },
    { id: 3, title: 'Dica 3 — O Relacionamento', text: 'Marina é filha de Ricardo. Mas havia outro "F" no hospital: Fernanda, a ex-esposa de Ricardo.', cost: 1 },
    { id: 4, title: 'Dica 4 — Pedro e Marina', text: 'Pedro Nunes e Marina Fonseca foram vistos juntos no estacionamento às 22h15. Eles conversaram por 12 minutos.', cost: 1 },
    { id: 5, title: 'Dica 5 — A Senha', text: 'A senha alterada por Marina às 22h30 foi feita de um terminal que Pedro também tinha acesso.', cost: 2 }
  ],

  revelacao: {
    win: {
      title: '🎉 Caso Encerrado com Sucesso!',
      result: 'Vocês acertaram! Marina Fonseca assassinou seu pai, com cumplicidade de Pedro Nunes.',
      story: `
        <h3>A Verdade Sobre o Caso do Hospital Santa Luzia</h3>
        <p><strong>O Relacionamento:</strong> Marina e Fernanda (ex de Ricardo) eram amantes. Quando Ricardo descobriu, ameaçou revelar tudo — destruindo a carreira de Marina e ferindo a reputação de Fernanda.</p>
        <p><strong>O Plano:</strong> Pedro desviou 7 ampolas de insulina do estoque ao longo de semanas. Marina preparou a dose letal. Pedro alterou os logs de acesso. Wilson, comprado com R$50 mil, apagou a gravação.</p>
        <p><strong>O Crime:</strong> Marina adicionou a insulina no café de Ricardo às 22h45. Às 23h15, quando o efeito começou, ela estava "na UTI" com testemunhas. Às 23h50, Ricardo colapsou na sala de reuniões.</p>
        <p><strong>Os Inocentes:</strong> Dr. Antônio Silva só queria seu poder de volta. Jorge Santos só vendia informação porque precisava do tratamento do filho. Ana Oliveira foi usada como bode expiatório.</p>
        <p style="color: var(--gold); font-style: italic;">"Os Crimes Mais Brutais São Cometidos Pelos Que Mais Amamos."</p>
      `
    },
    lose: {
      title: '💀 O Culpado Escapou...',
      result: 'Acusação incorreta. Marina e Pedro destruíram as evidências e fugiram.',
      story: `
        <h3>O Que Vocês Perderam</h3>
        <p>Um mês após a morte de Ricardo, Marina pediu exoneração do hospital e desapareceu. Três meses depois, Pedro renunciou e também sumiu. A polícia só conectou os pontos quando uma denúncia anônima chegou ao Ministério Público.</p>
        <p><strong>O que vocês deveriam ter percebido:</strong></p>
        <p>• A caneta de Marina na cena do crime</p>
        <p>• A senha alterada às 22h30</p>
        <p>• A reunião secreta de Pedro e Marina no estacionamento</p>
        <p>• Os 3 minutos de intervalo nos logs de Wilson</p>
        <p>• A conexão entre Marina e Fernanda (ex de Pedro)</p>
        <p style="color: var(--gold); font-style: italic;">"O amor transforma healers em assassinos quando os segredos se tornam armas."</p>
      `
    }
  }
};
