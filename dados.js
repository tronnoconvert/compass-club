// Dados de exemplo. Pessoas fictícias; fotos do Isaac vieram dos prints do Instagram dele.
const G = {
  isaac:{n:'Isaac Monteiro',ig:'compass.relogios',v:1,bio:'Fundador do Compass Club. Compass for Men e Compass Relógios.',c:'Desde a fundação',neg:64,nota:5},
  eu:{n:'Gustavo Leal',bio:'Relógio mecânico e terno bem cortado.',c:'Fundador nº 62, desde março',neg:3,nota:4.9},
  rafael:{n:'Rafael Andrade',ig:'rafael.exemplo',bio:'Caçador de Speedmaster.',c:'Fundador nº 9, desde janeiro',neg:11,nota:5},
  bruno:{n:'Bruno Siqueira',bio:'Seiko, Orient e bons achados.',c:'Fundador nº 71, desde abril',neg:7,nota:4.8},
  henrique:{n:'Henrique Vasques',ig:'henrique.exemplo',bio:'Alfaiataria todos os dias.',c:'Fundador nº 24, desde fevereiro',neg:9,nota:4.9},
  thiago:{n:'Thiago Moraes',bio:'Começando a coleção.',c:'Fundador nº 133, desde agosto',neg:1,nota:5},
  eduardo:{n:'Eduardo Lins',ig:'eduardo.exemplo',bio:'Rolex esportivo e boas conversas.',c:'Fundador nº 3, desde janeiro',neg:18,nota:5},
  marcelo:{n:'Marcelo Prado',bio:'Vintage, uísque e couro.',c:'Fundador nº 88, desde maio',neg:6,nota:4.7},
  caio:{n:'Caio Bittencourt',ig:'caio.exemplo',bio:'Perfume é a primeira impressão.',c:'Fundador nº 97, desde junho',neg:14,nota:4.9},
  otavio:{n:'Otávio Reis',bio:'Omega desde 1998.',c:'Fundador nº 18, desde fevereiro',neg:8,nota:5},
  ricardo:{n:'Ricardo Fontes',bio:'Camisa sob medida e café forte.',c:'Fundador nº 31, desde fevereiro',neg:5,nota:4.9},
  leandro:{n:'Leandro Couto',bio:'Couro, tabaco e vinil.',c:'Fundador nº 46, desde março',neg:6,nota:4.8},
  joao:{n:'João Batista',bio:'Cor também é elegância.',c:'Fundador nº 79, desde abril',neg:3,nota:5},
  vitor:{n:'Vítor Hartmann',ig:'vitor.exemplo',bio:'Relógio de mergulho, sempre.',c:'Fundador nº 102, desde junho',neg:4,nota:4.9},
  renan:{n:'Renan Alves',bio:'Perfume da noite.',c:'Fundador nº 121, desde julho',neg:2,nota:5},
  pedro:{n:'Pedro Lacerda',bio:'Peças antigas com história.',c:'Fundador nº 140, desde setembro',neg:1,nota:5},
  felipe:{n:'Felipe Nunes',bio:'',c:'Pedido de entrada',neg:0,nota:0},
  andre:{n:'André Castilho',bio:'Sapato bom dura vinte anos.',c:'Fundador nº 115, desde julho',neg:4,nota:4.8}
};
const O = [
  {id:'meutissot',f:['tissot'],q:'eu',cat:'Relógios',t:'Tissot rosé',sub:'Cronógrafo, pulseira de couro',p:2900,ver:1,ano:'2019',est:'Usado, muito bom',cx:'Caixa e manual',med:'42 mm, quartzo',txt:'Usei em ocasiões especiais. Vidro sem marcas.',pas:[['2019','Comprado em loja, com nota fiscal'],['Dezembro','Conferido pelo Isaac em mãos']]},
  {id:'speed',f:['speed'],q:'rafael',cat:'Relógios',t:'Omega Speedmaster',sub:'Pulseira de couro',p:38900,ver:1,pat:1,ano:'2019',est:'Excelente, usado',cx:'Caixa e documentos',med:'42 mm, corda manual',txt:'Uso de fim de semana. Vidro sem marcas, pulseira de couro nova. A original de aço vai junto.',pas:[['2019','Comprado em loja, com nota fiscal'],['2023','Revisão completa do movimento'],['Novembro','Conferido pelo Isaac em mãos']]},
  {id:'sub',f:['sub'],q:'eduardo',cat:'Relógios',t:'Rolex Submariner Date',sub:'Aço e ouro',p:118000,ver:1,ano:'2021',est:'Impecável',cx:'Completo',med:'41 mm, automático',txt:'Primeiro dono. Sempre guardado em cofre, com todos os elos.',pas:[['2021','Comprado em loja, primeiro dono'],['Outubro','Conferido pelo Isaac em mãos']]},
  {id:'datejust',f:['datejust'],q:'marcelo',cat:'Relógios',t:'Rolex Datejust',sub:'Aço e ouro, jubileu',p:79500,ver:1,ano:'2018',est:'Muito bom',cx:'Só documentos',med:'41 mm, automático',txt:'Marcas leves no fecho. Aceito troca por esportivo de aço.',pas:[['2018','Comprado em loja'],['2022','Passou para o Marcelo, dentro do Club'],['Dezembro','Conferido pelo Isaac em mãos']]},
  {id:'explorer',f:['explorer'],q:'otavio',cat:'Relógios',t:'Rolex Explorer',sub:'Mostrador preto',p:46500,ano:'2004',est:'Bom, com história',cx:'Só o relógio',med:'36 mm, automático',txt:'Meu relógio de viagem por quase vinte anos. Funciona como no primeiro dia.'},
  {id:'xadrez',f:['xadrez'],q:'henrique',cat:'Alfaiataria',t:'Terno xadrez azul',sub:'Três peças, tamanho 50',p:2800,ano:'2025',est:'Usado uma vez',cx:'Capa e cabide',med:'Tamanho 50',txt:'Feito sob medida para um casamento. Aceita pequenos ajustes.'},
  {id:'planet',f:['planet'],q:'otavio',cat:'Relógios',t:'Omega Planet Ocean',sub:'Cronógrafo',p:44000,ver:1,ano:'2020',est:'Excelente',cx:'Completo',med:'45,5 mm, automático',txt:'Pouquíssimo uso. Pulseira de aço.',pas:[['2020','Comprado em loja'],['Setembro','Conferido pelo Isaac em mãos']]},
  {id:'prada',f:['prada'],q:'caio',cat:'Perfumes',t:'Prada L’Homme Intense',sub:'100 ml, 90% cheio',p:690,ano:'2024',est:'90% do frasco',cx:'Com caixa',med:'100 ml',txt:'Âmbar e couro. Comprei dois, este sobrou.'},
  {id:'brogue',f:['brogue'],q:'andre',cat:'Alfaiataria',t:'Derby de couro',sub:'Conhaque, 41',p:1150,ano:'2025',est:'Novo',cx:'Com caixa',med:'Número 41',txt:'Ficou pequeno. Nunca saiu de casa.'},
  {id:'hamilton',f:['hamilton'],q:'bruno',cat:'Relógios',t:'Hamilton automático',sub:'Pulseira azul',p:4200,ano:'2022',est:'Muito bom',cx:'Completo',med:'40 mm, automático',txt:'Ótimo primeiro automático.'},
  {id:'theone',f:['theone'],q:'caio',cat:'Perfumes',t:'The One',sub:'100 ml, lacrado',p:480,ano:'2025',est:'Lacrado',cx:'Com caixa',med:'100 ml',txt:'Presente repetido.'}
];
const D = [ // peças da loja, reservadas aos membros
  {id:'gmt',f:['a21'],q:'isaac',cat:'Relógios',loja:1,t:'Seiko 5 GMT',sub:'Verde e preto',p:3190,un:4,ver:1,ano:'2026',est:'Novo, com garantia',cx:'Caixa e nota fiscal',med:'42,5 mm, automático',txt:'Lançamento do mês. Quatro peças que não vão para a loja, uma por membro.'},
  {id:'presage',f:['a11','a12'],q:'isaac',cat:'Relógios',loja:1,t:'Seiko Presage',sub:'Mostrador verde',p:3890,un:2,ver:1,ano:'2026',est:'Novo, com garantia',cx:'Caixa e nota fiscal',med:'40,5 mm, automático',txt:'O verde muda conforme a luz. Duas unidades.'},
  {id:'polo',f:['m24','m21'],q:'isaac',cat:'Alfaiataria',loja:1,t:'Polo de tricô',sub:'Compass for Men',p:489,un:12,ver:1,ano:'2026',est:'Novo',cx:'P ao GG',med:'P, M, G e GG',txt:'Gola com zíper e malha encorpada. Da loja do Isaac.'},
  {id:'orient',f:['a14'],q:'isaac',cat:'Relógios',loja:1,t:'Orient Sun & Moon',sub:'Pulseira de couro',p:2790,un:1,ver:1,ano:'2026',est:'Novo, com garantia',cx:'Caixa e nota fiscal',med:'41,5 mm, automático',txt:'Última peça.'}
];
const P = [
  {id:1,q:'isaac',h:'há 1 h',tema:'Alfaiataria',f:['f13','m10'],l:'Prova de terno é conversa. A gente ajusta o ombro, mas acerta mesmo é a ocasião.',re:['otavio','que veste sob medida'],co:[['henrique','O caimento desse azul ficou perfeito.'],['andre','Qual o tecido?']]},
  {id:2,q:'rafael',h:'há 2 h',tema:'Relógios',f:['speed'],l:'Dois anos juntos e ainda olho a hora sem precisar. Está indo para a próxima história.',re:['otavio','que coleciona Omega'],of:'speed',co:[['eduardo','Se eu não tivesse acabado de comprar, era meu.'],['bruno','Que pulseira é essa?']]},
  {id:3,q:'henrique',h:'há 3 h',tema:'Alfaiataria',f:['gravata'],l:'Segunda-feira pede o básico bem feito.',re:['andre','que coleciona sapatos'],co:[['otavio','Nó simples, sem erro.']]},
  {id:4,q:'isaac',h:'há 5 h',tema:'Relógios',f:['a22','a23'],l:'Chegou Venezianico. O roxo fica com alguém do Club, só não sei quem ainda.',re:['bruno','que coleciona Seiko'],co:[['thiago','Eu.'],['rafael','Separa para mim até sábado? @bruno.siqueira vai gostar também.'],['isaac','Separado.']]},
  {id:5,q:'marcelo',h:'há 7 h',tema:'Rotina',f:['whisky'],l:'Fim de expediente. Quem vai no jantar do dia 7?',co:[['caio','Confirmado.']]},
  {id:6,q:'bruno',h:'ontem',tema:'Relógios',f:['citizen'],l:'Cronógrafo que aguenta mar, pedra e criança.',re:['thiago','que começa por esportivos'],co:[['isaac','Esse é guerreiro.']]},
  {id:7,q:'caio',h:'ontem',tema:'Perfumes',f:['bleu'],l:'Clássico de dia a dia. O que vocês usam no trabalho?',re:['marcelo','que usa couro e tabaco'],co:[['andre','Esse mesmo, há cinco anos.'],['thiago','Quero sair dele e ir para algo de nicho. Sugestões?']]},
  {id:8,q:'otavio',h:'ontem',tema:'Relógios',f:['planetazul'],l:'Este não vendo. Era do meu pai.',re:['rafael','que coleciona Omega'],co:[['isaac','Esse tem que ficar na família.'],['marcelo','Respeito.']]},
  {id:9,q:'isaac',h:'há 2 dias',tema:'Perfumes',f:['f20','f21'],l:'Cinco perfumes para quem já cansou do comum. Falo de cada um no story.',re:['caio','que coleciona perfumes'],co:[['caio','O segundo da esquerda é qual?']]},
  {id:10,q:'andre',h:'há 2 dias',tema:'Alfaiataria',f:['atelie'],l:'Primeira prova do terno marrom. Já valeu.',re:['henrique','que veste sob medida'],co:[]},
  {id:11,q:'eduardo',h:'há 3 dias',tema:'Relógios',f:['sub'],l:'Aço e ouro divide opiniões. Eu já escolhi o meu lado.',re:['marcelo','que coleciona Rolex'],co:[['bruno','Do lado certo.']]},
  {id:12,q:'caio',h:'há 3 dias',tema:'Perfumes',f:['ambar'],l:'Frasco antigo, líquido escuro. Duas borrifadas e chega.',re:['andre','que coleciona perfumes'],co:[]},
  {id:13,q:'thiago',h:'há 4 dias',tema:'Relógios',f:['hamilton'],l:'Meu primeiro automático deve ser este. Alguém me convence do contrário?',re:['isaac','que montou o Club'],co:[['bruno','Tenho um. Vamos conversar.'],['isaac','Boa escolha para começar.']]},
  {id:14,q:'andre',h:'há 5 dias',tema:'Alfaiataria',f:['brogue'],l:'Couro bom não envelhece, amadurece. Terceira sola.',re:['henrique','que coleciona sapatos'],co:[]},
  {id:15,q:'marcelo',h:'há 6 dias',tema:'Rotina',f:['carro'],l:'Domingo cedo, estrada vazia.',re:['eduardo','que gosta de estrada'],co:[['otavio','Na próxima me chama.']]}
];
const ST = {
  isaac:[['m22','Mido chegou hoje'],['f10','Dia 7 tem jantar do Club'],['m24','Polo nova: só 12 peças'],['a24','Alguém aqui usa Nivada?',['Uso','Quero usar',34]],['f23','Linho para o fim de ano']],
  rafael:[['speed','Última semana comigo']],eduardo:[['deepsea','Pulseira de aço no calor?',['Sempre','Troco por borracha',61]]],henrique:[['smoking','Terceira prova']],caio:[['eros','Noite pede isto']],marcelo:[['carro','Saindo da garagem'],['whisky','']],bruno:[['seikopreto','Achado do mês']],otavio:[['planet','Dia de trabalho'],['planetazul','E o do fim de semana']],
  ricardo:[['atelie','Prova final do marrom'],['gravata','Nó simples sempre']],leandro:[['ambar','Achado de família'],['brogue','Engraxados hoje']],andre:[['sapato','Escolhendo a próxima forma']],
  joao:[['xadrez','Xadrez pede coragem',['Usaria','Ainda não',72]],['tissot','Rosé no pulso']],vitor:[['explorer','Troquei a pulseira'],['sub','Emprestado do Eduardo']],
  thiago:[['hamilton','É este?',['Compra','Espera mais',81]]],renan:[['theone','Clássico da noite'],['prada','Ou este?']],pedro:[['datejust','Dos anos 80'],['vinho','Dia 28 estou lá']]
};
const PROC = [
  {q:'eduardo',t:'Cartier Santos médio',d:'Aço, até R$ 40 mil. Com documentos.',n:3},
  {q:'thiago',t:'Primeiro automático',d:'Até R$ 3 mil. Aceito indicação.',n:9},
  {q:'henrique',t:'Sobretudo camelo, 50',d:'Lã, de preferência sob medida.',n:1},
  {q:'caio',t:'Decants de nicho',d:'Couro, tabaco e âmbar.',n:5}
];
const EV = [
  {id:'jantar',d:'7',m:'jan',f:'mesa',t:'Jantar com um perfumista',s:'Quinta, 20h. Cinco pratos, cinco essências.',v:12,c:9,q:['marcelo','caio','eduardo','rafael']},
  {id:'prova',d:'16',m:'jan',f:'sapato',t:'Prova com alfaiate visitante',s:'Sábado, 10h, na Compass for Men. Uma peça por pessoa.',v:8,c:5,q:['henrique','andre']},
  {id:'vinho',d:'28',m:'jan',f:'vinho',t:'Vinho e vintage',s:'Quinta, 19h30. Traga o relógio que você não vende.',v:14,c:8,q:['otavio','bruno','thiago']},
  {id:'oficina',d:'6',m:'fev',f:'explorer',t:'Manhã na relojoaria',s:'Sábado, 9h30. Veja um movimento aberto na bancada.',v:6,c:4,q:['vitor','pedro','rafael']},
  {id:'charuto',d:'18',m:'fev',f:'whisky',t:'Noite de uísque e couro',s:'Quinta, 20h. Quatro rótulos e boa conversa.',v:12,c:7,q:['marcelo','leandro','ricardo']}
];

// closet: três vitrines, sempre sem valores
const VIT = ['Relógios','Perfumes','Alfaiataria'];
const CL = {
  eu:[['Relógios','seikopreto','Seiko automático preto'],['Relógios','tissot','Tissot rosé'],['Perfumes','theone','The One'],['Alfaiataria','smoking','Paletó quadriculado'],['Alfaiataria','brogue','Derby conhaque']],
  isaac:[['Relógios','a23','A caixa da casa'],['Relógios','a12','Seiko Presage azul'],['Relógios','a24','Nivada Autochron'],['Perfumes','f21','Os cinco de sempre'],['Alfaiataria','f10','Transpassado azul'],['Alfaiataria','f20','Polo marrom']],
  rafael:[['Relógios','speed','Omega Speedmaster'],['Relógios','planetazul','Planet Ocean azul'],['Perfumes','bleu','Bleu de Chanel']],
  bruno:[['Relógios','citizen','Citizen cronógrafo'],['Relógios','hamilton','Hamilton automático'],['Perfumes','eros','Eros']],
  henrique:[['Relógios','tissot','Tissot rosé'],['Alfaiataria','gravata','Terno marinho'],['Alfaiataria','xadrez','Três peças xadrez'],['Alfaiataria','atelie','Terno marrom']],
  eduardo:[['Relógios','deepsea','Rolex Deepsea'],['Relógios','sub','Submariner Date'],['Relógios','explorer','Explorer'],['Perfumes','prada','L’Homme Intense']],
  marcelo:[['Relógios','datejust','Rolex Datejust'],['Perfumes','ambar','Âmbar antigo'],['Alfaiataria','brogue','Derby conhaque']],
  caio:[['Perfumes','prada','L’Homme Intense'],['Perfumes','bleu','Bleu de Chanel'],['Perfumes','ambar','Âmbar antigo'],['Relógios','seikopreto','Seiko preto']],
  otavio:[['Relógios','planetazul','O Omega do meu pai'],['Relógios','planet','Planet Ocean'],['Alfaiataria','gravata','Terno marinho']],
  ricardo:[['Relógios','tissot','Tissot rosé'],['Alfaiataria','atelie','Terno marrom']],vitor:[['Relógios','explorer','Rolex Explorer']],leandro:[['Perfumes','ambar','Âmbar antigo'],['Alfaiataria','brogue','Derby conhaque']],
  joao:[['Relógios','tissot','Tissot rosé'],['Alfaiataria','xadrez','Três peças xadrez']],renan:[['Perfumes','theone','The One'],['Perfumes','prada','L’Homme Intense'],['Relógios','citizen','Citizen cronógrafo']],pedro:[['Relógios','datejust','Rolex Datejust']],
  andre:[['Alfaiataria','brogue','Derby conhaque'],['Alfaiataria','atelie','Terno marrom'],['Perfumes','bleu','Bleu de Chanel']]
};
// Hoje: uma foto por dia
const HJ = [
  {q:'isaac',f:'f22',r:'Seiko Presage azul',p:'Couro e tabaco',a:'Camisa de linho rosa'},
  {q:'henrique',f:'xadrez',r:'Tissot rosé',p:'Bleu de Chanel',a:'Três peças xadrez'},
  {q:'otavio',f:'planet',r:'Omega Planet Ocean',p:'Nada, dia de calor',a:'Camisa branca'},
  {q:'caio',f:'prada',r:'Seiko preto',p:'L’Homme Intense',a:'Tricô preto'},
  {q:'andre',f:'brogue',r:'Hamilton do meu avô',p:'Bleu de Chanel',a:'Derby conhaque'},
  {q:'ricardo',f:'atelie',r:'Tissot rosé',p:'Âmbar antigo',a:'Terno marrom'},
  {q:'vitor',f:'explorer',r:'Rolex Explorer',p:'Eros',a:'Camiseta preta'},
  {q:'renan',f:'theone',r:'Citizen cronógrafo',p:'The One',a:'Camisa preta'},
  {q:'joao',f:'tissot',r:'Tissot rosé',p:'Bleu de Chanel',a:'Blazer verde'}
];

// confrarias: mesas pequenas, por gosto
const CF = [
  {id:'couro',f:'ambar',t:'Couro e Tabaco',s:'Perfumes que pedem noite',an:'caio',lug:12,q:['caio','marcelo','leandro','renan','eu'],prox:'Terça, 12 de janeiro, 20h',pauta:'Cada um leva um frasco sem rótulo. A mesa adivinha.',mural:[['caio','Quem traz o primeiro frasco às cegas?'],['leandro','Eu. E ninguém vai acertar.']]},
  {id:'mar',f:'deepsea',t:'Mesa dos Mergulhadores',s:'Relógios de 200 metros para cima',an:'eduardo',lug:10,q:['eduardo','vitor','bruno','otavio','rafael'],prox:'Sábado, 23 de janeiro, 11h',pauta:'Pulseira de aço ou borracha. Debate com relógio na mesa.',mural:[['vitor','Levo três pulseiras para testar.']]},
  {id:'medida',f:'gravata',t:'Sob Medida',s:'Corte, tecido e bons alfaiates',an:'henrique',lug:12,q:['henrique','ricardo','andre','joao'],prox:'Quarta, 20 de janeiro, 19h30',pauta:'Amostras de lã fria e como escolher o peso certo.',mural:[['ricardo','Separei dez amostras.']]},
  {id:'antigos',f:'datejust',t:'Peças com História',s:'Vintage, herança e restauro',an:'otavio',lug:8,q:['otavio','pedro','marcelo'],prox:'Quinta, 4 de fevereiro, 20h',pauta:'Traga uma peça que era de alguém.',mural:[['otavio','Restaurar ou deixar o tempo aparecer?'],['pedro','Deixar. Sempre.']]}
];
// aulas
const AU = [
  {id:'autentico',f:'explorer',q:'isaac',t:'Como reconhecer um relógio autêntico',s:'Relógios',l:[['O que olhar primeiro','6 min'],['Coroa, vidro e ponteiros','9 min'],['Número de série e papéis','8 min'],['Erros que custam caro','7 min']]},
  {id:'camadas',f:'prada',q:'caio',t:'Perfume: notas, pele e ocasião',s:'Perfumes',l:[['Saída, coração e fundo','5 min'],['Quantas borrifadas','4 min'],['Dia, noite e clima','7 min']]},
  {id:'terno',f:'atelie',q:'henrique',t:'O terno que serve em você',s:'Alfaiataria',l:[['O ombro manda','6 min'],['Manga, barra e sapato','8 min'],['O que o alfaiate conserta','6 min']]},
  {id:'couro',f:'brogue',q:'andre',t:'Couro que dura vinte anos',s:'Alfaiataria',l:[['Limpar e hidratar','5 min'],['Engraxar em dez minutos','10 min']]}
];
