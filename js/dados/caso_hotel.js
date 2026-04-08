const casoHotel = {
  id: 'hotel',
  titulo: 'O Assassinato no Grand Hotel',
  subtitulo: 'Caso #2 — A Noite do Crime',
  icon: '🏨',
  intro: `O magnata do café <strong>Conde Victor Mendes</strong> foi encontrado morto em sua suíte presidencial no <strong>Grand Hotel Riviera</strong>. O corpo foi descoberto às 7h15. A janela do 15º andar estava aberta. A porta, trancada por dentro com a corrente de segurança. Cinco pessoas estavam hospedadas neste andar naquela noite — cada uma com motivos para querer Victor morto. Vocês têm <strong>90 minutos</strong> para desvendar este mistério.`,

  vitima: {
    nome: 'Conde Victor Mendes',
    role: 'Magnata do café, 58 anos',
    icon: '☕'
  },

  meta: {
    jogadores: '4-5 jogadores',
    duracao: '~90 minutos',
    dificuldade: 'Alta'
  },

  qrHint: {
    text: `"Victor era fascinado pelos códigos dos antigos romanos. Seu general favorito conquistou a Gália com cifras que mantiveram seus segredos em segurança por milênios..."`
  },

  locales: [
    {
      id: 'suite',
      name: 'Suíte Presidencial',
      icon: '🛋️',
      desc: 'Onde Victor foi encontrado. Luxo, morte e um detalhe perturbador.',
      narration: 'A suíte preserva a cena do crime. Victor foi encontrado caído próximo à mesa de trabalho, um copo de conhaque ao lado. O notebook estava aberto em uma planilha financeira. A janela dava para a área de serviço do prédio vizinho.',
      evidences: [
        {
          id: 'conhaque',
          icon: '🥃',
          name: 'Copo de conhaque com residuo',
          desc: 'O cálice ainda tem líquido. O cheiro é amargo demais para conhaque puro.',
          tag: '→ O veneno foi diluído na bebida',
          puzzle: null,
          collected: false
        },
        {
          id: 'testamento_hotel',
          icon: '📜',
          name: 'Testamento modificado',
          desc: 'No cofre do quarto, um testamento recente que modifica a distribuição do patrimônio.',
          tag: '→ Alguém se beneficiaria diretamente desta morte',
          puzzle: {
            id: 'puzzle_1',
            label: 'PUZZLE — REGISTRO DE ACESSO',
            question: 'No material impresso (Envelope 1), analise a tabela de registros. Qual é o ÚLTIMO acesso registrado à suíte 1501 na noite do crime?',
            answers: ['23:42', '23h42', '2342', '11:42'],
            hint: 'Compare os registros de acesso com a linha do tempo dos eventos.',
            successMsg: 'Correto! O último acesso foi às 23h42 — 3 minutos antes da falha das câmeras.',
            qrPiece: true
          },
          collected: false
        },
        {
          id: 'janela_aberta',
          icon: '🪟',
          name: 'Janela com marcas externas',
          desc: 'A janela do 15º andar está entreaberta. Há marcas de dedos na parte externa do vidro.',
          tag: '→ Alguém esteve na parte externa da janela',
          puzzle: null,
          collected: false
        }
      ]
    },
    {
      id: 'restaurante',
      name: 'Restaurante',
      icon: '🍣',
      desc: 'O restaurante japonês do hotel. Victor jantou aqui antes de morrer.',
      narration: 'O chef preparou um banquete para Victor e seus convidados. O reservado estava no canto mais privado, longe dos outros clientes.',
      evidences: [
        {
          id: 'cardapio_anotado',
          icon: '📋',
          name: 'Cardápio com anotação suspeita',
          desc: '"Sake especial" está escrito à mão no cardápio de Victor. Mas o chef nega ter feito tal sugestão.',
          tag: '→ Alguém adicionou algo ao pedido',
          puzzle: null,
          collected: false
        },
        {
          id: 'guardanapos',
          icon: '🧻',
          name: 'Guardanapos com iniciais',
          desc: 'Três guardanapos usadas, cada um bordado com as iniciais: B.M., R.F., C.L.',
          tag: '→ Os três principais suspeitos jantaram juntos',
          puzzle: {
            id: 'puzzle_2',
            label: 'PUZZLE — OS GUARDANAPOS',
            question: 'No material impresso (Envelope 2), observe a disposição dos guardanapos na mesa. Identifique o padrão espacial. Qual era a posição do guardanapo de R.F. em relação a Victor?',
            answers: ['ao lado', 'lado', 'adjacente', 'entre', 'centro'],
            hint: 'Observe a diagrama da mesa. R.F. estava sentado entre Beatriz e Carlos.',
            successMsg: 'Correto! R.F. estava sentado ao lado de Victor — único com acesso direto ao copo de Victor.',
            qrPiece: true
          },
          collected: false
        }
      ]
    },
    {
      id: 'piscina',
      name: 'Piscina e Spa do Rooftop',
      icon: '🏊',
      desc: 'O último lugar onde Victor foi visto com vida.',
      narration: 'Câmeras registraram Victor entrando na área da piscina às 22h45, onde ficou por 20 minutos. Depois, ninguém mais foi visto entrar ou sair — exceto uma figura encapuzada.',
      evidences: [
        {
          id: 'envelope_presente',
          icon: '✉️',
          name: 'Envelope lacrado na espreguiçadeira',
          desc: 'Um envelope com o brasão do hotel, endereçado a "V.M." com urgência marcada.',
          tag: '→ Victor recebeu uma mensagem crucial antes de morrer',
          puzzle: null,
          collected: false
        },
        {
          id: 'nota_sauna',
          icon: '📝',
          name: 'Nota na sauna',
          desc: 'Um bilhete encharcado foi encontrado no bolso de Victorna sauna.',
          tag: '→ A mensagem foi alterada pela água e vapor',
          puzzle: {
            id: 'puzzle_3',
            label: 'PUZZLE — A MENSAGEM NA SAUNA',
            question: 'No material impresso (Envelope 3), a nota está escrita de forma unusual. A sauna distorce sons e textos. Identifique o padrão e decodifique a mensagem: "APARTAMENTO SECRETO NO HOTEL" foi escrito de que forma?',
            answers: ['invertido', 'reverso', 'tras', 'ao contrario', 'ao contrário'],
            hint: 'A sauna tem efeito de espelho. Tente ler o texto ao contrário.',
            successMsg: 'Correto! A mensagem estava escrita ao contrário. Renato tinha um apartamento secreto no hotel.',
            qrPiece: true
          },
          collected: false
        }
      ]
    },
    {
      id: 'bar',
      name: 'Bar do Hotel',
      icon: '🍸',
      desc: 'O bar onde Victor passou seu último drink antes de subir.',
      narration: 'O barman lembra que Victor pediu um conhaque duplo e conversou com alguém por alguns minutos.',
      evidences: [
        {
          id: 'garrafas_vinho',
          icon: '🍷',
          name: 'Garrafas na adega',
          desc: 'Lista das garrafas abertas na noite do crime.',
          tag: '→ Uma garrafa especial foi reservada para alguém especial',
          puzzle: {
            id: 'puzzle_4',
            label: 'PUZZLE — O CARDÁPIO',
            question: 'No material impresso (Envelope 4), observe o cardápio do jantar. Há um código escondido: a primeira letra de cada item da página de VINHOS. Se B=Bordeaux, C=Chardonnay, 2=2015, 1=2018, qual é o número que esses códigos formam?',
            answers: ['7', 'sete'],
            hint: 'Conte o número de garrafas especiais abertas e some os anos.',
            successMsg: 'Correto! O código é 7. Uma garrafa especial foi aberta para o "hóspede do quarto 707".',
            qrPiece: true
          },
          collected: false
        },
        {
          id: 'camera_externa',
          icon: '📷',
          name: 'Câmera do beco de serviço',
          desc: 'A única câmera que funcionou registrou uma figura saindo às 23h51.',
          tag: '→ O assassino saiu carregando documentos',
          puzzle: null,
          collected: false
        }
      ]
    },
    {
      id: 'cofre',
      name: 'O Cofre Secreto',
      icon: '🔐',
      desc: 'O testamento codificado de Victor. A chave para tudo.',
      narration: 'Dentro do cofre, Victor guardava seu testamento mais recente — codificado de uma forma que apenas alguém com conhecimento especial poderia ler.',
      evidences: [
        {
          id: 'testamento_codificado',
          icon: '📜',
          name: 'Testamento Codificado',
          desc: 'O testamento de Victor, codificado com um método histórico.',
          tag: '→ Victor usava códigos baseados em criptografia romana',
          puzzle: {
            id: 'puzzle_final',
            label: 'ENIGMA FINAL — O TESTAMENTO DECODIFICADO',
            question: 'O QR Code revelou: "Cifra de César"! Aplique a cifra de César (cada letra deslocada 3 posições para trás: D→A, E→B, etc.) para decodificar: "UHQDWR IHUUD]"',
            answers: ['renato ferraz', 'renato'],
            hint: 'Na cifra de César, A→D, B→E, C→F... então para decodificar, vá 3 posições para trás.',
            successMsg: '🎯 ENIGMA FINAL RESOLVIDO! O testamento revela: RENATO FERRAZ é o beneficiário de 70% do patrimônio.',
            requiresQR: true
          },
          collected: false
        }
      ]
    }
  ],

  suspects: [
    {
      id: 'beatriz',
      name: 'Beatriz Mendes',
      role: 'Filha do Conde (32 anos)',
      avatar: '👩‍💃',
      desc: 'Filha única e herdeira legítima. Victor a excluiu do testamento.',
      alibi: '"Estava no spa até as 23h30, depois fui direto para meu quarto."',
      keywords: ['beatriz', 'mendes', 'filha', 'herdeira', 'bea', 'bia']
    },
    {
      id: 'renato',
      name: 'Renato Ferraz',
      role: 'Advogado (45 anos)',
      avatar: '👨‍💼',
      desc: 'Advogado que Victor contratou há apenas 3 meses. Subitamente tornou-se o principal beneficiário.',
      alibi: '"Estava no bar do hotel até meia-noite."',
      keywords: ['renato', 'ferraz', 'advogado', 'jurista']
    },
    {
      id: 'carlos',
      name: 'Carlos Lima',
      role: 'Sócio de negócios (51 anos)',
      avatar: '👨‍💻',
      desc: 'Sócio-fundador da Mendes & Lima Exports. Victor descobriu que Carlos estava desviando dinheiro.',
      alibi: '"Dormi no quarto às 22h."',
      keywords: ['carlos', 'lima', 'socio', 'sócio', 'executivo']
    },
    {
      id: 'fatima',
      name: 'Fátíma Rodrigues',
      role: 'Governanta (62 anos)',
      avatar: '👩‍🔧',
      desc: 'Trabalha no hotel há 30 anos. Victor a dispensou há 2 semanas.',
      alibi: '"Estava na minha casa, dormindo."',
      keywords: ['fatima', 'fatima', 'rodrigues', 'governanta', 'empregada']
    },
    {
      id: 'chef_kwan',
      name: 'Chef Kwan Lee',
      role: 'Chef do restaurante (38 anos)',
      avatar: '👨‍🍳',
      desc: 'Estrela Michelin do restaurante japonês. Victor prometia promovê-lo a chef executivo.',
      alibi: '"Estava na cozinha preparando o café da manhã."',
      keywords: ['kwan', 'lee', 'chef', 'cozinheiro']
    }
  ],

  solutions: {
    accusable: 'renato',
    motive: 'dinheiro',
    motiveCategory: 'Dinheiro',
    method: 'veneno',
    accomplice: 'beatriz'
  },

  motives: [
    { id: 'dinheiro', label: 'Dinheiro/Herança', keywords: ['dinheiro', 'herança', 'heranca', 'patrimonio', 'rico'] },
    { id: 'vinganca', label: 'Vingança', keywords: ['vingança', 'vinganca', 'desprezo'] },
    { id: 'segredo', label: 'Segredo', keywords: ['segredo', 'chantagem'] },
    { id: 'poder', label: 'Poder', keywords: ['poder', 'controle', 'empresa'] }
  ],

  hints: [
    { id: 1, title: 'Dica 1 — O Veneno', text: 'O conhaque de Victor tinha um gosto amargo anormal. Este é um sintoma de envenenamento por tetradotoxina — extraída de peixes.', cost: 0 },
    { id: 2, title: 'Dica 2 — A Chave', text: 'Beatriz tinha uma chave mestra que abre TODOS os quartos. Por que ela estava na rampa de serviço?', cost: 1 },
    { id: 3, title: 'Dica 3 — O Advogado', text: 'Renato Ferraz se tornou beneficiário de 70% do patrimônio. Mas ele só era advogado há 3 meses.', cost: 1 },
    { id: 4, title: 'Dica 4 — O DNA', text: 'O perfil de DNA encontrado no local é de alguém que estava no hotel pela primeira vez.', cost: 1 },
    { id: 5, title: 'Dica 5 — A Cumplicidade', text: 'Beatriz e Renato se conheceram há 6 meses — não 2 meses como declarado.', cost: 2 }
  ],

  revelacao: {
    win: {
      title: '🎉 Caso Encerrado com Sucesso!',
      result: 'Vocês acertaram! Renato Ferraz assassinou Victor Mendes, com cumplicidade de Beatriz.',
      story: `
        <h3>A Verdade Sobre o Caso do Grand Hotel</h3>
        <p><strong>A Parceria:</strong> Renato Ferraz e Beatriz Mendes se conheceram há 6 meses. O plano começou quando Victor excluiu Beatriz do testamento.</p>
        <p><strong>O Crime:</strong> Renato preparou o veneno (tetradotoxina) no conhaque de Victor. Beatriz forneceu a chave mestra para acessar a suíte pela escada de emergência.</p>
        <p><strong>A Distração:</strong> A ligação anônima sobre "fumaça" foi feita por Beatriz às 23h08, desviando a atenção da segurança.</p>
        <p><strong>Os Inocentes:</strong> Carlos Lima era inocente — suas dívidas eram reais, mas ele estava sendo chantageado. Chef Kwan e Fátima foram usados como suspeitas clássicas.</p>
        <p style="color: var(--gold); font-style: italic;">"A ganância transforma parceiros em cúmplices, e cúmplices em assassinos."</p>
      `
    },
    lose: {
      title: '💀 O Culpado Escapou...',
      result: 'Acusação incorreta. Os verdadeiros culpados escaparam com a herança.',
      story: `
        <h3>O Que Vocês Perderam</h3>
        <p>Renato Ferraz e Beatriz Mendes fugiram do país três dias após a morte de Victor. A polícia só descobriu a conexão meses depois.</p>
        <p><strong>O que vocês deveriam ter percebido:</strong></p>
        <p>• A chave mestra de Beatriz na rampa de serviço</p>
        <p>• O DNA de Renato no local do crime</p>
        <p>• A ligação anônima do quarto de Victor</p>
        <p>• O novo testamento beneficiando Renato</p>
        <p style="color: var(--gold); font-style: italic;">"O crime perfeito deixa poucas provas — mas uma conexão é suficiente para derrubar tudo."</p>
      `
    }
  }
};
