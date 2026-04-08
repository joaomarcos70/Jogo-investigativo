const casoBlackwood = {
  id: 'blackwood',
  titulo: 'A Última Noite na Mansão Blackwood',
  subtitulo: 'Caso #1 — O Joalheiro Morto',
  icon: '🏛️',
  intro: `Era uma noite de tempestade quando o renomado joalheiro <strong>Eduardo Blackwood</strong> foi encontrado morto em seu escritório, horas após um jantar íntimo com convidados próximos. A porta estava trancada por dentro. O cofre, aberto e vazio. E quatro pessoas estavam na mansão naquela noite — cada uma com um segredo. Vocês são detetives chamados ao local. Têm <strong>90 minutos</strong> para examinar as evidências, resolver os enigmas e apontar o culpado.`,
  
  vitima: {
    nome: 'Eduardo Blackwood',
    role: 'Joalheiro renomado, 62 anos',
    icon: '💎'
  },

  meta: {
    jogadores: '4 jogadores',
    duracao: '~90 minutos',
    dificuldade: 'Média'
  },

  locales: [
    {
      id: 'escritorio',
      name: 'Escritório da Vítima',
      icon: '🗄️',
      desc: 'Onde Eduardo foi encontrado. A porta estava trancada por dentro.',
      narration: 'O escritório exala o cheiro de tabaco e algo mais — um odor levemente adocicado que não é do charuto. A janela está fechada. O corpo já foi removido, mas os investigadores forenses deixaram marcas numeradas onde cada item foi encontrado.',
      evidences: [
        {
          id: 'copo_vinho',
          icon: '🍷',
          name: 'Copo de vinho semivazio',
          desc: 'Um copo de tinto estava sobre a mesa. Há uma leve névoa esbranquiçada no fundo do cálice.',
          tag: '→ Sugere que algo foi dissolvido no vinho',
          puzzle: null
        },
        {
          id: 'carta_rasgada',
          icon: '📄',
          name: 'Carta rasgada no lixeiro',
          desc: 'Pedaços de papel. Quando remontados, revelam uma mensagem parcial: "...sei tudo sobre o acordo. Se você não..."',
          tag: '→ Alguém estava ameaçando a vítima',
          puzzle: {
            label: 'PUZZLE — CARTA RASGADA',
            question: 'Os pedaços da carta formam uma data. Usando o material impresso (Envelope A — Carta Rasgada), monte os fragmentos e descubra: em que mês foi assinado o acordo secreto? (responda em português, ex: "março")',
            answers: ['fevereiro', 'fev'],
            hint: 'Os fragmentos têm números no verso que indicam a ordem.',
            successMsg: 'Correto! O acordo foi fechado em fevereiro — dois meses antes da morte.'
          }
        },
        {
          id: 'cofre_aberto',
          icon: '🔓',
          name: 'Cofre arrombado',
          desc: 'O cofre atrás do quadro está aberto. Dentro, apenas um recibo amassado de um depósito de R$250.000 feito há 3 semanas.',
          tag: '→ As joias (valor estimado: R$1,2M) desapareceram',
          puzzle: null
        }
      ]
    },
    {
      id: 'sala_jantar',
      name: 'Sala de Jantar',
      icon: '🍽️',
      desc: 'O local do último jantar. Quatro taças, quatro pratos — e uma cadeira virada.',
      narration: 'A mesa ainda está posta. A comida foi removida pela perícia, mas a disposição dos objetos foi preservada. Uma cadeira está virada para o lado — alguém saiu às pressas. No centro da mesa, um candelabro de prata com uma vela apagada antes das outras.',
      evidences: [
        {
          id: 'nota_guardanapo',
          icon: '🗒️',
          name: 'Nota dobrada no guardanapo',
          desc: 'Escondida no guardanapo da cadeira de Helena: "Ele sabe. Esta noite é a última chance. — M."',
          tag: '→ Quem é "M"? Alguém planejava agir naquela noite',
          puzzle: null
        },
        {
          id: 'cadeira_virada',
          icon: '🪑',
          name: 'Cadeira virada e arranhão no piso',
          desc: 'A cadeira pertence ao lugar de Theo. O arranhão no piso de madeira tem 47 cm de comprimento, indicando que foi puxada com muita força.',
          tag: '→ Theo saiu abruptamente da mesa',
          puzzle: {
            label: 'PUZZLE — SEQUÊNCIA DE SAÍDAS',
            question: 'Usando as fichas de horário (Envelope B — Fichas de Horário), coloque os suspeitos em ordem de saída da sala de jantar, do primeiro ao último. Qual foi o SEGUNDO a sair? (nome completo)',
            answers: ['marcus vell', 'marcus'],
            hint: 'Os relógios nas fichas mostram horários diferentes. Compare com o depoimento de cada um.',
            successMsg: 'Correto! Marcus Vell foi o segundo a deixar a sala — apenas 4 minutos após a vítima.'
          }
        }
      ]
    },
    {
      id: 'cozinha',
      name: 'Cozinha',
      icon: '🍳',
      desc: 'Theo prepara as refeições aqui há 8 anos. Algo está fora do lugar.',
      narration: 'A cozinha é impecável — exceto por um detalhe. Uma das gavetas está levemente aberta, e o cheiro de ervas medicinais paira no ar. O livro de receitas de Theo está sobre a bancada, aberto em uma página marcada.',
      evidences: [
        {
          id: 'frasco_ervas',
          icon: '🧪',
          name: 'Frasco de ervas com rótulo removido',
          desc: 'Um pequeno frasco de vidro escuro. O rótulo foi raspado, mas há resíduos de cola em forma oval. O conteúdo é um pó cinza-esverdeado.',
          tag: '→ Frasco compatível com o odor encontrado no escritório',
          puzzle: null
        },
        {
          id: 'livro_receitas',
          icon: '📗',
          name: 'Livro de receitas marcado',
          desc: 'A página marcada tem uma receita de "Caldo de Ervas Curativas" — mas alguém circulou a palavra "digitalis" à mão, com uma flecha apontando para as quantidades.',
          tag: '→ Digitalis em altas doses é letal',
          puzzle: {
            label: 'PUZZLE — CÓDIGO DO LIVRO',
            question: 'Na margem do livro há um código escrito a lápis: 3-15-2-18-5. No material impresso (Envelope C — Cifra de Substituição), use a tabela para decodificar a palavra. Qual é ela?',
            answers: ['cobre'],
            hint: 'Cada número corresponde a uma posição no alfabeto (A=1, B=2...).',
            successMsg: 'Correto! A palavra é COBRE — o nome de um conta bancária offshore rastreada pela perícia financeira.'
          }
        }
      ]
    },
    {
      id: 'quarto_helena',
      name: 'Suíte de Helena',
      icon: '🛏️',
      desc: 'Helena disse que estava aqui quando ouviu o barulho. Mas há contradições.',
      narration: 'A suíte é elegante e organizada — talvez organizada demais para uma noite de pânico. A roupa de cama está perfeitamente arrumada. No banheiro, um copo d\'água com resíduos de um comprimido solúvel.',
      evidences: [
        {
          id: 'passagem_secreta',
          icon: '🚪',
          name: 'Painel de madeira levemente deslocado',
          desc: 'Atrás do guarda-roupa, um painel revela uma passagem estreita que, ao ser explorada, conecta-se ao corredor próximo ao escritório. Há marcas recentes de sapato no chão empoeirado.',
          tag: '→ Helena poderia ter chegado ao escritório sem ser vista',
          puzzle: null
        },
        {
          id: 'agenda_helena',
          icon: '📓',
          name: 'Agenda pessoal de Helena',
          desc: 'Na última entrada, escrita com pressa: "E. assinou a mudança do testamento. Tudo para Diana. Preciso agir antes do cartório abrir na 6ª feira."',
          tag: '→ Helena perderia a herança se não agisse',
          puzzle: {
            label: 'PUZZLE — MAPA DA PASSAGEM',
            question: 'No material impresso (Envelope D — Planta da Mansão), use o mapa para responder: quantos metros separam a suíte de Helena do escritório pela passagem secreta? (número aproximado em metros)',
            answers: ['14', 'quatorze'],
            hint: 'Use a escala indicada no mapa: 1 cm = 2 metros.',
            successMsg: 'Correto! Apenas 14 metros pela passagem — menos de 20 segundos a pé.'
          }
        }
      ]
    },
    {
      id: 'jardim',
      name: 'Jardim e Garagem',
      icon: '🌿',
      desc: 'A saída mais discreta da mansão. Alguém usou o portão lateral naquela noite.',
      narration: 'O jardim está molhado pela chuva. Há pegadas que saem pela porta lateral, atravessam o canteiro de rosas e chegam até a garagem. Dentro do carro de Marcus, o banco traseiro apresenta algo interessante.',
      evidences: [
        {
          id: 'pegadas',
          icon: '👣',
          name: 'Pegadas no canteiro de rosas',
          desc: 'Tamanho 41, solado de couro liso. O modelo é compatível com os sapatos sociais de Marcus Vell, confiscados pela perícia.',
          tag: '→ Marcus estava no jardim naquela noite — contradizendo seu alibi',
          puzzle: null
        },
        {
          id: 'bolsa_joias',
          icon: '💍',
          name: 'Bolsa de veludo no porta-luvas do carro de Marcus',
          desc: 'Vazia, mas com o monograma "B" bordado — o mesmo das bolsas usadas por Eduardo Blackwood para guardar as joias do cofre.',
          tag: '→ Marcus tinha acesso às joias e tentou removê-las',
          puzzle: {
            label: 'PUZZLE FINAL — A CHAVE DO COFRE',
            question: 'Combinando TODAS as pistas coletadas: a chave do cofre foi encontrada escondida. Usando o Envelope E (Fragmentos do Enigma Final), monte o enigma e responda: onde estava escondida a segunda chave do cofre?',
            answers: ['livro de receitas', 'receitas', 'dentro do livro', 'no livro'],
            hint: 'Cada pista coletada revela um fragmento da localização. Releiam as tags de cada evidência.',
            successMsg: '🎯 ENIGMA FINAL RESOLVIDO! A segunda chave estava escondida dentro do livro de receitas — provando a cumplicidade entre dois suspeitos.'
          }
        }
      ]
    }
  ],

  suspects: [
    {
      id: 'diana',
      name: 'Diana Rios',
      role: 'Secretária particular (12 anos)',
      avatar: '👩‍💼',
      desc: 'Diana tem acesso a todos os documentos de Eduardo. Discreta e leal — ou ao menos era o que todos pensavam. Recentemente foi vista em choro após uma reunião a portas fechadas com Eduardo.',
      alibi: '"Estava no quarto de hóspedes lendo. Fui para a cama às 22h30."',
      motive: 'Beneficiária do novo testamento — herdaria 60% dos bens',
      contradiction: 'Câmera da garagem a flagrou saindo às 23h15 e retornando às 23h52.',
      keywords: ['diana', 'rios', 'secretaria', 'secretária']
    },
    {
      id: 'marcus',
      name: 'Marcus Vell',
      role: 'Sócio comercial (5 anos)',
      avatar: '👨‍💼',
      desc: 'Homem de negócios ambicioso. Estava à beira da falência por causa de um acordo mal-sucedido com Eduardo. Tem temperamento explosivo — os garçons notaram uma discussão tensa durante o jantar.',
      alibi: '"Fui ao quarto às 23h e dormi imediatamente. Juro que não ouvi nada."',
      motive: 'Eduardo descobriu que Marcus desviou fundos da empresa',
      contradiction: 'Suas pegadas tamanho 41 foram encontradas no jardim molhado, após a chuva das 23h.',
      keywords: ['marcus', 'vell', 'socio', 'sócio', 'negócios', 'negocios']
    },
    {
      id: 'helena',
      name: 'Helena Blackwood',
      role: 'Esposa (18 anos de casamento)',
      avatar: '👩‍🦳',
      desc: 'Esposa elegante e fria. Casada com Eduardo há 18 anos, mas o casamento estava deteriorando. Descobriu recentemente que Eduardo havia mudado o testamento — e ela ficaria com quase nada.',
      alibi: '"Estava na suíte. Tomei meu remédio para dormir e não ouvi nada até a manhã."',
      motive: 'Perda iminente de toda a herança',
      contradiction: 'A passagem secreta do seu quarto leva direto ao corredor do escritório.',
      keywords: ['helena', 'blackwood', 'esposa', 'mulher']
    },
    {
      id: 'theo',
      name: 'Theo Gardes',
      role: 'Chef particular (8 anos)',
      avatar: '👨‍🍳',
      desc: 'Chef talentoso e discreto. Conhecia todos os segredos da casa. Há rumores de que Eduardo ameaçava demiti-lo por suspeitar que Theo vasculhava documentos confidenciais durante as refeições.',
      alibi: '"Terminei de limpar a cozinha às 23h20 e fui para meu apartamento no annexo."',
      motive: 'Temia ser demitido e deportado (está com visto irregular)',
      contradiction: 'Frasco de digitalis encontrado na cozinha. Saída brusca registrada na sala de jantar.',
      keywords: ['theo', 'gardes', 'chef', 'cozinheiro', 'cozinheiro particular']
    }
  ],

  solutions: {
    accusable: 'helena',
    motive: 'heranca',
    method: 'veneno',
    accomplice: 'marcus'
  },

  hints: [
    { id: 1, title: 'Dica 1 — O veneno', text: 'A digitalis (foxglove) é uma planta cujos extratos são usados em doses medicinais para o coração. Em doses altas, provoca parada cardíaca. Ela pode ser dissolvida em líquidos quentes ou frios.' },
    { id: 2, title: 'Dica 2 — A inicial "M"', text: 'A nota no guardanapo foi assinada com "M". Entre os suspeitos, quem tem nome começando em M? Agora pense: quem teria acesso ao guardanapo de Helena antes do jantar?' },
    { id: 3, title: 'Dica 3 — O testamento', text: 'Eduardo mudou o testamento três semanas antes de morrer. Diana é a nova beneficiária. Mas Diana estava saindo da mansão às 23h15 — antes do momento estimado da morte (23h30-23h50). Isso a absolve ou a implica?' },
    { id: 4, title: 'Dica 4 — As pegadas', text: 'Marcus disse que dormiu às 23h. Mas a chuva começou às 23h05. As pegadas são recentes e estão no canteiro que fica molhado apenas durante a chuva. Conclusão: ele estava no jardim depois das 23h05.' },
    { id: 5, title: 'Dica 5 — A cumplicidade', text: 'Este crime não foi cometido por uma pessoa sozinha. Releiam todas as pistas e procurem conexões entre dois suspeitos. A bolsa de joias no carro de Marcus e a passagem secreta de Helena são as chaves.' },
    { id: 6, title: 'Dica 6 — O culpado', text: '🔴 SPOILER: O crime foi planejado por Helena (veneno na bebida via passagem secreta) com cumplicidade de Marcus (removeu as joias para simular um roubo). O motivo real de Helena era o testamento. O de Marcus, encobrir o desvio de fundos.' }
  ],

  revelacao: {
    win: {
      title: '🎉 Caso Encerrado com Sucesso!',
      result: 'Vocês acertaram! Helena Blackwood e Marcus Vell são os culpados.',
      story: `
        <h3>A Verdade Sobre o Caso Blackwood</h3>
        <p><strong style="color:var(--gold2)">O Plano:</strong> Helena Blackwood descobriu que Eduardo havia mudado o testamento três semanas antes — ela ficaria com apenas 5% dos bens. Desesperada, entrou em contato com Marcus Vell, que também tinha um segredo: havia desviado R$480.000 da empresa.</p>
        <p><strong style="color:var(--gold2)">O Crime:</strong> Durante o jantar, Theo (sem saber) preparou o vinho com ervas. Mas foi Helena quem, pela passagem secreta, adicionou o extrato de digitalis no copo de Eduardo enquanto ele estava no escritório — enquanto todos julgavam ela dormindo.</p>
        <p><strong style="color:var(--gold2)">A Cumplicidade:</strong> Marcus usou a confusão para roubar as joias do cofre (ele tinha uma cópia da chave escondida no livro de receitas de Theo, sem o chef saber). A bolsa de veludo no porta-luvas o entregou.</p>
        <p><strong style="color:var(--gold2)">Os inocentes:</strong> Diana Rios saiu da mansão às 23h15 para encontrar seu namorado — um alibi verificado. Theo Gardes deixou abruptamente a mesa por receber uma ligação urgente de seu país natal.</p>
        <p style="color: var(--gold); font-style: italic;">"O crime perfeito raramente existe. Sempre sobra uma pegada no jardim molhado."</p>
      `
    },
    lose: {
      title: '💀 O Culpado Escapou...',
      result: 'Acusação incorreta. O verdadeiro crime ficou sem solução.',
      story: `
        <h3>O Que Vocês Perderam</h3>
        <p>Vocês não identificaram os verdadeiros culpados. Helena Blackwood e Marcus Vell planejaram o crime juntos, mas a investigação incompleta permitiu que a verdade permanecesse oculta.</p>
        <p><strong style="color:var(--gold2)">O que vocês deveriam ter percebido:</strong></p>
        <p>• A passagem secreta no quarto de Helena</p>
        <p>• O frasco de digitalis na cozinha</p>
        <p>• As pegadas no jardim molhado</p>
        <p>• A bolsa de veludo no carro de Marcus</p>
        <p>• A nota anônima com a letra "M"</p>
        <p style="color: var(--gold); font-style: italic;">"A pressa é a inimiga da verdade."</p>
      `
    }
  }
};
