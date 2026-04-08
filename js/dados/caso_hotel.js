const casoHotel = {
  id: 'hotel',
  titulo: 'O Assassinato no Grand Hotel',
  subtitulo: 'Caso #2 — A Noite do Crime',
  icon: '🏨',
  intro: `O magnata do café <strong>Conde Victor Mendes</strong> foi encontrado morto em sua suíte presidencial no <strong>Grand Hotel Riviera</strong>, na manhã de uma importante reunião de negócios. O corpo foi descoberto pela equipe de limpeza às 7h15. A janela do 15º andar estava aberta. A porta, trancada por dentro com a corrente de segurança. Cinco pessoas estavam hospedadas neste andar naquela noite — cada uma com motivos para querer Victor morto. Vocês têm <strong>90 minutos</strong> para desvendar este mistério.`,
  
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

  locales: [
    {
      id: 'suite_presidencial',
      name: 'Suíte Presidencial',
      icon: '🛋️',
      desc: 'Onde Victor foi encontrado. Luxo, morte e um detalhe perturbador.',
      narration: 'A suíte preserva a cena do crime. Victor foi encontrado caído próximo à mesa de trabalho, um copo de conhaque ao lado. O notebook estava aberto em uma planilha financeira. A janela dava para a área de serviço do prédio vizinho — impossível de alcançar.',
      evidences: [
        {
          id: 'conhaque',
          icon: '🥃',
          name: 'Copo de conhaque com residuo',
          desc: 'O cálice ainda tem líquido. O cheiro é amargo demais para conhaque puro — há algo mais.',
          tag: '→ O veneno foi diluído na bebida',
          puzzle: null
        },
        {
          id: 'testamento_hotel',
          icon: '📜',
          name: 'Testamento modificado',
          desc: 'No cofre do quarto, um testamento recente (datado de 2 dias antes) que modifica a distribuição do patrimônio de Victor.',
          tag: '→ Alguém se beneficiaria diretamente desta morte',
          puzzle: {
            label: 'PUZZLE — CIFRA DO TESTAMENTO',
            question: 'No testamento hay palabras tachadas y números escritos al margen. Usando el patrón del sobre adjunto (Sobre F — Clave del Código), descifre: ¿Cuál es el nombre del nuevo beneficiario?',
            answers: ['renato', 'renato ferraz'],
            hint: 'Observe as letras tachadas no testamento. Elas formam uma mensagem oculta.',
            successMsg: 'Correto! Renato Ferraz é o novo beneficiário de 70% do patrimônio.'
          }
        },
        {
          id: 'janela_aberta',
          icon: '🪟',
          name: 'Janela com marcas externas',
          desc: 'A janela do 15º andar está entreaberta. Do lado de fora, um pequeno parapeito de 30cm — impossível de caminhar. Mas há marcas de dedos na parte externa do vidro.',
          tag: '→ Alguém esteve na parte externa da janela',
          puzzle: null
        }
      ]
    },
    {
      id: 'corredor',
      name: 'Corredor do 15° Andar',
      icon: '🚪',
      desc: 'O corredor onde estão as suítes. Câmeras ealek malfunctionaram por 47 minutos.',
      narration: 'O tapete vermelho do corredor absorveu todos os sons. As câmeras do hotel registraram 47 minutos de falha técnica entre 23h30 e 0h17 — precisamente a janela da morte. Os funcionários negam qualquer movimento suspeito.',
      evidences: [
        {
          id: 'camera_falha',
          icon: '📹',
          name: 'Relatório de falha das câmeras',
          desc: 'O técnico de segurança reportou "falha no sistema de gravação" durante os 47 minutos críticos. Mas o disco rígido estava intacto.',
          tag: '→ A falha foi causada intencionalmente',
          puzzle: null
        },
        {
          id: 'chave_mestra',
          icon: '🔑',
          name: 'Chave mestra achada na rampa de serviço',
          desc: 'Perto da escada de emergência, uma chave mestra de hóspede. A etiqueta mostra "Suíte 1512" — a suite de Beatriz.',
          tag: '→ Beatriz teve acesso a todas as suítes',
          puzzle: {
            label: 'PUZZLE — REGISTRO DE ACESSO',
            question: 'Com base nas senhas de acesso dos quartos (Cartão H — Registros), em qual horário EXATO a suite de Victor foi desbloqueada pela última vez na noite do crime?',
            answers: ['23:42', '23h42', '2342', '11:42'],
            hint: 'Compare os registros de acesso com a linha do tempo dos eventos.',
            successMsg: 'Correto! O último acesso foi às 23h42 — 3 minutos antes da falha das câmeras.'
          }
        }
      ]
    },
    {
      id: 'restaurante',
      name: 'Restaurante 八',
      icon: '🍣',
      desc: 'O restaurante japonês do hotel. Victor jantou aqui antes de morrer.',
      narration: 'O chef preparou um banquete para Victor e seus convidados. O reservado estava no canto mais privado, longe dos outros clientes. No cardápio, uma anotação manuscrita: "Reserva especial — apenas para o Conde".',
      evidences: [
        {
          id: 'cardapio_anotado',
          icon: '📋',
          name: 'Cardápio com anotação suspeita',
          desc: '"Sake especial - recommended by Chef Kwan" está escrito à mão no cardápio de Victor. Mas o chef nega ter feito tal sugestão.',
          tag: '→ Alguém又多了一层伪装',
          puzzle: null
        },
        {
          id: 'guardanapos',
          icon: '🧻',
          name: 'Guardanapos com iniciais',
          desc: 'Três guardanapos usadas, cada um bordado com as iniciais de um suspeito: B.M., R.F., C.L.',
          tag: '→ Os três principais suspeitos jantaram juntos',
          puzzle: {
            label: 'PUZZLE — INICIAIS MISTERIOSAS',
            question: 'Usando o envelope de pistas (Envelope I — Análise de Iniciais), determine: Qual é a OCCUPAÇÃO de R.F. se suas iniciais correspondem à professions 4ª e 12ª do alfabeto?',
            answers: ['advogado', 'advogada', 'jurista', 'adv'],
            hint: 'A 4ª letra é D, a 12ª é L. Procure uma profissão que comece com D e tenha L.',
            successMsg: 'Correto! R.F. (Renato Ferraz) é advogado — e foi quem redigiu o novo testamento.'
          }
        }
      ]
    },
    {
      id: 'piscina',
      name: 'Piscina e Spa do Rooftop',
      icon: '🏊',
      desc: 'O último lugar onde Victor foi visto com vida.',
      narration: 'Câmeras registraram Victor entrando na área da piscina às 22h45, onde ficou por 20 minutos. O massagista estava com ele. Depois, ninguém mais foi visto entrar ou sair — exceto uma figura encapuzada pelas escadas de emergência.',
      evidences: [
        {
          id: 'envelope_presente',
          icon: '✉️',
          name: 'Envelope lacrado na espreguiçadeira',
          desc: 'Um envelope com o brasão do hotel, endereçado a "V.M." com a urgência marcada: "URGENTE — Ler esta noite".',
          tag: '→ Victor recebeu uma mensagem crucial antes de morrer',
          puzzle: null
        },
        {
          id: 'toalhas_sanguinarias',
          icon: '🩹',
          name: 'Toalhas manchadas de sangue',
          desc: 'No compartimento de armazenamento do spa, toalhas manchadas com sangue tipo AB — compatível com o de Victor. Alguém se feriu na operação.',
          tag: '→ O assassino也可能受伤',
          puzzle: {
            label: 'PUZZLE — ANÁLISE DNA',
            question: 'Os resultados do DNA (Laudo J — Perícia) mostram 3 perfis. O perfíl 1 é da vítima. O perfíl 2 está no hotel há 5 anos. O perfíl 3 apareceu pela primeira vez às 23h55. Quem é o perfíl 3? (Digite o nome)',
            answers: ['renato', 'renato ferraz', 'ferraz', 'advogado'],
            hint: 'O perfíl 3 não está no banco de dados do hotel. Mas está nos registros corporativos.',
            successMsg: 'Correto! O DNA corresponde a Renato Ferraz, o novo advogado de Victor.'
          }
        }
      ]
    },
    {
      id: 'lobby',
      name: 'Lobby do Hotel',
      icon: '🛎️',
      desc: 'O movimento noturno do hotel. Três recepcionistas, uma multidão de segredos.',
      narration: 'O lobby é o coração do hotel. Câmeras, recepcionistas, e o fluxo constante de hóspedes criam um ruido perfeito para activities suspectas. As 23h, uma chamada anônima alertou sobre "fumaça no 15º andar" — mas era apenas o sistema de segurança.',
      evidences: [
        {
          id: 'chamada_anonima',
          icon: '📞',
          name: 'Registro da chamada anônima',
          desc: 'Às 23h08, uma chamada do númeroramo 1512 foi feita para a recepção, alertando sobre "fumaça". Não havia fumaça. A chamada desviou a atenção da segurança.',
          tag: '→ O assassino tentou ganar tempo',
          puzzle: null
        },
        {
          id: 'camera_ externa',
          icon: '📷',
          name: 'Câmera do beco de serviço',
          desc: 'A única câmera que funcionou na hora do crime registrou uma figura saindo pela porta de serviço às 23h51, carregando uma bolsa masculina preta.',
          tag: '→ O assassino saiu com pruebags do hotel',
          puzzle: {
            label: 'PUZZLE FINAL — A RASTREABILIDADE',
            question: 'UsandoTODAS as pistas coletadas, determine: Por qual saída o assassino saiu do edificio? (a) Porta principal (b) Estacionamento (c) Serviço de quarto (d) Escada de emergência',
            answers: ['d', 'escada', 'escada de emergência', 'emergência', 'emergency exit'],
            hint: 'A figura estava encapuzada. A llamada anônimaurtuiu os seguranças. Releia as pistas sobre a saida.',
            successMsg: '🎯 ENIGMA FINAL! O assassino saiu pela escada de emergência às 23h51 — provando que conhecia o hotel intimately.'
          }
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
      desc: 'Filha única e herdeira legítima. Victor a excluiu do testamento anterior e agora a substituiu por Renato Ferraz, seu novo advogado. Beatriz sempre foi a favorita do pai — até descobrir que ele tinha um filho secreto.',
      alibi: '"Estava no spa até as 23h30, depois fui direto para meu quarto. Liguei para a recepção reclamando do barulho."',
      motive: 'Deserdada pelo pai que preferiu um estranho',
      contradiction: 'Possuía chave mestra do hotel e estava no andar do crime.',
      keywords: ['beatriz', 'mendes', 'filha', 'herdeira', 'bea', 'bia']
    },
    {
      id: 'renato',
      name: 'Renato Ferraz',
      role: 'Advogado (45 anos)',
      avatar: '👨‍💼',
      desc: 'Advogado astuto que Victor contratou há apenas 3 meses. Subitamente tornou-se o principal beneficiário do testamento. Seus métodos são questionáveis, mas seus resultados, impecáveis.',
      alibi: '"Estava no bar do hotel até meia-noite. O barman pode confirmar — tomei 4 whiskys."',
      motive: 'Herança milionária sem explicaçadequada',
      contradiction: 'DNA encontrado no local do crime. Novo no testamento.',
      keywords: ['renato', 'ferraz', 'advogado', 'jurista', 'adv', 'de lawyer']
    },
    {
      id: 'carlos',
      name: 'Carlos Lima',
      role: 'Socio de negócios (51 anos)',
      avatar: '👨‍💻',
      desc: 'Sócio-fundador da Mendes & Lima Exports. Victor descobriu que Carlos estava desviando dinheiro da empresa há anos. Uma reunião de confronto estava marcada para a manhã seguinte.',
      alibi: '"Dormi no quarto às 22h. Tenho insônia e tomo sonífero — não ouvi nada."',
      motive: 'Victor ia expôr seus crimes financeiros',
      contradiction: 'O sonífero que disse tomar não estava em nenhum pharmacy local.',
      keywords: ['carlos', 'lima', 'socio', 'sócio', 'executivo', 'ceo', 'gerente']
    },
    {
      id: 'fatima',
      name: 'Fátíma Rodrigues',
      role: 'Governanta (62 anos)',
      avatar: '👩‍🔧',
      desc: 'Trabalha no hotel há 30 anos. Conhece cada segredo, cada cantinho, cada possibilidade. Victor a dispensou há 2 semanas, citando "reestruturação".',
      alibi: '"Estava na minha casa, dormindo. Vivo a 15 minutos do hotel."',
      motive: 'Despedida depois de 30 anos de lealdade',
      contradiction: 'Sua chave de funcionária foi usada na suíte de Victor às 23h42.',
      keywords: ['fatima', 'fatima', 'rodrigues', 'governanta', 'empregada', 'funcionária', 'hotel']
    },
    {
      id: 'chef_kwan',
      name: 'Chef Kwan Lee',
      role: 'Chef do restaurante (38 anos)',
      avatar: '👨‍🍳',
      desc: 'Estrela Michelin do restaurante japonês. Victor prometia promover Kwan a chef executivo global — mas os documentos nunca foram assinados. Rumores de que Kwan possui dupla cidadania.',
      alibi: '"Estava na cozinha preparando o café da manhã. Às 23h eu já havia encerrado."',
      motive: 'Promessa de trabalho quebrada',
      contradiction: 'Sua luva de serviço estava no balcão da suíte de Victor.',
      keywords: ['kwan', 'lee', 'chef', 'cozinheiro', 'cozinheira', 'korean', 'coreano']
    }
  ],

  solutions: {
    accusable: 'renato',
    motive: 'dinheiro',
    method: 'veneno',
    accomplice: 'beatriz'
  },

  hints: [
    { id: 1, title: 'Dica 1 — O Veneno', text: 'O conhaque de Victor tinha um gosto amargo anormal. Este é um sintoma clássico de envenenamento por digitalis — o mesmo veneno usado em casos anteriores. Mas há algo mais aqui...' },
    { id: 2, title: 'Dica 2 — A Chave', text: 'Beatriz tinha uma chave mestra que abre TODOS os quartos do hotel. Incluindo a suíte de Victor. Por que ela estava na rampa de serviço?' },
    { id: 3, title: 'Dica 3 — O Advogado', text: 'Renato Ferraz se tornou beneficiário de 70% do patrimônio de Victor. Mas ele só era advogado há 3 meses. Por que Victor confiaria tanto em alguém tão novo?' },
    { id: 4, title: 'Dica 4 — O DNA', text: 'O perfil de DNA encontrado no local é de alguém que estava no hotel pela primeira vez naquela noite — segundo os registros. Mas alguém com esse perfil pode ter visitado antes, sob outra identidade.' },
    { id: 5, title: 'Dica 5 — A Cumplicidade', text: 'Este não é um crime solitario. Beatrice e Renato se conheceram há 2 meses, segundo os registros do lobby. E foi Renato quem sugeriu a mudança no testamento.' },
    { id: 6, title: 'Dica 6 — O Culpado', text: '🔴 SPOILER: Renato Ferraz é o assassino (envenenou o conhaque). Beatrice Mendes é cúmplice (forneceu a chave mestra e distraiu a segurança com a chamada). O motivo: dinheiro. A investigação financeira revelou que eles se conhecem há mais tempo do que parecem.' }
  ],

  revelacao: {
    win: {
      title: '🎉 Caso Encerrado com Sucesso!',
      result: 'Vocês acertaram! Renato Ferraz assassinou Victor Mendes, com cumplicidade de Beatriz.',
      story: `
        <h3>A Verdade Sobre o Caso do Grand Hotel</h3>
        <p><strong style="color:var(--gold2)">A Parceria:</strong> Renato Ferraz e Beatriz Mendes se conheceram em um evento há 6 meses — não 2 meses como declarado. O plano começou quando Victor excluiu Beatriz do testamento.</p>
        <p><strong style="color:var(--gold2)">O Crime:</strong> Renato preparou o veneno (tetradotoxina, extraída de peixes) no conhaque de Victor. Beatriz forneceu a chave mestra para acessar a suíte pela escada de emergência.</p>
        <p><strong style="color:var(--gold2)">A Distração:</strong> A ligação anônima sobre "fumaça" foi feita por Beatriz do quarto de Victor às 23h08, desviando a atenção da segurança.</p>
        <p><strong style="color:var(--gold2)">A Fuga:</strong> Renato saiu pela escada de emergência às 23h51, levando documentos comprometedores de Victor como "prova" de seu trabalho.</p>
        <p><strong style="color:var(--gold2)">Os Inocentes:</strong> Carlos Lima era innocent — suas deudas eram reais, mas ele estava sendo chantageado, não desviando dinheiro. Chef Kwan e Fátima foram usados como suspeitas clássicas.</p>
        <p style="color: var(--gold); font-style: italic;">"A ganância transforma parceiros em cúmplices, e cúmplices em assassinos."</p>
      `
    },
    lose: {
      title: '💀 O Culpado Escapou...',
      result: 'Acusação incorreta. Os verdadeiros culpados escaparam com a herança.',
      story: `
        <h3>O Que Vocês Perderam</h3>
        <p>Renato Ferraz e Beatriz Mendes fugiram do país três dias após a morte de Victor. A polícia só descobriu a conexão meses depois, quando os registros financeiros de Renato foram analisados.</p>
        <p><strong style="color:var(--gold2)">O que vocês deveriam ter percebido:</strong></p>
        <p>• A chave mestra de Beatriz na rampa de serviço</p>
        <p>• O DNA de Renato no local do crime</p>
        <p>• A ligação anônima do quarto de Victor</p>
        <p>• O novo testamento beneficiando Renato</p>
        <p>• A saída pela escada de emergência às 23h51</p>
        <p style="color: var(--gold); font-style: italic;">"O crime perfeito deixa poucas provas — mas uma conexão é suficiente para derrubar tudo."</p>
      `
    }
  }
};
