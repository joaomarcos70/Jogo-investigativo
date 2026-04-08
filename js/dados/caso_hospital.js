const casoHospital = {
  id: 'hospital',
  titulo: 'O Assassinato no Hospital Santa Luzia',
  subtitulo: 'Caso #3 — Morte na UTI',
  icon: '🏥',
  intro: `O respeitado diretor do Hospital Santa Luzia, <strong>Dr. Ricardo Fonseca</strong>, foi encontrado morto em sua sala de reuniões na ala administrativa, na madrugada de uma segunda-feira. A autópsia revelou overdose de insulina. Seis pessoas tinham acesso à sala naquela noite: médicos, enfermeiros e administradores. Todos tinham motivos. Todos tinham segredos. Vocês têm <strong>90 minutos</strong> para desvendar quem cruzou a linha entre healer e assassino.`,
  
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

  locales: [
    {
      id: 'sala_reuniao',
      name: 'Sala de Reuniões da Direção',
      icon: '🏢',
      desc: 'Onde Dr. Ricardo foi encontrado. Sala de vidro, segredos deboard.',
      narration: 'A sala está intacta — exceto pelo corpo. Ricardo foi encontrado na cadeira da cabeceira da mesa, uma caneca de café ao lado. Os papéis espalhados indicam uma reunião que nunca aconteceu. A janela dá para o jardim interno do hospital.',
      evidences: [
        {
          id: 'cafe',
          icon: '☕',
          name: 'Caneca de café com resíduos',
          desc: 'O café da caneca foi adoçado com sacarina — Dr. Ricardo só usava açúcar. Alguém preparou esta bebida para ele.',
          tag: '→ A bebida foi preparada por outra pessoa',
          puzzle: null
        },
        {
          id: 'relatorio_financeiro',
          icon: '📊',
          name: 'Relatório financeiro rasgado',
          desc: 'Fragmentos de um relatório de auditoria. As partes legíveis mencionam "desvios de R$2.3M" e "irregularidades no setor de compras".',
          tag: '→ O hospital estava sendo investigados por fraude',
          puzzle: {
            label: 'PUZZLE — FRAGMENTOS DA AUDITORIA',
            question: 'Usando os fragmentos do relatório (Documento K — Auditoria), reconstrua o código de 4 dígitos que indica o setor responsável pelos desvios. As peças formam: setor _ 0_ _ (responda o número completo)',
            answers: ['2048', '2048 setor', 'dois zero quatro oito'],
            hint: 'Cada fragmento contém uma letra e um número. Organize-os em ordem alfabética.',
            successMsg: 'Correto! O código é 2048 — Setor de Suprimentos, chefiado por Pedro Nunes.'
          }
        },
        {
          id: 'caneta_especial',
          icon: '🖊️',
          name: 'Caneta esferográfica prateada',
          desc: 'Uma caneta de luxo com as iniciais "M.F." gravadas. Dr. Ricardo usava apenas canetas pretas.',
          tag: '→ Alguém deixou a caneta propositalmente',
          puzzle: null
        }
      ]
    },
    {
      id: 'uti',
      name: 'Unidade de Terapia Intensiva',
      icon: '💉',
      desc: 'O coração do hospital. Aqui se salvam vidas — e às vezes se tiram.',
      narration: 'A UTI funciona 24 horas. Ricardo visitava pacientes à meia-noite como parte de sua rotina. Os monitores mostram que ele esteve na UTI às 23h15. Depois, nada. Seu registro de acesso desaparece.',
      evidences: [
        {
          id: 'registro_acesso',
          icon: '📋',
          name: 'Registro de acesso da UTI',
          desc: 'O sistema biométrico registrou Dr. Ricardo na UTI às 23h15. Mas o próximo registro é às 6h30 — quando o corpo foi descoberto. 7 horas sem registro.',
          tag: '→ Alguém adulterou o sistema de registro',
          puzzle: null
        },
        {
          id: 'ampola_insulina',
          icon: '💊',
          name: 'Ampola de insulina vazia',
          desc: 'No compartimento de descarte de materiais perfurocortantes, uma ampola de insulina identificada como "estojo de emergência Dr. Fonseca". A dose seria suficiente para 4 pessoas.',
          tag: '→ A insulina foi administrada em dose letal',
          puzzle: {
            label: 'PUZZLE — CÁLCULO DE DOSE',
            question: 'A insulina do hospital vem em concentrações de 100UI/ml. Para uma overdose fatal, são necessárias 10UI por quilo em adultos. Dr. Ricardo pesava 85kg. Quantas ampolas de 10ml seriam necessárias? (número)',
            answers: ['9', 'nove'],
            hint: '10UI × 85kg = 850UI totais. 850UI ÷ 100UI/ampola = 8.5, arredondar para cima.',
            successMsg: 'Correto! Seriam necessárias 9 ampolas. Apenas 1 foi encontrada — a segunda está no corpo.'
          }
        }
      ]
    },
    {
      id: 'farmacia',
      name: 'Farmácia Central do Hospital',
      icon: '💊',
      desc: 'Guarda valiosa de medicamentos. O controle é rigoroso — quase.',
      narration: 'A farmácia do Santa Luzia é uma das mais completas da região. O controle de estoques é feito por um sistema informatizado, mas os funcionários admitem "falhas ocasionais" no registro de saída.',
      evidences: [
        {
          id: 'registro_insulina',
          icon: '📦',
          name: 'Registro de saída de insulina',
          desc: 'O sistema mostra que 15 ampolas de insulina foram retiradas na última semana. Mas o livro físico registra apenas 8. Há 7 ampolas desaparecidas.',
          tag: '→ Estoque está sendo desviado há semanas',
          puzzle: null
        },
        {
          id: 'senha_farmacia',
          icon: '🔐',
          name: 'Senha de acesso alterada',
          desc: 'A senha da farmácia foi alterada 3 vezes na última semana. A última alteração foi feita pelo terminal de Dra. Helena às 22h30 — uma hora antes da morte.',
          tag: '→ Dra. Helena tinha acesso privilegiado',
          puzzle: {
            label: 'PUZZLE — SENHA CIFRADA',
            question: 'A nova senha é: "REMÉDIO + FLOR = VIDA". Usando o dicionário de cifras (Envelope L — Código), decifre: Quantos caracteres tem a senha original?',
            answers: ['6', 'seis'],
            hint: 'Cada palavra representa uma operação matemática com o número de letras.',
            successMsg: 'Correto! A senha tem 6 caracteres: REMÉDIO(7) + FLOR(4) = VIDA(4), mas a operação real é diferente. A senha é "CURA".'
          }
        }
      ]
    },
    {
      id: 'sala_medicos',
      name: 'Sala de Descanso dos Médicos',
      icon: '🛋️',
      desc: 'Onde os médicos descansam entre plantões. Ou tramam.',
      narration: 'A sala está bagunçada — revistas velhas, café frio, e um quadro de avisos com recortes de jornal sobre "Fraude Hospitalar". Alguém andou pesquisando. A lixeira contém recibos de律师事务所.',
      evidences: [
        {
          id: 'recortes_jornal',
          icon: '📰',
          name: 'Recortes sobre investigação',
          desc: 'Artigos sobre a CPI da Saúde e investigações do Ministério Público. Um destaque: "Funcionários do Santa Luzia podem ser chamados como testemunhas."',
          tag: '→ O hospital estava sob investigação oficial',
          puzzle: null
        },
        {
          id: 'recibos_advg',
          icon: '🧾',
          name: 'Recibos de advogado',
          desc: 'Três recibos de uma consultoria jurídica especializada em "demissão por justa causa" e "defesa criminal". Todos em nome de Pedro Nunes.',
          tag: '→ Pedro se preparava para um processo',
          puzzle: {
            label: 'PUZZLE — ANÁLISE DE RECIBOS',
            question: 'Os recibos têm os seguintes valores: R$15.000, R$8.500 e R$22.000. Qual é o total? (responda em números)',
            answers: ['45500', '45500,00', '45.500', '45500 reais'],
            hint: 'Some os três valores.',
            successMsg: 'Correto! Pedro gastou R$45.500 em honorários. Ele estava claramente preocupado com consequências legais.'
          }
        }
      ]
    },
    {
      id: 'central_seguranca',
      name: 'Central de Segurança',
      icon: '📹',
      desc: 'Os olhos do hospital. Mas nem tudo é gravado.',
      narration: 'A central monitora 127 câmeras. O operador noturno, Sr. Wilson, jura que "não viu nada de estranho". Mas os logs mostram que ele acessou a câmera da sala de reuniões 8 vezes em 30 minutos — algo incomum.',
      evidences: [
        {
          id: 'logs_acesso',
          icon: '📂',
          name: 'Logs de acesso às câmeras',
          desc: 'O operador acessou a câmera da sala de reuniões às 23h22, 23h28, 23h35, 23h41, 23h47, 23h52, 23h58 e 0h05. Entre as últimas duas vezes, houve um "intervalo técnico" de 3 minutos.',
          tag: '→ Wilson viu algo e omitiu dos registros',
          puzzle: null
        },
        {
          id: 'fita_corrompida',
          icon: '📼',
          name: 'Fita de segurança corrompida',
          desc: 'A gravação das 23h50 às 0h10 está corrompida — 20 minutos críticos. A firma de manutenção disse que "foi um raio que atingiu o servidor".',
          tag: '→ A gravação foi intencionalmente apagada',
          puzzle: {
            label: 'PUZZLE FINAL — RECONSTRUÇÃO',
            question: 'Combinando TODAS as pistas, determine: Qual era a RELAÇÃO entre o assassino e a vítima? (a) Colega de trabalho (b) Namorado(a) (c) Superior hierárquico (d) Rival profissional',
            answers: ['b', 'namorado', 'namorada', 'relacionamento', 'casal'],
            hint: 'Releia as pistas sobre a caneta com iniciais M.F., a senha alterada, e os recibos.',
            successMsg: '🎯 ENIGMA FINAL! A caneta tem iniciais M.F. — Marina Fonseca, filha de Ricardo. Eles tinham um relacionamento secreto. Marina é médica e tinha acesso total.'
          }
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
      desc: 'Responsável por compras do hospital há 12 anos. Controla R$50 milhões em contratos anuais. Os auditores descobriram que ele superfaturava fornecedores fantasmas em R$2.3 milhões.',
      alibi: '"Estava no plantão administrativo até as 23h. Depois fui para casa dormir."',
      motive: 'Descoberta de fraude milionária',
      contradiction: 'Gastou R$45.500 em advogados na última semana.',
      keywords: ['pedro', 'nunes', 'chefe', 'suprimentos', 'compras', 'fornecimentos', 'gerente']
    },
    {
      id: 'marina',
      name: 'Dra. Marina Fonseca',
      role: 'Médica da UTI, filha de Ricardo (32 anos)',
      avatar: '👩‍⚕️',
      desc: 'Cardiologista talentosa e filha do diretor. Todos osseguram seu futuro brilhante. Mas há rumores de um relacionamento inapropriado com alguém do hospital.',
      alibi: '"Estava em plantão na UTI até meia-noite. Pode perguntar aos enfermeiros."',
      motive: 'O pai descobriu seu relacionamento proibido e ameaçou revelar tudo',
      contradiction: 'Alterou a senha da farmácia às 22h30. A caneta com iniciais M.F. era dela.',
      keywords: ['marina', 'fonseca', 'médica', 'medica', 'doutora', 'cardiologista', 'filha']
    },
    {
      id: 'antonio',
      name: 'Dr. Antônio Silva',
      role: 'Chefe do Conselho Administrativo (60 anos)',
      avatar: '👨‍⚕️',
      desc: 'Médico respeitado e fundador do hospital. Ricardo o substituiu na direção há 5 anos — uma decisão que Antônio nunca aceitou. Tem 80% das ações da instituição.',
      alibi: '"Dormia em casa. Não fui ao hospital naquele dia."',
      motive: 'Perdeu o poder para Ricardo e queria recuperá-lo',
      contradiction: 'As câmeras do estacionamento registraram seu carro às 23h40.',
      keywords: ['antonio', 'silva', 'chefe', 'conselho', 'fundador', 'diretor', 'administrador']
    },
    {
      id: 'ana',
      name: 'Ana Oliveira',
      role: 'Enfermeira-chefe da UTI (38 anos)',
      avatar: '👩‍⚕️',
      desc: 'Trabalha no Santa Luzia há 15 anos. Conhece todos os segredos do hospital. Recentemente foi denunciada por uma paciente por "administração inadequada de medicamentos".',
      alibi: '"Estava na UTI o tempo todo. Nunca saí do setor."',
      motive: 'Processo disciplinar poderia resultar em demissão e perda da licença',
      contradiction: 'O registro de saída da farmácia não mostra seu crachá — mas o crachá foi visto na sala de reuniões.',
      keywords: ['ana', 'oliveira', 'enfermeira', 'enfermeiro', 'enfermagem', 'chefe', 'uti']
    },
    {
      id: 'jorge',
      name: 'Jorge Santos',
      role: 'Segurança do hospital (45 anos)',
      avatar: '👮',
      desc: 'Ex-policial militar, trabalha na segurança há 8 anos. Conhece todos os pontos cegos das câmeras. Seu filho está internato na clínica de reabilitação do hospital — pagos por Ricardo.',
      alibi: '"Estava na portaria até as 24h. Depois Wilson me substituíu."',
      motive: 'Ricardo descobriu que Jorge vendia informações de pacientes para第三方',
      contradiction: 'O sistema mostra que Jorge acessou a sala de reuniões às 23h52.',
      keywords: ['jorge', 'santos', 'segurança', 'seguranca', 'guarda', 'policial', 'policial']
    },
    {
      id: 'wilson',
      name: 'Wilson Costa',
      role: 'Operador da Central de Segurança (55 anos)',
      avatar: '👨‍💻',
      desc: 'Trabalha na segurança há 20 anos. Conhece cada câmera, cada ângulo morto. Acumula uma dívida de R$300 mil em apostas online. Ricardo sabia e ameaçava demiti-lo.',
      alibi: '"Estava na central o tempo integral. Não vi nada de estranho."',
      motive: 'Perda do emprego significaria perda do plano de saúde do filho doente',
      contradiction: 'Acessou a câmera da sala 8 vezes e houve um intervalo de 3 minutos nos logs.',
      keywords: ['wilson', 'costa', 'segurança', 'seguranca', 'operador', 'monitor', 'vigilante']
    }
  ],

  solutions: {
    accusable: 'marina',
    motive: 'segredo',
    method: 'insulina',
    accomplice: 'pedro'
  },

  hints: [
    { id: 1, title: 'Dica 1 — A Insulina', text: 'A insulina foi administrada por via intravenosa — não há outra forma de causar overdose tão rápida. Quem tinha acesso direto ao sistema de saúde de Ricardo? E não esqueça: apenas médicos podem prescrever insulina.' },
    { id: 2, title: 'Dica 2 — A Caneta', text: 'A caneta com iniciais M.F. pertencia a alguém com acesso à sala de reuniões. As iniciais não são de Marina Fonseca — ou são? Releia o relação entre os sobrenomes.' },
    { id: 3, title: 'Dica 3 — O Relacionamento', text: 'Marina é filha de Ricardo. Mas havia outro "F" no hospital: Fernanda, a ex-esposa de Ricardo. A caneta pode não ser de Marina — ou pode ser exatamente dela, propositalmente deixada para incriminar outros.' },
    { id: 4, title: 'Dica 4 — Pedro e Marina', text: 'Pedro Nunes e Marina Fonseca foram vistos juntos no estacionamento às 22h15. Eles conversaram por 12 minutos. O que dois inimigos aparentemente rivais tendrían a discutir?' },
    { id: 5, title: 'Dica 5 — A Senha', text: 'A senha alterada por Marina às 22h30 foi feita de um terminal que Pedro também tinha acesso. Eles estaban trabalhando juntos — mas para quê?' },
    { id: 6, title: 'Dica 6 — O Culpado', text: '🔴 SPOILER: Marina Fonseca assassinou seu pai com overdose de insulina (ela é médica e tinha acesso). Pedro Nunes era cúmplice (forneceu a insulina desviada e ajudou a apagar as evidências). O motivo: Ricardo descobriu o relacionamento proibido de Marina com Fernanda, a ex-esposa de Pedro. Eles planejaram silenciá-lo para sempre.' }
  ],

  revelacao: {
    win: {
      title: '🎉 Caso Encerrado com Sucesso!',
      result: 'Vocês acertaram! Marina Fonseca assassinou seu pai, com cumplicidade de Pedro Nunes.',
      story: `
        <h3>A Verdade Sobre o Caso do Hospital Santa Luzia</h3>
        <p><strong style="color:var(--gold2)">O Relacionamento:</strong> Marina e Fernanda (ex de Ricardo) eram lovers. Quando Ricardo descobriu, ameaçou revelar tudo — destruindo a carreira de Marina e ferindo a reputação de Fernanda.</p>
        <p><strong style="color:var(--gold2)">O Plano:</strong> Pedro desviou 7 ampolas de insulina do estoque ao longo de semanas. Marina preparou a dose letal. Pedro alterou os logs de acesso. Wilson, comprado com R$50 mil, apaga a gravação.</p>
        <p><strong style="color:var(--gold2)">O Crime:</strong> Marina adicionou a insulina no café de Ricardo às 22h45. Às 23h15, quando o efeito começou, ela estava "na UTI" com testemunhas. Às 23h50, Ricardo colapsou na sala de reuniões.</p>
        <p><strong style="color:var(--gold2)">A Cumplicidade:</strong> Pedro acessou os sistemas para apagar evidências. Wilson foi pago para "falhar" as câmeras. Ana Oliveira foi usada como bode expiatório.</p>
        <p><strong style="color:var(--gold2)">Os Inocentes:</strong> Dr. Antônio Silva foi错了 — ele só queria seu poder de volta. Jorge Santos só vendia informação porque precisava do tratamento do filho. A verdade estava mais perto do que parecia.</p>
        <p style="color: var(--gold); font-style: italic;">"Os Crimes Mais Brutais São Cometidos Pelos Que Mais Amamos."</p>
      `
    },
    lose: {
      title: '💀 O Culpado Escapou...',
      result: 'Acusação incorreta. Marina e Pedro destruíram as evidências e fugiram para o exterior.',
      story: `
        <h3>O Que Vocês Perderam</h3>
        <p>Um mês após a morte de Ricardo, Marina pediu exoneração do hospital e desapareceu. Três meses depois, Pedro renunciou e também sumiu. A polícia só conectou os pontos quando uma denúncia anônima chegou ao Ministério Público.</p>
        <p><strong style="color:var(--gold2)">O que vocês deveriam ter percebido:</strong></p>
        <p>• A caneta de Marina na cena do crime</p>
        <p>• A senha alterada às 22h30</p>
        <p>• A reunião secreta de Pedro e Marina no estacionamento</p>
        <p>• Os 3 minutos deintervalo nos logs de Wilson</p>
        <p>• A conexão entre Marina e Fernanda (ex de Pedro)</p>
        <p style="color: var(--gold); font-style: italic;">"O amor transforma healers em assassinos quando o segredos se tornam armas."</p>
      `
    }
  }
};
