export type StudyBlock = [heading: string, points: string[]];
export type Chapter = {
  id: string; number: number; book: string; title: string; icon: string;
  intro: string; sections: StudyBlock[]; remember: string;
  comparisons?: [string, string][];
};
export type Question = {
  id: number; chapter: number; topic: string; question: string;
  options: string[]; answer: number; hint: string; explanation: string;
};
export const chapters: Chapter[] = [
  {
    "id": "cap7",
    "number": 7,
    "book": "Livro 1",
    "title": "Danças urbanas",
    "icon": "🎧",
    "intro": "As danças urbanas fazem parte da cultura das cidades. Por meio do ritmo, dos passos e das coreografias, as pessoas expressam ideias, identidades, histórias e sentimentos.",
    "sections": [
      [
        "Dança e cultura urbana",
        [
          "Dança é um conjunto de movimentos rítmicos, passos e coreografias que expressam ideias, identidades e culturas.",
          "As danças de rua (street dance) surgiram fora das academias e escolas, em locais como ruas, praças e parques.",
          "Danças urbanas são manifestações ligadas à cultura jovem das cidades. Danças hip-hop são estilos diretamente ligados à cultura hip-hop."
        ]
      ],
      [
        "Cultura hip-hop",
        [
          "Surgiu na década de 1970, no Bronx, em Nova York (Estados Unidos).",
          "Desenvolveu-se em meio à desigualdade social e à violência, como forma de expressão, afirmação de identidade, resistência cultural e questionamento de injustiças.",
          "Rap: ritmo e poesia, com participação dos MCs (mestres de cerimônia).",
          "Breaking: dança com movimentos rápidos, improvisação e movimentos de solo.",
          "Grafite: expressão artística urbana com letras, desenhos e cores.",
          "Chegou ao Brasil na década de 1980, com destaque inicial para São Paulo. Outros estilos citados: house dance, boogaloo, waacking, up rocking, krumping, vogue e turfing."
        ]
      ],
      [
        "Locking",
        [
          "Significa “travamento”. Surgiu em 1969, em Los Angeles, e é associado a Don Campbell.",
          "Caracteriza-se por paradas repentinas, travamentos e gestos amplos. O surgimento é relacionado a um travamento acidental de Campbell ao tentar o passo funky chicken.",
          "Movimentos citados: lock, up/strong man, point e wrist roll."
        ]
      ],
      [
        "Popping",
        [
          "Significa “estourar”. Desenvolveu-se na Califórnia, na década de 1970, e é associado a Boogaloo Sam.",
          "Caracteriza-se pela contração e pelo relaxamento dos músculos, criando movimentos com aparência robótica.",
          "Movimentos citados: waving, slides and glides e boogaloos."
        ]
      ],
      [
        "Funk",
        [
          "Desenvolveu-se nos Estados Unidos nas décadas de 1950 e 1960, com influências de soul, jazz, R&B e gospel.",
          "Chegou ao Rio de Janeiro no final da década de 1970.",
          "O álbum Funk Brasil, de DJ Marlboro, lançado em 1989, marcou o início do funk brasileiro segundo o material.",
          "As letras podem abordar desigualdade, racismo, violência, superação e fé."
        ]
      ]
    ],
    "remember": "Memorize: hip-hop surgiu no Bronx nos anos 1970; locking = travamento (Don Campbell); popping = contração e relaxamento (Boogaloo Sam); Funk Brasil foi lançado em 1989.",
    "comparisons": [
      [
        "Locking",
        "Paradas repentinas, travamentos e gestos amplos; Don Campbell."
      ],
      [
        "Popping",
        "Contração e relaxamento dos músculos; movimentos robóticos; Boogaloo Sam."
      ]
    ]
  },
  {
    "id": "cap8",
    "number": 8,
    "book": "Livro 1",
    "title": "Condicionamento físico",
    "icon": "❤️",
    "intro": "O condicionamento físico está ligado à capacidade do corpo de realizar atividades e esforços. Conhecer as respostas do organismo ajuda a praticar atividades com atenção e segurança.",
    "sections": [
      [
        "Atividade física e exercício físico",
        [
          "Atividade física é qualquer movimento corporal que aumenta o gasto de energia em relação ao repouso. Exemplos: varrer, brincar e subir escadas.",
          "Exercício físico é uma atividade planejada, organizada e repetitiva, com o objetivo de melhorar ou manter o condicionamento físico.",
          "Todo exercício físico é uma atividade física, mas nem toda atividade física é exercício físico."
        ]
      ],
      [
        "Aeróbio e anaeróbio",
        [
          "Aeróbio: utiliza oxigênio e geralmente envolve atividades de maior duração, como caminhar, correr, nadar e pedalar. Contribui para fortalecer coração e pulmões.",
          "Anaeróbio: atividades de curta duração e alta intensidade, que utilizam principalmente fontes de energia armazenadas nos músculos. Exemplos: musculação e tiros de corrida."
        ]
      ],
      [
        "Aptidão física",
        [
          "É a capacidade de realizar esforços e atividades sem cansaço excessivo.",
          "Componentes: força, flexibilidade, velocidade, agilidade, resistência e equilíbrio."
        ]
      ],
      [
        "Respostas do corpo",
        [
          "Durante o exercício, aumentam a frequência respiratória e os batimentos cardíacos. A temperatura corporal também pode aumentar.",
          "O suor ajuda a resfriar o corpo. Suar mais não significa necessariamente emagrecer mais.",
          "Endorfina e serotonina estão relacionadas à sensação de prazer e bem-estar."
        ]
      ],
      [
        "Intensidade do esforço",
        [
          "Leve: a pessoa consegue conversar normalmente; escala de esforço de 1 a 4.",
          "Moderada: conversa com alguma dificuldade; escala de 5 a 6.",
          "Vigorosa: conversar fica muito difícil; escala de 7 ou mais."
        ]
      ],
      [
        "Frequência cardíaca",
        [
          "É o número de batimentos do coração por minuto. Pode variar conforme idade, estilo de vida e genética.",
          "O material apresenta como referência de repouso aproximadamente 60 a 80 batimentos por minuto.",
          "Pode ser medida no punho ou no pescoço, usando os dedos indicador e médio. Conte durante 15 segundos e multiplique por quatro.",
          "Fórmula didática apresentada no material: frequência cardíaca máxima estimada = 220 − idade. Exemplo: para 11 anos, 220 − 11 = 209 bpm. É uma estimativa didática, não um limite clínico individual."
        ]
      ]
    ],
    "remember": "Memorize a diferença entre atividade física e exercício físico; aeróbio e anaeróbio; os seis componentes da aptidão física; e que a frequência cardíaca é medida em batimentos por minuto.",
    "comparisons": [
      [
        "Atividade física",
        "Qualquer movimento que eleva o gasto de energia: brincar, varrer, subir escadas."
      ],
      [
        "Exercício físico",
        "Atividade planejada, organizada e repetitiva para melhorar ou manter o condicionamento."
      ],
      [
        "Aeróbio",
        "Geralmente mais longo e utiliza oxigênio: caminhar, correr, nadar, pedalar."
      ],
      [
        "Anaeróbio",
        "Curto e intenso: musculação e tiros de corrida."
      ]
    ]
  },
  {
    "id": "cap9",
    "number": 9,
    "book": "Livro 1",
    "title": "Flexibilidade e ginásticas",
    "icon": "🤸",
    "intro": "As ginásticas e os exercícios podem desenvolver capacidades importantes para os movimentos do cotidiano. Cada atividade deve respeitar as características e os limites de cada pessoa.",
    "sections": [
      [
        "Exercícios funcionais",
        [
          "São exercícios parecidos com movimentos do cotidiano e dos esportes.",
          "Podem ser adaptados às características de cada pessoa e utilizar o próprio corpo, halteres, elásticos ou bolas.",
          "Desenvolvem força, potência, coordenação e outras capacidades físicas."
        ]
      ],
      [
        "Uniarticulares e multiarticulares",
        [
          "Uniarticular: envolve uma articulação.",
          "Multiarticular: envolve duas ou mais articulações. O agachamento é um exemplo de exercício multiarticular."
        ]
      ],
      [
        "Ginástica natural",
        [
          "Foi criada em 1980 pelo brasileiro Alvaro Romano, praticante de jiu-jítsu.",
          "Utiliza movimentos inspirados nos animais e em ações naturais, como saltar, rastejar e escalar.",
          "Trabalha força, equilíbrio, flexibilidade e respiração. Pode ser praticada por diferentes faixas etárias e não exige equipamentos específicos."
        ]
      ],
      [
        "Organização de uma aula",
        [
          "Preparação: aproximadamente 20 a 40 minutos.",
          "Parte principal: desenvolvimento dos exercícios.",
          "Parte final: volta à calma, aproximadamente 10 a 15 minutos."
        ]
      ],
      [
        "Cinco princípios da ginástica natural",
        [
          "Alimentação adequada.",
          "Exercício físico.",
          "Repouso.",
          "Recreação.",
          "Atitude mental positiva."
        ]
      ],
      [
        "Flexibilidade",
        [
          "É a capacidade de realizar movimentos com facilidade e amplitude, respeitando os limites do corpo.",
          "Ajuda a prevenir lesões e melhora a mobilidade. Contribui para a autonomia e a qualidade de vida, inclusive no envelhecimento.",
          "Pode ser desenvolvida por alongamento, yoga, pilates, exercícios funcionais e ginástica natural.",
          "Teste citado: sentar e alcançar."
        ]
      ]
    ],
    "remember": "Memorize: uniarticular = uma articulação; multiarticular = duas ou mais; ginástica natural foi criada por Alvaro Romano; os cinco princípios; e flexibilidade é amplitude de movimento respeitando os limites.",
    "comparisons": [
      [
        "Uniarticular",
        "Envolve uma articulação."
      ],
      [
        "Multiarticular",
        "Envolve duas ou mais articulações; exemplo: agachamento."
      ]
    ]
  },
  {
    "id": "cap10",
    "number": 10,
    "book": "Livro 2",
    "title": "Lutas brasileiras",
    "icon": "🥋",
    "intro": "As lutas são práticas corporais que envolvem técnicas, estratégias, regras e respeito. No Brasil, elas também expressam histórias de resistência e diversidade cultural.",
    "sections": [
      [
        "Luta e briga",
        [
          "Luta é uma prática organizada, com regras, técnicas, estratégias, respeito e controle.",
          "Briga é um confronto sem a mesma organização, regras e controle.",
          "As lutas podem ser esportes, formas de defesa pessoal e manifestações culturais."
        ]
      ],
      [
        "Capoeira: história e cultura",
        [
          "Foi desenvolvida por populações negras escravizadas no Brasil Colonial e representou uma forma de resistência cultural.",
          "Mistura luta, dança, música, ritmo e expressão corporal.",
          "Foi criminalizada e perseguida por preconceito racial, inclusive no Código Penal de 1890.",
          "Sobreviveu e se desenvolveu em regiões como Rio de Janeiro, Bahia e Pernambuco. Foi valorizada no século XX por mestres como Bimba e Pastinha.",
          "É reconhecida como Patrimônio Cultural Imaterial da Humanidade pela UNESCO."
        ]
      ],
      [
        "Capoeira Angola e Regional",
        [
          "Capoeira Angola: tradicional, com movimentos mais lentos e estratégicos; associada ao Mestre Pastinha.",
          "Capoeira Regional: sistematizada pelo Mestre Bimba, com características próprias e movimentos mais rápidos."
        ]
      ],
      [
        "Roda e instrumentos",
        [
          "Dois capoeiristas jogam no centro; os participantes ao redor cantam, tocam instrumentos e batem palmas. A música ajuda a conduzir o ritmo do jogo.",
          "Instrumentos: berimbau (principal), atabaque, pandeiro, agogô, reco-reco e caxixi."
        ]
      ],
      [
        "Vestimentas",
        [
          "Abadá branco em muitas práticas; a corda pode indicar a graduação.",
          "Na Capoeira Angola, podem ser utilizadas calças pretas ou marrons e camiseta amarela, conforme a tradição apresentada no material."
        ]
      ],
      [
        "Movimentos da capoeira",
        [
          "Ginga: movimento fundamental e base de ataque e defesa.",
          "Bênção: chute frontal com a sola do pé. Meia-lua: golpe circular.",
          "Meia-lua de compasso: giro com as mãos no chão e chute.",
          "Negativa: esquiva com uma perna estendida. Aú: movimento lateral com as mãos no chão. Cocorinha: defesa em posição agachada."
        ]
      ],
      [
        "Huka-huka",
        [
          "Luta tradicional indígena do Alto Xingu, em Mato Grosso, associada à cerimônia do Kuarup.",
          "O Kuarup homenageia os mortos e também se relaciona à passagem dos jovens à vida adulta.",
          "Os lutadores giram e imitam o rugido da onça. É uma luta de agarramento e desequilíbrio; não são permitidos socos e chutes.",
          "O material descreve combate de aproximadamente dois minutos e presença de um observador. Critérios citados: derrubar o adversário, levantá-lo, segurar seu joelho, controlá-lo de bruços ou provocar sua desistência."
        ]
      ]
    ],
    "remember": "Memorize: luta tem regras e controle; capoeira é luta, dança, música e resistência cultural; Angola = Pastinha; Regional = Bimba; berimbau é o instrumento principal; huka-huka = Alto Xingu e Kuarup.",
    "comparisons": [
      [
        "Capoeira Angola",
        "Tradicional, movimentos mais lentos e estratégicos; Mestre Pastinha."
      ],
      [
        "Capoeira Regional",
        "Sistematizada por Mestre Bimba, com movimentos mais rápidos."
      ],
      [
        "Capoeira",
        "Combina luta, dança, música, ritmo e expressão cultural."
      ],
      [
        "Huka-huka",
        "Luta indígena de agarramento e desequilíbrio, associada ao Kuarup; sem socos ou chutes."
      ]
    ]
  },
  {
    "id": "cap11",
    "number": 11,
    "book": "Livro 2",
    "title": "Parkour",
    "icon": "🏃",
    "intro": "O parkour é uma prática corporal de aventura urbana. O praticante se desloca pelo ambiente superando obstáculos, sempre considerando o preparo e a segurança.",
    "sections": [
      [
        "Práticas corporais de aventura urbanas",
        [
          "São atividades realizadas em ambientes urbanos, com obstáculos e desafios.",
          "Envolvem riscos que devem ser controlados.",
          "Exemplos: parkour, skate, patins, bicicleta e escalada indoor."
        ]
      ],
      [
        "História e objetivo",
        [
          "O objetivo é ultrapassar obstáculos de maneira rápida, eficiente e segura, utilizando o próprio corpo.",
          "Surgiu na França, por volta de 1980. Foi desenvolvido por David Belle, inspirado no treinamento militar de seu pai, Raymond Belle.",
          "Chegou ao Brasil por volta de 2004, com destaque inicial para São Paulo.",
          "Praticante masculino: traceur. Praticante feminino: traceuse."
        ]
      ],
      [
        "Capacidades e modalidades",
        [
          "Requer força, equilíbrio, flexibilidade, agilidade, velocidade e coordenação.",
          "Speed: completar o percurso no menor tempo.",
          "Freestyle: valoriza criatividade, dificuldade e execução dos movimentos."
        ]
      ],
      [
        "Ultrapassagem de obstáculos",
        [
          "Safety vault, speed vault e lazy vault.",
          "Monkey vault.",
          "Saut de détente: salto de precisão."
        ]
      ],
      [
        "Aterrissagem, barras e paredes",
        [
          "Roll: rolamento. Landing: aterrissagem com amortecimento e flexão dos joelhos.",
          "Lache: balanço na barra. Muscle up: movimento para subir na barra. Underbar: passagem por baixo.",
          "Wall run e climb up: movimentos em paredes. Cat leap: salto do gato. Tic-tac: mudança de direção usando apoio na parede."
        ]
      ],
      [
        "Lemas e segurança",
        [
          "Lemas apresentados: “Ser forte para ser útil” e “Ser e durar”.",
          "Utilizar roupas leves e confortáveis; observar o ambiente; respeitar os próprios limites.",
          "Não realizar movimentos perigosos sem preparo e preservar os espaços utilizados."
        ]
      ]
    ],
    "remember": "Memorize: parkour surgiu na França por volta de 1980; David Belle; traceur/traceuse; speed = menor tempo; freestyle = criatividade e execução; e segurança sempre vem primeiro.",
    "comparisons": [
      [
        "Speed",
        "Completar o percurso no menor tempo."
      ],
      [
        "Freestyle",
        "Criatividade, dificuldade e execução dos movimentos."
      ]
    ]
  },
  {
    "id": "cap12",
    "number": 12,
    "book": "Livro 2",
    "title": "Slackline",
    "icon": "⚖️",
    "intro": "O slackline é uma prática corporal em que a pessoa busca equilíbrio e controle do corpo sobre uma fita flexível. A atividade exige concentração, atenção e progressão segura.",
    "sections": [
      [
        "Conceito e capacidades",
        [
          "É uma prática de equilíbrio e movimentos sobre uma fita flexível, geralmente de nylon ou poliéster, presa entre dois pontos fixos.",
          "Trabalha equilíbrio, concentração, força, resistência, consciência corporal e controle motor."
        ]
      ],
      [
        "Origem",
        [
          "Surgiu nos Estados Unidos, na década de 1980, desenvolvido por escaladores do Vale de Yosemite.",
          "Popularizou-se no Brasil a partir de 2010. Ipanema tornou-se uma referência para a prática no Brasil."
        ]
      ],
      [
        "Modalidades",
        [
          "Highline: praticada em grandes alturas, a partir de aproximadamente 5 metros, com equipamentos de segurança.",
          "Trickline: voltada para manobras e acrobacias.",
          "Longline: fita longa, geralmente com mais de 25 metros.",
          "Speedline: atravessar a fita no menor tempo.",
          "Waterline: praticada sobre a água.",
          "Yog aline: posturas e exercícios de yoga sobre a fita.",
          "Rodeoline: fita mais solta, com maior balanço."
        ]
      ],
      [
        "Benefícios e propriocepção",
        [
          "Melhora força e equilíbrio; desenvolve concentração e foco; favorece socialização; pode ajudar na redução do estresse; desenvolve propriocepção.",
          "Propriocepção é a capacidade de perceber a posição e os movimentos do próprio corpo, reconhecendo sua localização e estabilidade no espaço."
        ]
      ],
      [
        "Dicas para iniciantes",
        [
          "Olhar para um ponto fixo.",
          "Manter os braços abertos.",
          "Deixar os joelhos ligeiramente dobrados.",
          "Começar tentando permanecer parado sobre a fita."
        ]
      ]
    ],
    "remember": "Memorize as modalidades: highline (altura), trickline (manobras), longline (fita longa), speedline (tempo), waterline (água), yogaline (yoga) e rodeoline (mais balanço)."
  }
];
export const questions: Question[] = [
  {
    "id": 1,
    "chapter": 7,
    "topic": "Danças urbanas",
    "question": "O que são danças urbanas?",
    "options": [
      "Manifestações corporais ligadas à cultura jovem das cidades",
      "Somente danças criadas em academias",
      "Dança que só pode ser feita em competições",
      "Movimentos sem ritmo ou expressão"
    ],
    "answer": 0,
    "hint": "Elas estão ligadas à cultura e à vida nas cidades.",
    "explanation": "Danças urbanas são manifestações culturais e corporais relacionadas à cultura jovem das cidades."
  },
  {
    "id": 2,
    "chapter": 7,
    "topic": "Danças urbanas",
    "question": "Em que local e década surgiu a cultura hip-hop?",
    "options": [
      "Bronx, Nova York, na década de 1970",
      "Paris, na década de 1980",
      "Rio de Janeiro, na década de 1950",
      "Los Angeles, na década de 1990"
    ],
    "answer": 0,
    "hint": "Pense no bairro nova-iorquino citado no resumo.",
    "explanation": "O hip-hop surgiu no Bronx, em Nova York, na década de 1970."
  },
  {
    "id": 3,
    "chapter": 7,
    "topic": "Danças urbanas",
    "question": "Qual alternativa apresenta elementos associados à cultura hip-hop?",
    "options": [
      "Rap, breaking e grafite",
      "Balé clássico, ópera e natação",
      "Slackline, parkour e yoga",
      "Tênis, vôlei e atletismo"
    ],
    "answer": 0,
    "hint": "Um deles é uma expressão musical, outro é dança e outro é arte visual.",
    "explanation": "Rap, breaking e grafite são expressões ligadas à cultura hip-hop."
  },
  {
    "id": 4,
    "chapter": 7,
    "topic": "Danças urbanas",
    "question": "Qual é a principal característica do locking?",
    "options": [
      "Paradas repentinas e travamentos com gestos amplos",
      "Contrações musculares rápidas para criar estalos",
      "Saltos sobre obstáculos urbanos",
      "Movimentos lentos de alongamento"
    ],
    "answer": 0,
    "hint": "O nome do estilo significa travamento.",
    "explanation": "Locking significa travamento e usa paradas repentinas e gestos amplos."
  },
  {
    "id": 5,
    "chapter": 7,
    "topic": "Danças urbanas",
    "question": "O popping é caracterizado principalmente por:",
    "options": [
      "Contração e relaxamento dos músculos",
      "Paradas longas sem movimento",
      "Chutes circulares e esquivas",
      "Passos feitos somente no chão"
    ],
    "answer": 0,
    "hint": "O nome significa “estourar”.",
    "explanation": "O popping utiliza contrações e relaxamentos musculares para criar efeitos visuais."
  },
  {
    "id": 6,
    "chapter": 7,
    "topic": "Danças urbanas",
    "question": "Quem é associado à criação do locking?",
    "options": [
      "Don Campbell",
      "Boogaloo Sam",
      "Mestre Bimba",
      "David Belle"
    ],
    "answer": 0,
    "hint": "Seu nome aparece no tópico sobre travamento.",
    "explanation": "Don Campbell é associado ao surgimento do locking em 1969."
  },
  {
    "id": 7,
    "chapter": 7,
    "topic": "Danças urbanas",
    "question": "Quem é associado ao desenvolvimento do popping?",
    "options": [
      "Boogaloo Sam",
      "Don Campbell",
      "Mestre Pastinha",
      "Raymond Belle"
    ],
    "answer": 0,
    "hint": "Seu nome aparece no tópico sobre contração muscular.",
    "explanation": "Boogaloo Sam desenvolveu o popping na Califórnia, na década de 1970."
  },
  {
    "id": 8,
    "chapter": 7,
    "topic": "Danças urbanas",
    "question": "Qual é a função dos MCs no rap, conforme o resumo?",
    "options": [
      "Atuar como mestres de cerimônia, com ritmo e poesia",
      "Criar os desenhos de grafite",
      "Executar movimentos de solo do breaking",
      "Organizar competições de parkour"
    ],
    "answer": 0,
    "hint": "MC significa mestre de cerimônias.",
    "explanation": "No rap, os MCs são mestres de cerimônia e trabalham com ritmo e poesia."
  },
  {
    "id": 9,
    "chapter": 7,
    "topic": "Danças urbanas",
    "question": "O funk chegou ao Rio de Janeiro em qual período?",
    "options": [
      "Final da década de 1970",
      "Início da década de 1950",
      "Final da década de 1990",
      "Década de 2010"
    ],
    "answer": 0,
    "hint": "O resumo cita o final dos anos 1970.",
    "explanation": "O funk chegou ao Rio de Janeiro no final da década de 1970."
  },
  {
    "id": 10,
    "chapter": 7,
    "topic": "Danças urbanas",
    "question": "Qual álbum, lançado em 1989, marcou o início do funk brasileiro segundo o material?",
    "options": [
      "Funk Brasil, de DJ Marlboro",
      "Hip-Hop Brasil, de Don Campbell",
      "Breaking Brasil, de Boogaloo Sam",
      "Ritmos da Rua, de Mestre Bimba"
    ],
    "answer": 0,
    "hint": "O título traz o nome do gênero.",
    "explanation": "Funk Brasil, de DJ Marlboro, lançado em 1989, é apontado como marco do funk brasileiro."
  },
  {
    "id": 11,
    "chapter": 8,
    "topic": "Condicionamento físico",
    "question": "Qual situação é um exemplo de atividade física, mas não necessariamente de exercício físico?",
    "options": [
      "Varrer a casa",
      "Fazer uma série planejada de agachamentos",
      "Treinar corrida com duração definida",
      "Seguir um treino organizado de musculação"
    ],
    "answer": 0,
    "hint": "Atividade física pode fazer parte das tarefas diárias.",
    "explanation": "Varrer a casa envolve movimento corporal e gasto de energia, mas não é necessariamente planejado como treino."
  },
  {
    "id": 12,
    "chapter": 8,
    "topic": "Condicionamento físico",
    "question": "O que caracteriza o exercício físico?",
    "options": [
      "É planejado, organizado e repetitivo",
      "Acontece apenas durante o trabalho doméstico",
      "Não tem objetivo definido",
      "É qualquer movimento feito uma única vez"
    ],
    "answer": 0,
    "hint": "Ele tem um objetivo de melhorar ou manter o condicionamento.",
    "explanation": "Exercício físico é uma atividade planejada, organizada e repetitiva."
  },
  {
    "id": 13,
    "chapter": 8,
    "topic": "Condicionamento físico",
    "question": "Qual alternativa apresenta uma atividade predominantemente aeróbia?",
    "options": [
      "Caminhada contínua",
      "Tiro curto de corrida em alta intensidade",
      "Levantamento de peso máximo por poucas repetições",
      "Salto explosivo único"
    ],
    "answer": 0,
    "hint": "Atividades aeróbias costumam durar mais tempo e utilizar oxigênio.",
    "explanation": "Caminhar por um período contínuo é exemplo de atividade aeróbia."
  },
  {
    "id": 14,
    "chapter": 8,
    "topic": "Condicionamento físico",
    "question": "Uma corrida muito curta e intensa é um exemplo de atividade:",
    "options": [
      "Anaeróbia",
      "Aeróbia de longa duração",
      "De repouso",
      "De flexibilidade apenas"
    ],
    "answer": 0,
    "hint": "O esforço é intenso e dura pouco tempo.",
    "explanation": "Atividades anaeróbias são geralmente curtas e intensas, utilizando fontes de energia armazenadas nos músculos."
  },
  {
    "id": 15,
    "chapter": 8,
    "topic": "Condicionamento físico",
    "question": "Qual componente da aptidão física permite realizar movimentos com grande amplitude?",
    "options": [
      "Flexibilidade",
      "Velocidade",
      "Força",
      "Resistência"
    ],
    "answer": 0,
    "hint": "É trabalhada com alongamentos e mobilidade.",
    "explanation": "Flexibilidade é a capacidade de realizar movimentos com facilidade e amplitude, respeitando os limites do corpo."
  },
  {
    "id": 16,
    "chapter": 8,
    "topic": "Condicionamento físico",
    "question": "O que normalmente acontece com o corpo durante o exercício?",
    "options": [
      "Aumentam os batimentos cardíacos e a frequência respiratória",
      "A frequência cardíaca sempre diminui",
      "A temperatura corporal sempre cai",
      "O corpo deixa de produzir suor"
    ],
    "answer": 0,
    "hint": "O organismo precisa levar mais oxigênio e energia aos músculos.",
    "explanation": "Durante o exercício, os batimentos cardíacos e a respiração aumentam; a temperatura também pode subir."
  },
  {
    "id": 17,
    "chapter": 8,
    "topic": "Condicionamento físico",
    "question": "Qual é a função do suor durante a atividade física?",
    "options": [
      "Ajudar a resfriar o corpo",
      "Indicar exatamente quantas calorias foram gastas",
      "Garantir que a pessoa emagreceu",
      "Substituir a água que o corpo precisa"
    ],
    "answer": 0,
    "hint": "O suor participa do controle da temperatura.",
    "explanation": "O suor ajuda a resfriar o corpo; suar mais não significa necessariamente emagrecer mais."
  },
  {
    "id": 18,
    "chapter": 8,
    "topic": "Condicionamento físico",
    "question": "Em qual intensidade a pessoa geralmente consegue conversar normalmente?",
    "options": [
      "Leve",
      "Moderada",
      "Vigorosa",
      "Máxima"
    ],
    "answer": 0,
    "hint": "No material, essa intensidade está na faixa de esforço de 1 a 4.",
    "explanation": "Na intensidade leve, é possível conversar normalmente."
  },
  {
    "id": 19,
    "chapter": 8,
    "topic": "Condicionamento físico",
    "question": "Como calcular didaticamente a frequência cardíaca em batimentos por minuto contando durante 15 segundos?",
    "options": [
      "Multiplicar a contagem por quatro",
      "Dividir a contagem por quatro",
      "Somar 15 à contagem",
      "Subtrair a idade da contagem"
    ],
    "answer": 0,
    "hint": "Um minuto tem quatro períodos de 15 segundos.",
    "explanation": "Multiplica-se por quatro para estimar a quantidade de batimentos em 60 segundos."
  },
  {
    "id": 20,
    "chapter": 8,
    "topic": "Condicionamento físico",
    "question": "Segundo a fórmula didática apresentada, qual seria a frequência cardíaca máxima estimada para alguém de 11 anos?",
    "options": [
      "209 bpm",
      "220 bpm",
      "199 bpm",
      "231 bpm"
    ],
    "answer": 0,
    "hint": "Use 220 menos a idade.",
    "explanation": "220 − 11 = 209 bpm. É uma estimativa didática, não um limite clínico individual."
  },
  {
    "id": 21,
    "chapter": 9,
    "topic": "Flexibilidade e ginásticas",
    "question": "O que caracteriza um exercício funcional?",
    "options": [
      "Imita ou se aproxima de movimentos do cotidiano e dos esportes",
      "Trabalha somente os dedos das mãos",
      "Só pode ser feito com máquinas",
      "Não pode ser adaptado à pessoa"
    ],
    "answer": 0,
    "hint": "Ele se relaciona com ações comuns do dia a dia.",
    "explanation": "Exercícios funcionais se parecem com movimentos cotidianos e esportivos e podem ser adaptados."
  },
  {
    "id": 22,
    "chapter": 9,
    "topic": "Flexibilidade e ginásticas",
    "question": "Um exercício uniarticular envolve:",
    "options": [
      "Uma articulação",
      "Duas ou mais articulações",
      "Nenhuma articulação",
      "Somente os músculos do rosto"
    ],
    "answer": 0,
    "hint": "O prefixo “uni” significa um.",
    "explanation": "Uniarticular é o exercício que envolve uma articulação."
  },
  {
    "id": 23,
    "chapter": 9,
    "topic": "Flexibilidade e ginásticas",
    "question": "Por que o agachamento é citado como exercício multiarticular?",
    "options": [
      "Porque envolve duas ou mais articulações",
      "Porque não movimenta as articulações",
      "Porque trabalha apenas uma articulação",
      "Porque só pode ser feito com aparelho"
    ],
    "answer": 0,
    "hint": "“Multi” significa muitos ou várias.",
    "explanation": "O agachamento envolve várias articulações, sendo um exemplo de exercício multiarticular."
  },
  {
    "id": 24,
    "chapter": 9,
    "topic": "Flexibilidade e ginásticas",
    "question": "Quem criou a ginástica natural em 1980, segundo o material?",
    "options": [
      "Alvaro Romano",
      "Don Campbell",
      "DJ Marlboro",
      "David Belle"
    ],
    "answer": 0,
    "hint": "É um brasileiro que praticava jiu-jítsu.",
    "explanation": "O brasileiro Alvaro Romano criou a ginástica natural em 1980."
  },
  {
    "id": 25,
    "chapter": 9,
    "topic": "Flexibilidade e ginásticas",
    "question": "A ginástica natural utiliza movimentos inspirados:",
    "options": [
      "Nos animais e em ações naturais, como saltar e rastejar",
      "Somente em máquinas de academia",
      "Em movimentos de dança clássica",
      "Apenas em esportes com bola"
    ],
    "answer": 0,
    "hint": "O corpo imita ações que aparecem na natureza.",
    "explanation": "A ginástica natural inclui movimentos inspirados nos animais e em ações como saltar, rastejar e escalar."
  },
  {
    "id": 26,
    "chapter": 9,
    "topic": "Flexibilidade e ginásticas",
    "question": "Qual alternativa NÃO faz parte dos cinco princípios da ginástica natural apresentados?",
    "options": [
      "Competição obrigatória",
      "Alimentação adequada",
      "Repouso",
      "Atitude mental positiva"
    ],
    "answer": 0,
    "hint": "Os princípios envolvem hábitos e atitudes saudáveis.",
    "explanation": "Os cinco princípios são alimentação adequada, exercício físico, repouso, recreação e atitude mental positiva."
  },
  {
    "id": 27,
    "chapter": 9,
    "topic": "Flexibilidade e ginásticas",
    "question": "Qual é a finalidade da parte final de uma aula, conforme o resumo?",
    "options": [
      "Volta à calma",
      "Aumentar ao máximo a intensidade",
      "Começar a atividade principal",
      "Realizar apenas competição"
    ],
    "answer": 0,
    "hint": "É o momento de reduzir o ritmo.",
    "explanation": "A parte final promove a volta à calma e dura aproximadamente 10 a 15 minutos."
  },
  {
    "id": 28,
    "chapter": 9,
    "topic": "Flexibilidade e ginásticas",
    "question": "O teste de sentar e alcançar é utilizado para avaliar principalmente:",
    "options": [
      "Flexibilidade",
      "Velocidade",
      "Força máxima dos braços",
      "Frequência cardíaca"
    ],
    "answer": 0,
    "hint": "É um teste citado no tópico de flexibilidade.",
    "explanation": "O teste de sentar e alcançar avalia a flexibilidade."
  },
  {
    "id": 29,
    "chapter": 9,
    "topic": "Flexibilidade e ginásticas",
    "question": "Qual prática pode ajudar a desenvolver a flexibilidade?",
    "options": [
      "Yoga",
      "Somente corrida de velocidade",
      "Apenas levantamento de peso máximo",
      "Somente jogos de tabuleiro"
    ],
    "answer": 0,
    "hint": "É uma prática corporal que inclui posturas e alongamentos.",
    "explanation": "Yoga, pilates, alongamentos, exercícios funcionais e ginástica natural podem desenvolver a flexibilidade."
  },
  {
    "id": 30,
    "chapter": 10,
    "topic": "Lutas brasileiras",
    "question": "Qual é a principal diferença entre luta e briga?",
    "options": [
      "A luta tem regras, técnicas e controle; a briga não possui a mesma organização",
      "A luta não tem regras e a briga sempre tem árbitro",
      "São exatamente a mesma coisa",
      "A briga é sempre uma modalidade esportiva"
    ],
    "answer": 0,
    "hint": "Pense na organização e no respeito às regras.",
    "explanation": "A luta é uma prática organizada, com regras e controle; a briga é um confronto sem essa mesma organização."
  },
  {
    "id": 31,
    "chapter": 10,
    "topic": "Lutas brasileiras",
    "question": "A capoeira foi desenvolvida principalmente por:",
    "options": [
      "Populações negras escravizadas no Brasil Colonial",
      "Colonizadores franceses no século XX",
      "Atletas olímpicos dos Estados Unidos",
      "Escaladores do Vale de Yosemite"
    ],
    "answer": 0,
    "hint": "A história está ligada à resistência cultural no Brasil Colonial.",
    "explanation": "A capoeira foi desenvolvida por populações negras escravizadas no Brasil Colonial."
  },
  {
    "id": 32,
    "chapter": 10,
    "topic": "Lutas brasileiras",
    "question": "Além de luta, a capoeira combina:",
    "options": [
      "Dança, música, ritmo e expressão corporal",
      "Somente corrida e saltos",
      "Apenas levantamento de peso",
      "Somente movimentos silenciosos"
    ],
    "answer": 0,
    "hint": "Ela é uma manifestação corporal e cultural.",
    "explanation": "A capoeira mistura luta, dança, música, ritmo e expressão corporal."
  },
  {
    "id": 33,
    "chapter": 10,
    "topic": "Lutas brasileiras",
    "question": "Qual mestre está associado à Capoeira Angola?",
    "options": [
      "Mestre Pastinha",
      "Mestre Bimba",
      "Don Campbell",
      "Alvaro Romano"
    ],
    "answer": 0,
    "hint": "O estilo é tradicional, com movimentos mais lentos e estratégicos.",
    "explanation": "A Capoeira Angola é associada ao Mestre Pastinha."
  },
  {
    "id": 34,
    "chapter": 10,
    "topic": "Lutas brasileiras",
    "question": "Quem sistematizou a Capoeira Regional?",
    "options": [
      "Mestre Bimba",
      "Mestre Pastinha",
      "Boogaloo Sam",
      "Raymond Belle"
    ],
    "answer": 0,
    "hint": "Seu nome aparece ligado à modalidade regional.",
    "explanation": "Mestre Bimba sistematizou a Capoeira Regional."
  },
  {
    "id": 35,
    "chapter": 10,
    "topic": "Lutas brasileiras",
    "question": "O que acontece em uma roda de capoeira?",
    "options": [
      "Dois capoeiristas jogam no centro enquanto os demais cantam, tocam e batem palmas",
      "Todos lutam ao mesmo tempo sem música",
      "Apenas um atleta corre ao redor da roda",
      "Os participantes ficam em silêncio observando"
    ],
    "answer": 0,
    "hint": "A música ajuda a conduzir o ritmo do jogo.",
    "explanation": "Na roda, dois capoeiristas jogam no centro e os participantes ao redor acompanham com música e palmas."
  },
  {
    "id": 36,
    "chapter": 10,
    "topic": "Lutas brasileiras",
    "question": "Qual instrumento é considerado o principal na capoeira?",
    "options": [
      "Berimbau",
      "Violino",
      "Flauta transversal",
      "Tamborim de escola de samba"
    ],
    "answer": 0,
    "hint": "É um instrumento de corda tocado com uma baqueta.",
    "explanation": "O berimbau é o instrumento principal da capoeira."
  },
  {
    "id": 37,
    "chapter": 10,
    "topic": "Lutas brasileiras",
    "question": "Qual movimento é a base da capoeira e serve para ataque e defesa?",
    "options": [
      "Ginga",
      "Bênção",
      "Aú",
      "Cocorinha"
    ],
    "answer": 0,
    "hint": "É o movimento contínuo característico da capoeira.",
    "explanation": "A ginga é o movimento fundamental e a base de ataque e defesa."
  },
  {
    "id": 38,
    "chapter": 10,
    "topic": "Lutas brasileiras",
    "question": "O huka-huka é uma luta tradicional indígena associada a qual cerimônia?",
    "options": [
      "Kuarup",
      "Carnaval",
      "Olimpíadas",
      "Festa junina"
    ],
    "answer": 0,
    "hint": "A cerimônia homenageia os mortos e se relaciona com a passagem à vida adulta.",
    "explanation": "O huka-huka é associado ao Kuarup, no Alto Xingu."
  },
  {
    "id": 39,
    "chapter": 10,
    "topic": "Lutas brasileiras",
    "question": "No huka-huka descrito no material, quais ações não são permitidas?",
    "options": [
      "Socos e chutes",
      "Agarramentos e desequilíbrios",
      "Girar e imitar o rugido da onça",
      "Tentar derrubar o adversário"
    ],
    "answer": 0,
    "hint": "É uma luta de agarramento e desequilíbrio.",
    "explanation": "O huka-huka é descrito como luta de agarramento e desequilíbrio, sem socos e chutes."
  },
  {
    "id": 40,
    "chapter": 10,
    "topic": "Lutas brasileiras",
    "question": "Qual movimento da capoeira é uma esquiva com uma perna estendida?",
    "options": [
      "Negativa",
      "Ginga",
      "Bênção",
      "Meia-lua"
    ],
    "answer": 0,
    "hint": "O nome aparece entre os movimentos de defesa.",
    "explanation": "A negativa é um movimento de esquiva com uma perna estendida."
  },
  {
    "id": 41,
    "chapter": 11,
    "topic": "Parkour",
    "question": "Qual é o objetivo principal do parkour?",
    "options": [
      "Ultrapassar obstáculos de maneira rápida, eficiente e segura usando o próprio corpo",
      "Realizar manobras sobre uma fita flexível",
      "Dançar seguindo uma coreografia",
      "Lutar em uma roda com instrumentos"
    ],
    "answer": 0,
    "hint": "A prática envolve deslocamento e obstáculos no ambiente.",
    "explanation": "O parkour busca superar obstáculos com rapidez, eficiência e segurança."
  },
  {
    "id": 42,
    "chapter": 11,
    "topic": "Parkour",
    "question": "Em qual país surgiu o parkour, por volta de 1980?",
    "options": [
      "França",
      "Brasil",
      "Estados Unidos",
      "Japão"
    ],
    "answer": 0,
    "hint": "O criador citado no material é francês.",
    "explanation": "O parkour surgiu na França por volta de 1980."
  },
  {
    "id": 43,
    "chapter": 11,
    "topic": "Parkour",
    "question": "Quem desenvolveu o parkour, inspirado no treinamento militar de seu pai?",
    "options": [
      "David Belle",
      "Raymond Belle",
      "Mestre Bimba",
      "Don Campbell"
    ],
    "answer": 0,
    "hint": "Seu pai se chamava Raymond Belle.",
    "explanation": "David Belle desenvolveu o parkour inspirado no treinamento militar de seu pai."
  },
  {
    "id": 44,
    "chapter": 11,
    "topic": "Parkour",
    "question": "Como é chamado o praticante masculino de parkour?",
    "options": [
      "Traceur",
      "Traceuse",
      "MC",
      "Lock"
    ],
    "answer": 0,
    "hint": "O termo feminino é traceuse.",
    "explanation": "Traceur é o termo utilizado para o praticante masculino."
  },
  {
    "id": 45,
    "chapter": 11,
    "topic": "Parkour",
    "question": "Qual é a diferença entre speed e freestyle no parkour competitivo?",
    "options": [
      "Speed busca menor tempo; freestyle valoriza criatividade, dificuldade e execução",
      "Speed valoriza música; freestyle mede frequência cardíaca",
      "Speed é praticado na água; freestyle em altura",
      "Não existe diferença entre as duas modalidades"
    ],
    "answer": 0,
    "hint": "Uma modalidade é focada no tempo e a outra na execução criativa.",
    "explanation": "Speed é completar o percurso no menor tempo; freestyle considera criatividade, dificuldade e execução."
  },
  {
    "id": 46,
    "chapter": 11,
    "topic": "Parkour",
    "question": "Qual movimento é uma aterrissagem com amortecimento e flexão dos joelhos?",
    "options": [
      "Landing",
      "Lache",
      "Underbar",
      "Wall run"
    ],
    "answer": 0,
    "hint": "O termo em inglês significa aterrissagem.",
    "explanation": "Landing é a aterrissagem com amortecimento e flexão dos joelhos."
  },
  {
    "id": 47,
    "chapter": 11,
    "topic": "Parkour",
    "question": "O que significa roll no parkour?",
    "options": [
      "Rolamento",
      "Balanço na barra",
      "Subida na parede",
      "Salto de precisão"
    ],
    "answer": 0,
    "hint": "É uma forma de aterrissagem que distribui o impacto.",
    "explanation": "Roll significa rolamento."
  },
  {
    "id": 48,
    "chapter": 11,
    "topic": "Parkour",
    "question": "Qual movimento consiste em passar por baixo de uma barra ou obstáculo?",
    "options": [
      "Underbar",
      "Muscle up",
      "Cat leap",
      "Tic-tac"
    ],
    "answer": 0,
    "hint": "O nome indica uma passagem por baixo.",
    "explanation": "Underbar é a passagem por baixo de uma barra ou obstáculo."
  },
  {
    "id": 49,
    "chapter": 11,
    "topic": "Parkour",
    "question": "Qual atitude está de acordo com as orientações de segurança do parkour?",
    "options": [
      "Observar o ambiente e respeitar os próprios limites",
      "Tentar movimentos perigosos sem preparo",
      "Ignorar o estado dos obstáculos",
      "Praticar em locais proibidos"
    ],
    "answer": 0,
    "hint": "Segurança envolve avaliar o espaço e o próprio preparo.",
    "explanation": "É importante observar o ambiente, respeitar limites e não realizar movimentos perigosos sem preparo."
  },
  {
    "id": 50,
    "chapter": 11,
    "topic": "Parkour",
    "question": "Qual lema aparece no material de parkour?",
    "options": [
      "Ser forte para ser útil",
      "Mais rápido a qualquer custo",
      "Vencer sem regras",
      "Nunca parar para descansar"
    ],
    "answer": 0,
    "hint": "É um lema ligado à utilidade e ao preparo físico.",
    "explanation": "“Ser forte para ser útil” é um dos lemas apresentados."
  },
  {
    "id": 51,
    "chapter": 12,
    "topic": "Slackline",
    "question": "O que é slackline?",
    "options": [
      "Prática de equilíbrio sobre uma fita flexível presa entre dois pontos fixos",
      "Corrida com obstáculos em ruas",
      "Dança urbana com movimentos robóticos",
      "Luta tradicional indígena"
    ],
    "answer": 0,
    "hint": "A prática utiliza uma fita, geralmente de nylon ou poliéster.",
    "explanation": "Slackline é a prática de equilíbrio e movimentos sobre uma fita flexível presa entre dois pontos."
  },
  {
    "id": 52,
    "chapter": 12,
    "topic": "Slackline",
    "question": "Onde e em que década surgiu o slackline?",
    "options": [
      "Vale de Yosemite, Estados Unidos, na década de 1980",
      "Bronx, Nova York, na década de 1970",
      "França, na década de 1990",
      "Bahia, na década de 1950"
    ],
    "answer": 0,
    "hint": "A origem está ligada a escaladores.",
    "explanation": "O slackline surgiu com escaladores do Vale de Yosemite, nos Estados Unidos, na década de 1980."
  },
  {
    "id": 53,
    "chapter": 12,
    "topic": "Slackline",
    "question": "Qual capacidade é especialmente desenvolvida ao praticar slackline?",
    "options": [
      "Equilíbrio",
      "Apenas velocidade de corrida",
      "Somente força de punho",
      "Apenas flexibilidade dos dedos"
    ],
    "answer": 0,
    "hint": "O praticante precisa manter o corpo estável sobre a fita.",
    "explanation": "O equilíbrio é uma das capacidades centrais do slackline."
  },
  {
    "id": 54,
    "chapter": 12,
    "topic": "Slackline",
    "question": "Qual modalidade é praticada em grandes alturas e exige equipamentos de segurança?",
    "options": [
      "Highline",
      "Waterline",
      "Trickline",
      "Yog aline"
    ],
    "answer": 0,
    "hint": "O próprio nome remete à altura.",
    "explanation": "Highline é praticada em grandes alturas e exige equipamentos de segurança."
  },
  {
    "id": 55,
    "chapter": 12,
    "topic": "Slackline",
    "question": "Qual modalidade é voltada para manobras e acrobacias?",
    "options": [
      "Trickline",
      "Longline",
      "Speedline",
      "Waterline"
    ],
    "answer": 0,
    "hint": "A palavra trick está ligada a truques e manobras.",
    "explanation": "Trickline é a modalidade de manobras e acrobacias."
  },
  {
    "id": 56,
    "chapter": 12,
    "topic": "Slackline",
    "question": "Qual modalidade consiste em atravessar a fita no menor tempo?",
    "options": [
      "Speedline",
      "Yog aline",
      "Rodeoline",
      "Waterline"
    ],
    "answer": 0,
    "hint": "A palavra speed significa velocidade.",
    "explanation": "Speedline tem como objetivo atravessar a fita no menor tempo."
  },
  {
    "id": 57,
    "chapter": 12,
    "topic": "Slackline",
    "question": "O que é propriocepção?",
    "options": [
      "Perceber a posição e os movimentos do próprio corpo",
      "Medir somente os batimentos cardíacos",
      "Aumentar a força sem movimentar o corpo",
      "Identificar sons distantes"
    ],
    "answer": 0,
    "hint": "É uma percepção corporal ligada à posição e estabilidade.",
    "explanation": "Propriocepção é a capacidade de perceber a posição e os movimentos do corpo no espaço."
  },
  {
    "id": 58,
    "chapter": 12,
    "topic": "Slackline",
    "question": "Qual dica ajuda uma pessoa iniciante no slackline?",
    "options": [
      "Olhar para um ponto fixo e manter os braços abertos",
      "Olhar constantemente para os pés e fechar os braços",
      "Manter os joelhos totalmente travados",
      "Começar tentando saltos altos"
    ],
    "answer": 0,
    "hint": "A estabilidade inicial depende de foco e postura.",
    "explanation": "Olhar para um ponto fixo, abrir os braços e flexionar levemente os joelhos ajuda no equilíbrio."
  },
  {
    "id": 59,
    "chapter": 12,
    "topic": "Slackline",
    "question": "A modalidade waterline é praticada:",
    "options": [
      "Sobre a água",
      "Em grandes alturas sem proteção",
      "Em uma fita muito longa em terra",
      "Com posturas de yoga apenas"
    ],
    "answer": 0,
    "hint": "Water significa água.",
    "explanation": "Waterline é praticada sobre a água."
  },
  {
    "id": 60,
    "chapter": 12,
    "topic": "Slackline",
    "question": "Qual modalidade utiliza uma fita longa, geralmente com mais de 25 metros?",
    "options": [
      "Longline",
      "Highline",
      "Trickline",
      "Rodeoline"
    ],
    "answer": 0,
    "hint": "O próprio nome se relaciona ao comprimento.",
    "explanation": "Longline utiliza uma fita longa, geralmente com mais de 25 metros."
  }
];
export const trueFalseItems = [
  {text:"Toda atividade física é um exercício físico planejado.",answer:false,why:"Atividade física pode ser qualquer movimento que aumente o gasto de energia; exercício é planejado e repetitivo."},
  {text:"O locking utiliza paradas repentinas e travamentos.",answer:true,why:"O travamento é a característica central desse estilo."},
  {text:"Caminhar é um exemplo de atividade geralmente aeróbia.",answer:true,why:"A caminhada contínua é uma atividade de maior duração que utiliza oxigênio."},
  {text:"O suor é uma medida exata de emagrecimento.",answer:false,why:"O suor ajuda a resfriar o corpo e não mede diretamente a perda de gordura."},
  {text:"O agachamento é um exemplo de exercício multiarticular.",answer:true,why:"Ele envolve duas ou mais articulações."},
  {text:"A Capoeira Angola é associada ao Mestre Bimba.",answer:false,why:"Angola é associada ao Mestre Pastinha; Regional foi sistematizada por Mestre Bimba."},
  {text:"O berimbau é o instrumento principal da capoeira.",answer:true,why:"O berimbau é destacado como instrumento principal."},
  {text:"No huka-huka são permitidos socos e chutes.",answer:false,why:"O material descreve a luta como agarramento e desequilíbrio, sem socos e chutes."},
  {text:"No parkour, é importante respeitar os próprios limites.",answer:true,why:"A segurança exige observar o ambiente e não tentar movimentos perigosos sem preparo."},
  {text:"Freestyle no parkour valoriza criatividade e execução.",answer:true,why:"A modalidade considera criatividade, dificuldade e execução dos movimentos."},
  {text:"Waterline é a modalidade de slackline praticada sobre a água.",answer:true,why:"Waterline é realizada sobre a água."},
  {text:"Propriocepção é perceber a posição e os movimentos do próprio corpo.",answer:true,why:"Essa é a definição apresentada no resumo."}
];
export const memoryPairs: [string,string][] = [
 ["Locking","Travamentos e paradas repentinas"],
 ["Popping","Contração e relaxamento muscular"],
 ["Aeróbio","Caminhada, corrida contínua e natação"],
 ["Anaeróbio","Esforço curto e intenso"],
 ["Uniarticular","Envolve uma articulação"],
 ["Multiarticular","Envolve duas ou mais articulações"],
 ["Mestre Pastinha","Capoeira Angola"],
 ["Mestre Bimba","Capoeira Regional"],
 ["Traceur","Praticante masculino de parkour"],
 ["Traceuse","Praticante feminino de parkour"],
 ["Highline","Slackline em grandes alturas"],
 ["Waterline","Slackline sobre a água"]
];
export const matchPairs: [string,string][] = [
 ["Qual estilo é associado a Don Campbell?","Locking"],
 ["Qual estilo é associado a Boogaloo Sam?","Popping"],
 ["Qual atividade é planejada e repetitiva?","Exercício físico"],
 ["Qual intensidade permite conversar normalmente?","Leve"],
 ["Qual exercício envolve duas ou mais articulações?","Multiarticular"],
 ["Qual mestre é associado à Capoeira Angola?","Mestre Pastinha"],
 ["Qual instrumento é principal na capoeira?","Berimbau"],
 ["Qual modalidade do parkour busca o menor tempo?","Speed"],
 ["Qual modalidade valoriza criatividade no parkour?","Freestyle"],
 ["Qual slackline é praticado sobre a água?","Waterline"]
];
export const relationPairs: [string,string][] = [
 ["Rap","Ritmo e poesia com participação dos MCs"],
 ["Grafite","Letras, desenhos e cores na arte urbana"],
 ["Frequência cardíaca","Batimentos do coração por minuto"],
 ["Flexibilidade","Amplitude de movimento respeitando os limites"],
 ["Ginga","Base de ataque e defesa da capoeira"],
 ["Huka-huka","Luta tradicional indígena do Alto Xingu"],
 ["Landing","Aterrissagem com amortecimento"],
 ["Cat leap","Salto do gato no parkour"],
 ["Longline","Fita longa, geralmente acima de 25 metros"],
 ["Propriocepção","Percepção da posição e movimento do corpo"]
];
export const columnsPairs = relationPairs;
export const wordSearchWords = ["HIPHOP","LOCKING","POPPING","AEROBIO","FLEXIBILIDADE","CAPOEIRA","PARKOUR","SLACKLINE"];
