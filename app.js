/* Controle do Vídeo de Abertura */
(function initSplash() {
  const splash = document.getElementById('splashScreen');
  const video = document.getElementById('splashVideo');
  const skip = document.getElementById('skipSplash');
  if (!splash) return;

  let closed = false;
  function closeSplash() {
    if (closed) return;
    closed = true;
    splash.classList.add('hide');
    setTimeout(() => splash.remove(), 550);
  }

  skip.addEventListener('click', closeSplash);
  video.addEventListener('ended', closeSplash);
  video.addEventListener('error', closeSplash);
  setTimeout(closeSplash, 11000);
})();

const STORAGE_KEY = 'olivia_aprova_v2';

const RANKS = [
  { name: 'Conscrito', min: 0 },
  { name: 'Recruta', min: 50 },
  { name: 'Soldado', min: 130 },
  { name: 'Cabo', min: 250 },
  { name: '3º Sargento', min: 420 },
  { name: '2º Sargento', min: 650 },
  { name: '1º Sargento', min: 950 },
  { name: 'Subtenente', min: 1350 },
  { name: 'Aspirante a Oficial', min: 1850 },
  { name: '2º Tenente', min: 2450 },
  { name: '1º Tenente', min: 3200 },
  { name: 'Capitão', min: 4100 },
  { name: 'Major', min: 5200 },
  { name: 'Tenente-Coronel', min: 6500 },
  { name: 'Coronel', min: 8100 },
  { name: 'General de Brigada', min: 10000 },
  { name: 'General de Divisão', min: 12500 },
  { name: 'General de Exército', min: 15500 },
  { name: 'Marechal', min: 20000 }
];

const SUBJECTS = [
  { id: 'mat', name: 'Matemática', desc: 'Regra de três, razão, porcentagem, equações e geometria.', topics: ['Regra de Três', 'Razão e Proporção', 'Porcentagem e Juros', 'Equações do 1º Grau', 'Geometria Plana', 'MDC e MMC'] },
  { id: 'por', name: 'Língua Portuguesa', desc: 'Interpretação, crase, concordância, pontuação e regência.', topics: ['Interpretação de Texto', 'Pontuação', 'Crase', 'Concordância Verbal', 'Regência Verbal', 'Classes Gramaticais'] },
  { id: 'cg', name: 'Conhecimentos Gerais', desc: 'História e Geografia do Brasil e do mundo, atualidades.', topics: ['História do Brasil', 'Geografia do Brasil', 'Atualidades', 'Organização Política', 'Meio Ambiente'] },
  { id: 'adm', name: 'Administração Pública', desc: 'Constituição Federal, Estadual e princípios da administração.', topics: ['Princípios (LIMPE)', 'Direitos Fundamentais', 'Constituição de SP', 'Servidores Públicos', 'Improbidade'] },
  { id: 'inf', name: 'Noções de Informática', desc: 'Windows, Word, Excel, PowerPoint e segurança.', topics: ['Microsoft Excel', 'Microsoft Word', 'Windows 10/11', 'Internet e Redes', 'Segurança da Informação'] }
];

const CLASSROOM_TIPS = {
  'Regra de Três': 'Verifique sempre se as grandezas são diretamente ou inversamente proporcionais antes de multiplicar cruzado.',
  'Razão e Proporção': 'Coloque todas as grandezas na mesma unidade de medida (tudo em minutos ou tudo em horas).',
  'Porcentagem e Juros': 'Aumento de 20% seguido de desconto de 20% resulta em queda de 4%, nunca volta ao valor inicial.',
  'Equações do 1º Grau': 'Traduza o texto em partes: "o dobro de um número menos 5" vira 2x - 5.',
  'Geometria Plana': 'Perímetro é a soma dos lados (contorno); área é a superfície interna.',
  'MDC e MMC': 'MMC aparece em problemas de "encontros simultâneos"; MDC em "dividir em partes iguais máximas".',
  'Interpretação de Texto': 'Diferencie o que o texto afirma explicitamente do que apenas extrapola ou inventa.',
  'Pontuação': 'Nunca separe o sujeito do verbo com apenas uma vírgula.',
  'Crase': 'Troque a palavra feminina por uma masculina: se virar "ao", há crase.',
  'Concordância Verbal': 'O verbo "haver" no sentido de existir é impessoal e fica sempre no singular.',
  'Regência Verbal': 'No sentido de "morar", o verbo assistir não existe; no sentido de "presenciar", exige a preposição "a".',
  'Classes Gramaticais': 'Adjetivos caracterizam substantivos; advérbios modificam verbos, adjetivos ou outros advérbios.',
  'História do Brasil': 'Foque em Era Vargas, Ditadura Militar, República Velha e Redemocratização (Constituição de 1988).',
  'Geografia do Brasil': 'Revise biomas brasileiros, hidrografia, urbanização e fontes de energia.',
  'Atualidades': 'Acompanhe temas de segurança pública, tecnologia, clima e geopolítica recente.',
  'Organização Política': 'Os Três Poderes (Executivo, Legislativo e Judiciário) são independentes e harmônicos entre si.',
  'Meio Ambiente': 'Sustentabilidade equilibra desenvolvimento econômico, social e preservação ambiental.',
  'Princípios (LIMPE)': 'Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (Art. 37 da CF/88).',
  'Direitos Fundamentais': 'A casa é asilo inviolável, salvo flagrante delito, desastre, prestar socorro ou ordem judicial durante o dia.',
  'Constituição de SP': 'A Segurança Pública em SP é exercida pela Polícia Civil, Polícia Militar e Polícia Penal.',
  'Servidores Públicos': 'A investidura em cargo público efetivo depende de aprovação prévia em concurso público.',
  'Improbidade': 'A Lei de Improbidade exige a comprovação de dolo (vontade livre e consciente) para configurar ato ímprobo.',
  'Microsoft Excel': 'Fórmulas sempre começam com =. Atenção às funções SOMA, MÉDIA, SE e CONT.SE.',
  'Microsoft Word': 'Ctrl+N (negrito), Ctrl+I (itálico), Ctrl+S (sublinhado), Ctrl+Z (desfazer) e Ctrl+B (salvar).',
  'Windows 10/11': 'Win+L bloqueia a tela; Win+D mostra a área de trabalho; Win+E abre o Explorador de Arquivos.',
  'Internet e Redes': 'HTTPS indica conexão criptografada. Navegação anônima não salva histórico local, mas não te torna invisível.',
  'Segurança da Informação': 'Phishing é o golpe de enganar a vítima por e-mail ou link falso; Ransomware sequestra dados.'
};

const QUESTION_BANK = {
  'Pontuação': [
    { q: 'Assinale a alternativa em que o uso da vírgula está correto.', a: ['Os policiais, durante a madrugada, reforçaram a ronda.', 'Os policiais durante a madrugada, reforçaram a ronda.', 'Os policiais, reforçaram a ronda durante a madrugada.', 'Os policiais reforçaram, a ronda durante a madrugada.', 'Durante a madrugada os policiais, reforçaram a ronda.'], c: 0, tip: 'Termos deslocados intercalados ("durante a madrugada") ficam entre vírgulas.' },
    { q: 'Em qual frase há erro grave de pontuação por separar sujeito e verbo?', a: ['A viatura da patrulha rural, chegou rapidamente ao local.', 'Chegou rapidamente ao local, cansado, o policial.', 'O comandante, sempre atento, orientou a equipe.', 'Ontem à noite, houve fiscalização na rodovia.', 'Portanto, todos cumpriram a escala prevista.'], c: 0, tip: 'Nunca se separa o sujeito ("A viatura da patrulha rural") do verbo ("chegou") com uma única vírgula.' },
    { q: 'Qual sinal de pontuação é ideal para introduzir uma enumeração de equipamentos?', a: ['Dois-pontos (:)', 'Ponto e vírgula (;)', 'Ponto de exclamação (!)', 'Reticências (...)', 'Aspas ("")'], c: 0, tip: 'Dois-pontos introduzem explicações, citações ou enumerações.' },
    { q: 'Na frase "Não saia sem o rádio, pois o sinal está fraco", a vírgula antes de "pois" é:', a: ['Obrigatória, separando oração coordenada explicativa.', 'Proibida, pois quebra a unidade do sujeito.', 'Facultativa em qualquer contexto.', 'Substituível por dois-pontos sem ajuste.', 'Usada apenas por estilo poético.'], c: 0, tip: 'Conjunções explicativas ("pois", "porque", "que") são precedidas de vírgula.' },
    { q: 'Assinale a frase com aposto corretamente isolado por vírgulas:', a: ['São Paulo, a maior cidade do país, possui amplo efetivo policial.', 'São Paulo a maior cidade do país, possui amplo efetivo policial.', 'São Paulo, a maior cidade do país possui amplo efetivo policial.', 'São Paulo a maior cidade, do país possui amplo efetivo policial.', 'São Paulo possui, amplo efetivo policial, a maior cidade.'], c: 0, tip: 'O aposto explicativo ("a maior cidade do país") deve vir isolado por vírgulas.' }
  ],
  'Crase': [
    { q: 'Assinale a alternativa em que o acento indicativo de crase está correto:', a: ['A equipe foi à delegacia registrar a ocorrência.', 'A equipe foi à pé até o local do fato.', 'O policial entregou o documento à ele.', 'O curso começará à partir de segunda-feira.', 'Ele se referiu à todos os candidatos.'], c: 0, tip: 'Troque "delegacia" por "quartel": "foi ao quartel". Se couber "ao", tem crase.' },
    { q: 'Em qual das opções NÃO ocorre crase?', a: ['O soldado ficou frente a frente com a testemunha.', 'A viatura retornou às 22 horas.', 'Dirigiu-se à sala de operações.', 'O texto faz referência à Constituição.', 'Saiu à procura do suspeito.'], c: 0, tip: 'Não se usa crase entre palavras repetidas ("frente a frente", "dia a dia").' },
    { q: 'Complete corretamente: "O atendimento ocorre de segunda ___ sexta, das 8h ___ 18h."', a: ['a / às', 'à / as', 'à / às', 'a / as', 'ha / às'], c: 0, tip: 'Sem artigo antes de "segunda" (a sexta); com artigo antes de horas determinadas (às 18h).' },
    { q: 'Há uso facultativo da crase em:', a: ['Entregou o relatório à (ou a) sua supervisora.', 'Foi à Bahia em missão oficial.', 'Referiu-se à norma estadual.', 'Chegou à meia-noite.', 'Entrou às pressas no prédio.'], c: 0, tip: 'A crase é facultativa antes de pronome possessivo feminino singular ("sua"), nome próprio feminino e após "até".' }
  ],
  'Concordância Verbal': [
    { q: 'Assinale a frase correta quanto à concordância verbal:', a: ['Havia muitos candidatos na sala de prova.', 'Haviam muitos candidatos na sala de prova.', 'Fazem cinco anos que ele estuda para a PM.', 'Aconteceu vários imprevistos ontem.', 'Sobraram pouca munição no depósito.'], c: 0, tip: '"Haver" no sentido de existir fica sempre no singular.' },
    { q: 'Qual alternativa apresenta concordância verbal correta com o verbo "fazer"?', a: ['Faz dois meses que o edital foi publicado.', 'Fazem dois meses que o edital foi publicado.', 'Fizeram dois meses desde a prova.', 'Fará dois meses ontem.', 'Fazem muito tempo que ele espera.'], c: 0, tip: '"Fazer" indicando tempo decorrido é impessoal e permanece no singular.' },
    { q: 'Indique a opção correta:', a: ['Precisa-se de novos voluntários para o projeto.', 'Precisam-se de novos voluntários para o projeto.', 'Aluga-se salas comerciais no centro.', 'Vende-se armas antigas na feira.', 'Conserta-se viaturas na oficina.'], c: 0, tip: 'Com preposição ("de"), o verbo fica no singular (índice de indeterminação do sujeito).' }
  ],
  'Microsoft Excel': [
    { q: 'No Excel, qual fórmula soma corretamente os valores da célula A1 até A10?', a: ['=SOMA(A1:A10)', '=SOMA(A1;A10)', 'SOMA(A1:A10)', '=ADICIONAR(A1:A10)', '=TOTAL(A1-A10)'], c: 0, tip: 'Dois-pontos (:) indica intervalo contínuo (até). Ponto e vírgula (;) significa "e".' },
    { q: 'Qual função retorna a média aritmética de um intervalo de células no Excel?', a: ['=MÉDIA(B1:B5)', '=MEDIA.SE(B1:B5)', '=MED(B1:B5)', '=CONT.VALORES(B1:B5)', '=DIVIDIR(B1:B5)'], c: 0, tip: 'A função oficial em português é =MÉDIA (com acento).' },
    { q: 'Para fixar uma célula (referência absoluta) ao arrastar uma fórmula no Excel, usa-se o símbolo:', a: ['$', '#', '%', '&', '@'], c: 0, tip: 'Exemplo: =$A$1 trava coluna e linha ao copiar a fórmula.' },
    { q: 'Na função =SE(A1>=7;"Aprovado";"Reprovado"), se A1 valer 6, o resultado será:', a: ['Reprovado', 'Aprovado', '7', '6', 'ERRO'], c: 0, tip: 'Como 6 não é maior ou igual a 7, o Excel exibe o terceiro argumento (valor se falso).' },
    { q: 'Qual função conta apenas as células que contêm números em um intervalo?', a: ['=CONT.NÚM(A1:A20)', '=CONT.VALORES(A1:A20)', '=SOMA(A1:A20)', '=MÁXIMO(A1:A20)', '=PROCV(A1:A20)'], c: 0, tip: 'CONT.NÚM conta apenas números; CONT.VALORES conta qualquer célula não vazia.' }
  ],
  'Microsoft Word': [
    { q: 'No Microsoft Word (em português), qual atalho salva o documento atual?', a: ['Ctrl + B', 'Ctrl + S', 'Ctrl + N', 'Ctrl + I', 'Ctrl + P'], c: 0, tip: 'No Word em português, Ctrl+B salva e Ctrl+S sublinha.' },
    { q: 'Qual atalho desfaz a última ação realizada no Word?', a: ['Ctrl + Z', 'Ctrl + Y', 'Ctrl + X', 'Ctrl + C', 'Ctrl + A'], c: 0, tip: 'Ctrl+Z desfaz; Ctrl+Y refaz.' },
    { q: 'Para alinhar um parágrafo igualmente às margens esquerda e direita, usa-se:', a: ['Justificar', 'Centralizar', 'Alinhar à direita', 'Recuo deslocado', 'Espaçamento duplo'], c: 0, tip: 'Justificar deixa as duas bordas laterais retas.' }
  ],
  'Princípios (LIMPE)': [
    { q: 'Qual princípio da Administração Pública determina que o agente só pode fazer o que a lei autoriza?', a: ['Legalidade', 'Impessoalidade', 'Moralidade', 'Publicidade', 'Eficiência'], c: 0, tip: 'No setor público, a legalidade é estrita: só se faz o que está previsto em lei.' },
    { q: 'A proibição de usar o nome ou a imagem do gestor em obras públicas para promoção pessoal decorre da:', a: ['Impessoalidade', 'Eficiência', 'Supremacia', 'Autotutela', 'Publicidade'], c: 0, tip: 'A atuação administrativa deve visar o interesse público, não o benefício pessoal.' },
    { q: 'Qual princípio foi incluído pela Emenda Constitucional nº 19/1998 no art. 37 da CF?', a: ['Eficiência', 'Legalidade', 'Moralidade', 'Publicidade', 'Impessoalidade'], c: 0, tip: 'A Eficiência entrou em 1998 para exigir presteza, perfeição e rendimento funcional.' },
    { q: 'A divulgação oficial dos atos administrativos para conhecimento do público refere-se ao princípio da:', a: ['Publicidade', 'Moralidade', 'Legalidade', 'Eficiência', 'Razoabilidade'], c: 0, tip: 'Publicidade garante transparência e controle social dos atos públicos.' }
  ],
  'Direitos Fundamentais': [
    { q: 'Segundo a CF/88, a entrada forçada em residência sem consentimento do morador é permitida por ordem judicial:', a: ['Apenas durante o dia.', 'A qualquer hora do dia ou da noite.', 'Apenas durante a noite.', 'Somente nos finais de semana.', 'Em nenhuma hipótese.'], c: 0, tip: 'Ordem judicial = somente de dia. Flagrante, desastre ou socorro = qualquer hora.' },
    { q: 'A respeito da liberdade de reunião pacífica sem armas em locais abertos ao público, a Constituição exige:', a: ['Apenas prévio aviso à autoridade competente.', 'Autorização formal do Poder Judiciário.', 'Pagamento de taxa municipal.', 'Permissão expressa da Polícia Militar.', 'Assinatura de dez testemunhas.'], c: 0, tip: 'Reunião pacífica independe de autorização, exigindo apenas aviso prévio.' },
    { q: 'Ninguém será considerado culpado até:', a: ['O trânsito em julgado de sentença penal condenatória.', 'A lavratura do boletim de ocorrência.', 'O indiciamento pelo delegado.', 'O oferecimento da denúncia.', 'A decisão de primeira instância.'], c: 0, tip: 'Princípio da presunção de inocência (art. 5º, LVII da CF/88).' }
  ],
  'História do Brasil': [
    { q: 'Qual evento marcou o fim da chamada República Velha (1889–1930) no Brasil?', a: ['A Revolução de 1930, que levou Getúlio Vargas ao poder.', 'A Proclamação da Independência.', 'A Guerra do Paraguai.', 'O Plano Real.', 'A Constituição de 1988.'], c: 0, tip: 'Em 1930, Vargas rompeu a política do "café com leite".' },
    { q: 'A Revolução Constitucionalista de 1932 teve como principal palco o estado de:', a: ['São Paulo', 'Rio Grande do Sul', 'Minas Gerais', 'Bahia', 'Pernambuco'], c: 0, tip: 'Os paulistas exigiam uma nova Constituição para o país, promulgada em 1934.' },
    { q: 'Qual Constituição brasileira ficou conhecida como "Constituição Cidadã"?', a: ['A Constituição de 1988', 'A Constituição de 1937', 'A Constituição de 1824', 'A Constituição de 1967', 'A Constituição de 1891'], c: 0, tip: 'Promulgada após a redemocratização, ampliou os direitos sociais e civis.' }
  ],
  'Segurança da Informação': [
    { q: 'O ataque que engana o usuário com e-mails ou links falsos para roubar senhas é chamado de:', a: ['Phishing', 'Firewall', 'Backup', 'VPN', 'Cookie'], c: 0, tip: 'Phishing vem de "pescar" dados sensíveis da vítima.' },
    { q: 'Um código malicioso que criptografa os arquivos do computador e exige resgate é o:', a: ['Ransomware', 'Antivírus', 'Spyware', 'Adware', 'Bluetooth'], c: 0, tip: '"Ransom" significa resgate em inglês.' },
    { q: 'Qual recurso cria uma cópia de segurança dos arquivos para recuperação em caso de perda?', a: ['Backup', 'Phishing', 'Trojan', 'Spam', 'Rootkit'], c: 0, tip: 'Fazer backup periodicamente é a principal defesa contra perda de dados e ransomware.' }
  ],
  'Interpretação de Texto': [
    { q: 'Em um relatório policial, a frase "Embora chovesse intensamente, a equipe manteve a ronda no setor sul" indica ideia de:', a: ['Concessão (contraste que não impediu a ação).', 'Causa e consequência direta.', 'Condição obrigatória para a ronda.', 'Finalidade da operação.', 'Tempo futuro indeterminado.'], c: 0, tip: '"Embora" é conjunção concessiva: apresenta um obstáculo que não impede o fato principal.' },
    { q: 'Quando uma questão pede para assinalar o que o texto "infere" ou "permite concluir", o candidato deve:', a: ['Identificar uma dedução lógica sustentada pelas pistas do próprio texto.', 'Marcar a opção que traz uma opinião pessoal de fora do texto.', 'Copiar apenas a primeira frase do parágrafo inicial.', 'Escolher a alternativa com palavras mais difíceis.', 'Ignorar o contexto e focar em uma palavra isolada.'], c: 0, tip: 'Inferência é o que está implícito, mas comprovável pelo texto — sem inventar nem extrapolar.' },
    { q: 'Na frase "Os agentes apreenderam os veículos; estes foram levados ao pátio", o termo "estes" retoma:', a: ['Os veículos.', 'Os agentes.', 'O pátio.', 'A operação como um todo.', 'Um sujeito inexistente.'], c: 0, tip: 'O pronome "estes" retoma o termo citado mais recentemente (mais próximo) na frase.' }
  ],
  'Regência Verbal': [
    { q: 'Assinale a alternativa em que a regência verbal está de acordo com a norma culta:', a: ['Os recrutas assistiram à palestra sobre direitos humanos.', 'Os recrutas assistiram a palestra sobre direitos humanos.', 'Os soldados obedeceram o regulamento interno.', 'A equipe chegou no local da ocorrência às 14h.', 'O comandante prefere a ronda diurna do que a noturna.'], c: 0, tip: '"Assistir" no sentido de ver/presenciar exige preposição "a" (assistir à palestra).' },
    { q: 'Indique a opção correta quanto à regência do verbo "visar":', a: ['A nova escala visa ao bem-estar e à eficiência da tropa.', 'A nova escala visa o bem-estar sem preposição.', 'O policial obedeceu os comandos do superior.', 'Todos aspiram o cargo público sem preposição.', 'Ele esqueceu-se o documento na viatura.'], c: 0, tip: 'No sentido de "ter por objetivo", o verbo "visar" exige a preposição "a".' },
    { q: 'Complete corretamente: "O policial informou ___ morador ___ o trânsito estava liberado."', a: ['ao / que (ou o / de que)', 'ao / de que', 'o / que', 'para o / que', 'a o / de que'], c: 0, tip: 'Com o verbo "informar", quem informa informa ALGO a ALGUÉM, ou informa ALGUÉM de/sobre ALGO.' }
  ],
  'Classes Gramaticais': [
    { q: 'Na frase "A viatura avançou rapidamente pela avenida vazia", a palavra "rapidamente" classifica-se como:', a: ['Advérbio de modo.', 'Adjetivo pátrio.', 'Substantivo abstrato.', 'Pronome possessivo.', 'Preposição essencial.'], c: 0, tip: 'Advérbios modificam verbos ("avançou rapidamente"), adjetivos ou outros advérbios, e não variam em gênero ou número.' },
    { q: 'Em "O novo regulamento trouxe regras claras", as palavras "novo" e "claras" são:', a: ['Adjetivos, pois caracterizam substantivos.', 'Advérbios, pois modificam verbos.', 'Conjunções coordenativas.', 'Verbos de ligação.', 'Artigos indefinidos.'], c: 0, tip: '"Novo" qualifica "regulamento" e "claras" qualifica "regras" — ambos são adjetivos.' },
    { q: 'Qual das alternativas apresenta apenas preposições?', a: ['de, em, para, com, sem', 'e, mas, porém, logo, pois', 'o, a, os, as, um', 'eu, tu, ele, nós, vós', 'bom, mau, feliz, triste, rápido'], c: 0, tip: 'Preposições ligam palavras estabelecendo relação de sentido (de, em, para, por, com, sem, até).' }
  ],
  'Geografia do Brasil': [
    { q: 'Qual bioma brasileiro é caracterizado por vegetação adaptada ao clima semiárido, com plantas xerófitas (como cactos)?', a: ['Caatinga', 'Amazônia', 'Mata Atlântica', 'Pampa', 'Pantanal'], c: 0, tip: 'A Caatinga é um bioma exclusivamente brasileiro, predominante no sertão nordestino.' },
    { q: 'A maior parte da matriz elétrica brasileira tem origem em qual fonte de energia?', a: ['Hidrelétrica', 'Nuclear', 'Carvão mineral', 'Gás natural importado', 'Geotérmica'], c: 0, tip: 'Apesar do crescimento solar e eólico, as usinas hidrelétricas ainda respondem pela maior parcela da geração elétrica no Brasil.' },
    { q: 'O Pantanal, maior planície alagável do mundo, localiza-se principalmente nos estados de:', a: ['Mato Grosso e Mato Grosso do Sul.', 'Paraná e Santa Catarina.', 'Amazonas e Pará.', 'Bahia e Minas Gerais.', 'Ceará e Rio Grande do Norte.'], c: 0, tip: 'O Pantanal fica na região Centro-Oeste (MT e MS).' }
  ],
  'Atualidades': [
    { q: 'O uso de câmeras corporais operacionais por policiais militares tem como principal objetivo institucional:', a: ['Aumentar a transparência, produzir provas e proteger tanto o cidadão quanto o policial.', 'Substituir integralmente o patrulhamento nas ruas.', 'Impedir o registro de boletins de ocorrência.', 'Reduzir o número de viaturas em circulação.', 'Eliminar a necessidade de relatórios escritos.'], c: 0, tip: 'Em provas de segurança pública, as câmeras corporais são associadas à transparência, legalidade e prova técnica.' },
    { q: 'No contexto climático atual, o fenômeno caracterizado pelo aquecimento anormal das águas do Oceano Pacífico Equatorial é chamado de:', a: ['El Niño', 'La Niña', 'Efeito Coriolis', 'Inversão térmica', 'Maré vermelha'], c: 0, tip: 'El Niño = aquecimento das águas do Pacífico; La Niña = resfriamento.' },
    { q: 'Qual tecnologia de comunicação móvel oferece maior velocidade de transmissão e menor latência, impulsionando cidades inteligentes?', a: ['5G', '3G', 'Rádio AM', 'Bluetooth 1.0', 'Fax digital'], c: 0, tip: 'O 5G permite conexão mais rápida e estável para câmeras de monitoramento e sensores urbanos.' }
  ],
  'Organização Política': [
    { q: 'Segundo a Constituição Federal de 1988, são Poderes da União, independentes e harmônicos entre si:', a: ['Legislativo, Executivo e Judiciário.', 'Executivo, Militar e Judiciário.', 'Legislativo, Eleitoral e Federal.', 'Federal, Estadual e Municipal.', 'Presidencial, Ministerial e Policial.'], c: 0, tip: 'Art. 2º da CF/88: são três os Poderes (Legislativo, Executivo e Judiciário).' },
    { q: 'No Brasil, a forma de governo adotada atualmente é a:', a: ['República (com sistema presidencialista).', 'Monarquia parlamentarista.', 'Federação absolutista.', 'República unitária sem estados.', 'Confederação parlamentar.'], c: 0, tip: 'Forma de Estado: Federação. Forma de Governo: República. Sistema de Governo: Presidencialismo.' },
    { q: 'A função típica de elaborar leis e fiscalizar o Poder Executivo em âmbito federal cabe ao:', a: ['Congresso Nacional (Câmara dos Deputados e Senado Federal).', 'Supremo Tribunal Federal.', 'Ministério Público da União.', 'Gabinete da Presidência.', 'Tribunal Superior Eleitoral.'], c: 0, tip: 'O Poder Legislativo federal é bicameral: Câmara (povo) e Senado (estados/DF).' }
  ],
  'Meio Ambiente': [
    { q: 'O conceito de "desenvolvimento sustentável" defende:', a: ['Atender às necessidades atuais sem comprometer a capacidade das futuras gerações.', 'Paralisar completamente toda atividade industrial no país.', 'Explorar todos os recursos naturais o mais rápido possível.', 'Priorizar apenas o lucro econômico acima da lei ambiental.', 'Substituir áreas verdes por estacionamentos urbanos.'], c: 0, tip: 'Sustentabilidade equilibra três pilares: econômico, social e ambiental.' },
    { q: 'A política dos "3 Rs" da sustentabilidade consiste em:', a: ['Reduzir, Reutilizar e Reciclar.', 'Recolher, Repor e Remover.', 'Reconstruir, Regar e Renovar.', 'Resfriar, Repassar e Reservar.', 'Reprimir, Recuar e Reorganizar.'], c: 0, tip: 'A ordem de prioridade é sempre Reduzir primeiro, depois Reutilizar e por último Reciclar.' },
    { q: 'Qual gás é o principal responsável pela intensificação do efeito estufa de origem humana?', a: ['Dióxido de carbono (CO₂)', 'Oxigênio (O₂)', 'Nitrogênio (N₂)', 'Hélio (He)', 'Argônio (Ar)'], c: 0, tip: 'O CO₂ liberado pela queima de combustíveis fósseis e desmatamento é o principal vilão do efeito estufa.' }
  ],
  'Constituição de SP': [
    { q: 'De acordo com a Constituição do Estado de São Paulo, a Polícia Militar é instituição permanente, organizada com base na:', a: ['Hierarquia e disciplina.', 'Livre associação sindical armada.', 'Eleição direta para comandante-geral.', 'Subordinação direta às prefeituras.', 'Autonomia financeira independente do Estado.'], c: 0, tip: 'Assim como na CF/88, a PM-SP baseia-se em hierarquia e disciplina.' },
    { q: 'No Estado de São Paulo, compete à Polícia Militar, além de outras atribuições definidas em lei:', a: ['O policiamento ostensivo e a preservação da ordem pública.', 'Apenas a investigação de crimes federais.', 'O julgamento de processos criminais em segunda instância.', 'A emissão de passaportes internacionais.', 'A fiscalização exclusiva de tributos municipais.'], c: 0, tip: 'PM = policiamento ostensivo e preservação da ordem. Polícia Civil = polícia judiciária/investigação.' },
    { q: 'O mandato do Governador do Estado de São Paulo tem duração de:', a: ['4 anos, permitida uma reeleição para o período subsequente.', '5 anos, sem direito à reeleição.', '2 anos, com eleições ilimitadas.', '6 anos, alternando com o Vice.', '8 anos fixos.'], c: 0, tip: 'Governadores, Prefeitos e Presidente têm mandato de 4 anos.' }
  ],
  'Servidores Públicos': [
    { q: 'A investidura em cargo ou emprego público efetivo depende, em regra, de:', a: ['Aprovação prévia em concurso público de provas ou de provas e títulos.', 'Indicação direta de parente que já seja servidor.', 'Apenas entrega de currículo na prefeitura.', 'Filiação a partido político.', 'Pagamento de taxa de nomeação ao órgão.'], c: 0, tip: 'Art. 37, II da CF/88: a regra é concurso público; exceção são cargos em comissão (livre nomeação e exoneração).' },
    { q: 'Os servidores nomeados para cargo de provimento efetivo em virtude de concurso público adquirem estabilidade após:', a: ['3 anos de efetivo exercício e avaliação especial de desempenho.', '1 ano de estágio probatório.', '5 anos sem avaliação.', '6 meses de curso de formação.', 'Imediatamente no dia da posse.'], c: 0, tip: 'A EC 19/98 fixou o prazo da estabilidade em 3 anos de efetivo exercício.' },
    { q: 'Em regra, a acumulação remunerada de cargos públicos na Constituição Federal é:', a: ['Vedada, salvo exceções previstas (como dois cargos de professor).', 'Permitida para qualquer servidor em até três órgãos.', 'Obrigatória para servidores estaduais.', 'Liberada sem necessidade de compatibilidade de horários.', 'Permitida apenas para militares na ativa em qualquer empresa privada.'], c: 0, tip: 'Mesmo nas exceções permitidas (ex.: dois de professor), exige-se compatibilidade de horários e teto remuneratório.' }
  ],
  'Improbidade': [
    { q: 'Após a reforma da Lei de Improbidade Administrativa (Lei 14.230/2021), a configuração de ato ímprobo exige:', a: ['Comprovação de dolo (vontade livre e consciente de alcançar o resultado ilícito).', 'Apenas culpa leve ou descuido involuntário.', 'Simples divergência de opinião política.', 'Qualquer atraso administrativo sem má-fé.', 'Apenas reclamação anônima sem provas.'], c: 0, tip: 'A reforma acabou com a improbidade culposa: agora exige-se dolo específico.' },
    { q: 'São espécies de atos de improbidade administrativa previstos na legislação:', a: ['Enriquecimento ilícito, prejuízo ao erário e atentado contra os princípios da administração.', 'Apenas crimes contra a honra e difamação.', 'Infrações de trânsito leves e médias.', 'Falta de educação no atendimento telefônico.', 'Atraso no pagamento de boleto pessoal.'], c: 0, tip: 'Os 3 grupos clássicos: enriquecimento ilícito (mais grave), lesão ao erário e violação aos princípios.' },
    { q: 'Qual destas sanções pode ser aplicada ao condenado por ato de improbidade administrativa?', a: ['Perda da função pública e suspensão dos direitos políticos.', 'Pena de prisão perpétua.', 'Pena de banimento do território nacional.', 'Trabalho forçado em obras públicas.', 'Cancelamento do CPF de familiares.'], c: 0, tip: 'Improbidade é sanção civil/administrativa (não aplica pena de prisão na ação de improbidade).' }
  ],
  'Windows 10/11': [
    { q: 'No Windows 10/11, qual atalho de teclado bloqueia a sessão imediatamente (indo para a tela de login)?', a: ['Tecla Windows + L', 'Tecla Windows + D', 'Tecla Windows + E', 'Alt + F4', 'Ctrl + Shift + Esc'], c: 0, tip: 'Win + L = Lock (bloquear). Win + D = Desktop (área de trabalho). Win + E = Explorador.' },
    { q: 'Qual atalho abre diretamente o Gerenciador de Tarefas do Windows?', a: ['Ctrl + Shift + Esc', 'Win + R', 'Ctrl + Z', 'Alt + Tab', 'Ctrl + P'], c: 0, tip: 'Ctrl + Shift + Esc abre o Gerenciador de Tarefas direto, sem passar pela tela azul intermediária.' },
    { q: 'Ao excluir um arquivo usando as teclas Shift + Delete no Windows:', a: ['O arquivo é excluído permanentemente, sem passar pela Lixeira.', 'O arquivo é enviado normalmente para a Lixeira.', 'O arquivo é compactado em formato .zip.', 'O arquivo é renomeado automaticamente.', 'O computador é reiniciado imediatamente.'], c: 0, tip: 'Delete envia para a Lixeira; Shift + Delete apaga de vez.' }
  ],
  'Internet e Redes': [
    { q: 'Qual é a principal diferença entre os protocolos HTTP e HTTPS na barra de endereços do navegador?', a: ['O HTTPS utiliza criptografia para proteger os dados trafegados.', 'O HTTP é mais seguro que o HTTPS em bancos.', 'O HTTPS impede o uso de imagens no site.', 'O HTTP funciona apenas sem internet.', 'Não há nenhuma diferença técnica entre eles.'], c: 0, tip: 'O "S" de HTTPS indica segurança (criptografia TLS/SSL).' },
    { q: 'Ao navegar no modo "Anônimo" (ou Privado) do navegador, o usuário:', a: ['Impede que o navegador salve o histórico local e cookies após fechar a janela.', 'Fica 100% invisível para o provedor de internet e para a rede da empresa.', 'Fica imune a qualquer vírus ou link malicioso.', 'Deixa de usar endereço IP na conexão.', 'Apaga automaticamente os arquivos já salvos no computador.'], c: 0, tip: 'Aba anônima só protege sua privacidade local (no aparelho), não na rede.' },
    { q: 'Qual equipamento tem a função de interligar redes diferentes (como a rede Wi-Fi da sua casa à internet)?', a: ['Roteador', 'Teclado numérico', 'Monitor LED', 'Pen drive', 'Scanner'], c: 0, tip: 'O roteador define a rota dos pacotes de dados entre a rede local e a internet.' }
  ]
};

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function defaultState() {
  return {
    xp: 0, answered: 0, correct: 0,
    errors: [], seen: {},
    history: [], bySubject: {},
    streak: 0, lastDay: '',
    dailyGoal: 10, dailyCount: 0, dailyDate: todayKey(),
    perfectCount: 0,
    unlockedMedals: []
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaultState(), ...JSON.parse(raw) };
  } catch (e) {}
  return defaultState();
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

let state = loadState();
if (state.dailyDate !== todayKey()) {
  state.dailyDate = todayKey();
  state.dailyCount = 0;
}

let app = {
  view: 'home', step: 1, banca: 'Misto', subject: null, topic: 'Misto', qty: 5,
  quiz: [], idx: 0, chosen: null, confirmed: false,
  sessionOk: 0, sessionXp: 0, sessionStartXp: 0, sessionLabel: '',
  promotedTo: null, startTime: 0
};

function getRankInfo(xp) {
  let curr = RANKS[0];
  let next = RANKS[1];
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].min) {
      curr = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  const pct = next ? Math.min(100, Math.round(((xp - curr.min) / (next.min - curr.min)) * 100)) : 100;
  return { name: curr.name, min: curr.min, nextName: next ? next.name : null, nextMin: next ? next.min : null, pct };
}

function updateHeaderStats() {
  const rank = getRankInfo(state.xp);
  document.getElementById('statXP').textContent = state.xp + ' XP';
  document.getElementById('statRank').textContent = rank.name + ' ▾';
  document.getElementById('statDone').textContent = state.answered;
  const acc = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
  document.getElementById('statAcc').textContent = acc + '%';
  document.getElementById('errCount').textContent = state.errors.length;

  document.querySelectorAll('[data-action="nav"]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === app.view);
  });
}

function showXpToast(text) {
  const toast = document.getElementById('xpToast');
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 950);
}

function buzz(ms = 40) {
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
}

function launchConfetti() {
  const layer = document.getElementById('confettiLayer');
  if (!layer) return;
  const colors = ['#90b04e', '#d4a843', '#f1f5f1', '#5cb85c', '#ffe7a3'];
  for (let i = 0; i < 36; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = Math.random() * 100 + '%';
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = (Math.random() * 0.45) + 's';
    layer.appendChild(p);
    setTimeout(() => p.remove(), 2700);
  }
}

function recordDailyActivity() {
  const today = todayKey();
  if (state.dailyDate !== today) {
    state.dailyDate = today;
    state.dailyCount = 0;
  }
  state.dailyCount++;

  if (state.lastDay !== today) {
    const y = new Date();
    y.setDate(y.getDate() - 1);
    const yesterday = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
    state.streak = state.lastDay === yesterday ? (state.streak || 0) + 1 : 1;
    state.lastDay = today;
  }
}

function shuffleAlts(alts, correctIndex) {
  const correctText = alts[correctIndex];
  const copy = alts.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return { alts: copy, correct: copy.indexOf(correctText) };
}

function generateMathQuestion(topic, b, seed) {
  if (topic === 'Regra de Três') {
    const viaturas = 2 + (seed % 5);
    const horas = 3 + ((seed * 3) % 5);
    const novas = viaturas + 1 + (seed % 3);
    const val = (viaturas * horas) / novas;
    const ans = `${val.toFixed(1)} h`;
    const alts = [ans, `${(val + 1.2).toFixed(1)} h`, `${Math.max(0.5, val - 0.8).toFixed(1)} h`, `${(val + 2.4).toFixed(1)} h`, `${(val + 0.5).toFixed(1)} h`];
    const s = shuffleAlts(alts, 0);
    return { banca: b, topic, text: `(${b}) Em uma operação, ${viaturas} viaturas fazem a ronda de um bairro em ${horas} horas. Mantendo o mesmo ritmo, quantas horas levarão ${novas} viaturas para concluir a mesma ronda?`, alts: s.alts, correct: s.correct, tip: `Grandezas inversamente proporcionais: (${viaturas} × ${horas}) ÷ ${novas} = ${ans}.` };
  }
  if (topic === 'Porcentagem e Juros') {
    const base = 150 + (seed % 8) * 50;
    const pct = 10 + (seed % 5) * 5;
    const isDiscount = seed % 2 === 0;
    const delta = (base * pct) / 100;
    const res = isDiscount ? base - delta : base + delta;
    const alts = [`R$ ${res},00`, `R$ ${res + 10},00`, `R$ ${res + 25},00`, `R$ ${Math.max(10, res - 15)},00`, `R$ ${base + pct},00`];
    const s = shuffleAlts(alts, 0);
    return { banca: b, topic, text: `(${b}) Um item tático custava R$ ${base},00 e recebeu um ${isDiscount ? 'desconto' : 'aumento'} de ${pct}%. Qual o novo valor?`, alts: s.alts, correct: s.correct, tip: `${pct}% de ${base} = ${delta}. ${isDiscount ? 'Subtraia' : 'Some'} ao valor inicial.` };
  }
  if (topic === 'Razão e Proporção') {
    const a = 2 + (seed % 4);
    const c = 3 + ((seed + 1) % 4);
    const mult = 4 + (seed % 5);
    const total = (a + c) * mult;
    const ans = a * mult;
    const alts = [`${ans}`, `${c * mult}`, `${ans + mult}`, `${Math.max(1, ans - 2)}`, `${total - 2}`];
    const s = shuffleAlts(alts, 0);
    return { banca: b, topic, text: `(${b}) Um efetivo de ${total} policiais será dividido em duas equipes na razão de ${a} para ${c}. Quantos policiais ficarão na primeira equipe?`, alts: s.alts, correct: s.correct, tip: `Some as partes (${a}+${c}=${a + c}), divida ${total} por ${a + c} (= ${mult}) e multiplique por ${a}.` };
  }
  if (topic === 'Equações do 1º Grau') {
    const x = 4 + (seed % 9);
    const k = 3 + (seed % 6);
    const res = 2 * x + k;
    const alts = [`${x}`, `${x + 2}`, `${Math.max(1, x - 2)}`, `${x + 4}`, `${res - k}`];
    const s = shuffleAlts(alts, 0);
    return { banca: b, topic, text: `(${b}) O dobro de um número somado com ${k} é igual a ${res}. Qual é esse número?`, alts: s.alts, correct: s.correct, tip: `Monte a equação: 2x + ${k} = ${res} → 2x = ${res - k} → x = ${x}.` };
  }
  if (topic === 'Geometria Plana') {
    const l1 = 5 + (seed % 7);
    const l2 = 4 + ((seed + 2) % 6);
    const isArea = seed % 2 === 0;
    const ans = isArea ? l1 * l2 : 2 * (l1 + l2);
    const unit = isArea ? 'm²' : 'm';
    const alts = [`${ans} ${unit}`, `${ans + 6} ${unit}`, `${Math.max(2, ans - 4)} ${unit}`, `${ans + 10} ${unit}`, `${l1 + l2} ${unit}`];
    const s = shuffleAlts(alts, 0);
    return { banca: b, topic, text: `(${b}) Um pátio retangular mede ${l1} m de comprimento por ${l2} m de largura. Qual é ${isArea ? 'a área' : 'o perímetro'} desse pátio?`, alts: s.alts, correct: s.correct, tip: isArea ? `Área = base × altura (${l1} × ${l2} = ${ans} m²).` : `Perímetro = soma dos 4 lados (2 × (${l1}+${l2}) = ${ans} m).` };
  }
  if (topic === 'MDC e MMC') {
    const pairs = [[6, 8, 24], [4, 6, 12], [10, 15, 30], [12, 18, 36], [8, 12, 24]];
    const p = pairs[seed % pairs.length];
    const alts = [`${p[2]} min`, `${p[0] + p[1]} min`, `${p[0] * p[1]} min`, `${p[2] + 6} min`, `${Math.max(4, p[2] - 4)} min`];
    const s = shuffleAlts(alts, 0);
    return { banca: b, topic, text: `(${b}) Duas viaturas passam por um posto a cada ${p[0]} minutos e ${p[1]} minutos. Se saíram juntas agora, depois de quantos minutos passarão juntas novamente?`, alts: s.alts, correct: s.correct, tip: `Problema de encontro simultâneo resolve-se com MMC(${p[0]}, ${p[1]}) = ${p[2]} min.` };
  }
  return null;
}

function pickQuestionForTopic(subj, topic, banca, stepIndex, usedInSession) {
  const b = banca === 'Misto' ? (stepIndex % 2 === 0 ? 'Vunesp' : 'FGV') : banca;

  if (subj.id === 'mat') {
    const seed = Math.floor(Math.random() * 1000) + state.answered + stepIndex * 7;
    const mq = generateMathQuestion(topic, b, seed);
    if (mq) return { ...mq, subject: subj.name, subjId: subj.id };
  }

  const bank = QUESTION_BANK[topic];
  if (bank && bank.length > 0) {
    const key = topic;
    if (!state.seen[key]) state.seen[key] = [];
    let candidates = bank.map((_, i) => i).filter(i => !usedInSession.has(`${topic}:${i}`) && !state.seen[key].includes(i));
    if (candidates.length === 0) {
      state.seen[key] = [];
      candidates = bank.map((_, i) => i).filter(i => !usedInSession.has(`${topic}:${i}`));
    }
    if (candidates.length === 0) candidates = bank.map((_, i) => i);
    const chosenIdx = candidates[Math.floor(Math.random() * candidates.length)];
    usedInSession.add(`${topic}:${chosenIdx}`);
    state.seen[key].push(chosenIdx);
    const item = bank[chosenIdx];
    const s = shuffleAlts(item.a, item.c);
    return {
      banca: b, subject: subj.name, subjId: subj.id, topic,
      text: `(${b}) ${item.q}`, alts: s.alts, correct: s.correct, tip: item.tip
    };
  }

  const tip = CLASSROOM_TIPS[topic] || `Revise os conceitos-chave de ${topic}.`;
  const s = shuffleAlts([
    'Aplicar corretamente a regra principal e conferir exceções no enunciado.',
    'Marcar sempre a primeira alternativa que parecer familiar.',
    'Ignorar palavras restritivas como "exceto", "apenas" e "incorreto".',
    'Descartar a leitura do comando quando a questão for longa.',
    'Chutar sem eliminar as opções claramente contraditórias.'
  ], 0);
  return {
    banca: b, subject: subj.name, subjId: subj.id, topic,
    text: `(${b} • ${topic}) Para acertar uma questão de "${topic}" com segurança na prova da PM-SP, qual é a melhor estratégia?`,
    alts: s.alts, correct: s.correct, tip
  };
}

function startQuiz(customList, label) {
  const usedInSession = new Set();
  let list = [];
  if (customList && customList.length) {
    list = customList;
  } else {
    const subj = SUBJECTS.find(s => s.id === app.subject) || SUBJECTS[0];
    for (let i = 0; i < app.qty; i++) {
      const t = app.topic === 'Misto' ? subj.topics[i % subj.topics.length] : app.topic;
      list.push(pickQuestionForTopic(subj, t, app.banca, i + 1, usedInSession));
    }
    label = `${subj.name} • ${app.topic}`;
  }
  saveState();
  app.quiz = list; app.idx = 0; app.chosen = null; app.confirmed = false;
  app.sessionOk = 0; app.sessionXp = 0; app.sessionStartXp = state.xp;
  app.sessionLabel = label || 'Simulado PM-SP';
  app.promotedTo = null; app.startTime = Date.now(); app.view = 'quiz';
  render();
}

function startErrorQuiz() {
  const uniqueTopics = [];
  const seen = new Set();
  for (const e of state.errors) {
    const key = `${e.subject}|${e.topic}`;
    if (!seen.has(key)) {
      seen.add(key);
      uniqueTopics.push(e);
    }
    if (uniqueTopics.length >= 10) break;
  }
  if (!uniqueTopics.length) return;
  const used = new Set();
  const list = uniqueTopics.map((e, i) => {
    const subj = SUBJECTS.find(s => s.name === e.subject) || SUBJECTS[0];
    return pickQuestionForTopic(subj, e.topic, 'Misto', i + 1, used);
  });
  startQuiz(list, 'Revisão de Erros');
}

function getMedals() {
  return [
    { id: 'first_quiz', ico: '🎯', title: 'Primeiro Passo', desc: 'Concluir 1 simulado', xpBonus: 25, unlocked: state.history.length >= 1 },
    { id: 'perfect_1', ico: '💯', title: 'Gabaritou!', desc: 'Acertar 100% em um simulado', xpBonus: 60, unlocked: (state.perfectCount || 0) >= 1 },
    { id: 'streak_3', ico: '🔥', title: 'Foco Total', desc: '3 dias seguidos estudando', xpBonus: 80, unlocked: (state.streak || 0) >= 3 },
    { id: 'ans_50', ico: '📚', title: 'Firme no Estudo', desc: 'Resolver 50 questões no total', xpBonus: 120, unlocked: state.answered >= 50 },
    { id: 'ans_200', ico: '🦅', title: 'Veterano', desc: 'Resolver 200 questões no total', xpBonus: 300, unlocked: state.answered >= 200 },
    { id: 'rank_cabo', ico: '🛡️', title: 'Patente Cabo', desc: 'Alcançar 250 XP', xpBonus: 100, unlocked: state.xp >= 250 },
    { id: 'rank_sgt', ico: '⭐', title: 'Patente 3º Sargento', desc: 'Alcançar 420 XP', xpBonus: 150, unlocked: state.xp >= 420 },
    { id: 'rank_ten', ico: '⚔️', title: 'Oficial Subalterno', desc: 'Chegar a 2º Tenente (2.450 XP)', xpBonus: 400, unlocked: state.xp >= 2450 },
    { id: 'rank_cap', ico: '🏅', title: 'Capitão', desc: 'Alcançar 4.100 XP', xpBonus: 600, unlocked: state.xp >= 4100 },
    { id: 'rank_cel', ico: '👑', title: 'Coronel', desc: 'Alcançar 8.100 XP', xpBonus: 1000, unlocked: state.xp >= 8100 }
  ];
}

function checkMedals() {
  if (!state.unlockedMedals) state.unlockedMedals = [];
  let bonusTotal = 0;
  const newlyUnlocked = [];

  for (const m of getMedals()) {
    if (m.unlocked && !state.unlockedMedals.includes(m.id)) {
      state.unlockedMedals.push(m.id);
      bonusTotal += m.xpBonus;
      newlyUnlocked.push(m.title);
    }
  }

  if (bonusTotal > 0) {
    state.xp += bonusTotal;
    app.sessionXp += bonusTotal;
    showXpToast(`+${bonusTotal} XP (Conquista!)`);
    buzz([50, 30, 70]);
    saveState();
  }
  return newlyUnlocked;
}

function finalizeQuiz() {
  const total = app.quiz.length;
  const secs = Math.max(1, Math.round((Date.now() - app.startTime) / 1000));
  const oldRank = getRankInfo(app.sessionStartXp).name;

  if (app.sessionOk === total && total >= 3) {
    state.perfectCount = (state.perfectCount || 0) + 1;
  }

  const now = new Date();
  const dateStr = now.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ' ' + now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  state.history.unshift({
    date: dateStr,
    label: app.sessionLabel,
    ok: app.sessionOk,
    total,
    xp: app.sessionXp,
    secs
  });
  state.history = state.history.slice(0, 20);

  checkMedals();

  const newRank = getRankInfo(state.xp).name;
  app.promotedTo = oldRank !== newRank ? newRank : null;

  saveState();
  app.view = 'report';
  render();
}

function animateReport(secs) {
  const xpEl = document.getElementById('repXp');
  const barEl = document.getElementById('repBar');
  const rank = getRankInfo(state.xp);
  let current = 0;
  const target = app.sessionXp;
  const step = Math.max(1, Math.ceil(target / 20));
  if (target > 0) {
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      if (xpEl) xpEl.textContent = `+${current}`;
    }, 35);
  }
  setTimeout(() => {
    if (barEl) barEl.style.width = rank.pct + '%';
  }, 80);

  if (app.promotedTo) {
    launchConfetti();
    buzz([60, 40, 80]);
  } else if (app.sessionOk === app.quiz.length) {
    launchConfetti();
  }
}

function render() {
  updateHeaderStats();
  const el = document.getElementById('viewContainer');

  if (app.view === 'home') {
    if (app.step === 1) {
      el.innerHTML = `
        <div class="card">
          <h2>1. Escolha a Banca</h2>
          <p class="subtitle">Defina o perfil das questões do seu simulado PM-SP.</p>
          <div class="grid-2">
            <button class="opt-card" data-action="pick-banca" data-val="Vunesp"><div class="t">Vunesp</div><div class="d">Enunciados diretos e cotidiano policial.</div></button>
            <button class="opt-card" data-action="pick-banca" data-val="FGV"><div class="t">FGV</div><div class="d">Mais interpretação e pegadinhas lógicas.</div></button>
            <button class="opt-card" data-action="pick-banca" data-val="Misto"><div class="t">Misto (Vunesp + FGV)</div><div class="d">Treino completo alternando as bancas.</div></button>
          </div>
        </div>`;
    } else if (app.step === 2) {
      el.innerHTML = `
        <div class="card">
          <h2>2. Escolha a Matéria</h2>
          <p class="subtitle">Banca selecionada: <strong>${app.banca}</strong></p>
          <div class="grid-2">
            ${SUBJECTS.map(s => `<button class="opt-card" data-action="pick-subject" data-val="${s.id}"><div class="t">${s.name}</div><div class="d">${s.desc}</div></button>`).join('')}
          </div>
          <button class="btn-secondary" style="margin-top:12px" data-action="step" data-val="1">← Voltar</button>
        </div>`;
    } else if (app.step === 3) {
      const s = SUBJECTS.find(x => x.id === app.subject);
      el.innerHTML = `
        <div class="card">
          <h2>3. Escolha o Tópico</h2>
          <p class="subtitle">${s.name} • Reforce um tema específico ou pratique misto.</p>
          <div class="grid-2">
            <button class="opt-card" data-action="pick-topic" data-val="Misto"><div class="t">Todos os tópicos (Misto)</div><div class="d">Alterna todos os temas de ${s.name}.</div></button>
            ${s.topics.map(t => `<button class="opt-card" data-action="pick-topic" data-val="${t}"><div class="t">${t}</div><div class="d">Questões variadas deste assunto.</div></button>`).join('')}
          </div>
          <button class="btn-secondary" style="margin-top:12px" data-action="step" data-val="2">← Voltar</button>
        </div>`;
    } else {
      el.innerHTML = `
        <div class="card">
          <h2>4. Quantidade de Questões</h2>
          <p class="subtitle">${SUBJECTS.find(x => x.id === app.subject).name} • Tópico: <strong>${app.topic}</strong></p>
          <div class="grid-2">
            ${[5, 10, 15, 20].map(q => `<button class="opt-card ${app.qty === q ? 'selected' : ''}" data-action="pick-qty" data-val="${q}"><div class="t">${q} questões</div><div class="d">Sem repetição na sessão.</div></button>`).join('')}
          </div>
          <button class="btn-primary" data-action="start-quiz">Iniciar Simulado →</button>
          <button class="btn-secondary" style="margin-top:10px" data-action="step" data-val="3">← Voltar</button>
        </div>`;
    }
  } else if (app.view === 'quiz') {
    const q = app.quiz[app.idx];
    const letters = ['A', 'B', 'C', 'D', 'E'];
    el.innerHTML = `
      <div class="card">
        <div class="q-meta">
          <span class="badge">${q.banca} • ${q.topic}</span>
          <span>Questão ${app.idx + 1} de ${app.quiz.length}</span>
        </div>
        <div class="q-text">${q.text}</div>
        <div>
          ${q.alts.map((a, i) => {
            let cls = 'alt';
            if (app.confirmed) {
              if (i === q.correct) cls += ' correct';
              else if (i === app.chosen) cls += ' wrong';
            } else if (i === app.chosen) cls += ' selected';
            return `<button class="${cls}" data-action="choose-alt" data-val="${i}"><span class="alt-letter">${letters[i]}</span><span>${a}</span></button>`;
          }).join('')}
        </div>
        ${!app.confirmed
          ? `<button class="btn-primary" data-action="confirm-alt" ${app.chosen === null ? 'disabled' : ''}>Confirmar Resposta</button>`
          : `<div class="tip-box"><strong>🌿 Dica da Olívia:</strong> ${q.tip}</div>
             <button class="btn-primary" data-action="next-q">${app.idx + 1 < app.quiz.length ? 'Próxima Questão →' : 'Ver Relatório Final'}</button>`
        }
      </div>`;
  } else if (app.view === 'report') {
    const total = app.quiz.length;
    const pct = Math.round((app.sessionOk / total) * 100);
    const secs = Math.max(1, Math.round((Date.now() - app.startTime) / 1000));
    const rank = getRankInfo(state.xp);
    el.innerHTML = `
      <div class="card">
        <h2>Relatório Final</h2>
        <p class="subtitle">Excelente treino no <strong>OLÍVIA APROVA</strong>!</p>
        ${app.promotedTo ? `<div class="promo-banner">🏆 Promoção Conquistada! Agora você é ${app.promotedTo}!</div>` : ''}
        <div class="report-grid">
          <div class="report-cell"><div class="n">${app.sessionOk}/${total}</div><div class="l">Acertos</div></div>
          <div class="report-cell"><div class="n">${pct}%</div><div class="l">Aproveitamento</div></div>
          <div class="report-cell"><div class="n" id="repXp">+0</div><div class="l">XP Ganho</div></div>
          <div class="report-cell"><div class="n">${secs}s</div><div class="l">Tempo</div></div>
        </div>
        <div class="prog-wrap">
          <div class="prog-head">
            <span>Patente: <strong>${rank.name}</strong></span>
            <span>${rank.nextName ? `${state.xp} / ${rank.nextMin} XP para ${rank.nextName}` : 'Patente Máxima!'}</span>
          </div>
          <div class="prog-bar"><div class="prog-fill" id="repBar"></div></div>
        </div>
        <div class="btn-row">
          <button class="btn-primary" style="flex:1; margin-top:0;" data-action="go-home">Novo Simulado</button>
          <button class="btn-secondary" data-action="nav" data-view="profile">Ver Evolução</button>
        </div>
      </div>`;
    animateReport(secs);
  } else if (app.view === 'profile') {
    const rank = getRankInfo(state.xp);
    const dailyPct = Math.min(100, Math.round(((state.dailyCount || 0) / (state.dailyGoal || 10)) * 100));
    const medals = getMedals();
    el.innerHTML = `
      <div class="card">
        <h2>🏆 Evolução &amp; Patentes</h2>
        <p class="subtitle">Acompanhe seu ritmo diário, conquistas e histórico de simulados.</p>
        <div class="prog-wrap">
          <div class="prog-head">
            <span>Patente atual: <strong>${rank.name}</strong></span>
            <span>${rank.nextName ? `${state.xp} / ${rank.nextMin} XP (${rank.nextName})` : 'Patente Máxima!'}</span>
          </div>
          <div class="prog-bar"><div class="prog-fill" style="width:${rank.pct}%"></div></div>
        </div>
        <div class="report-grid" style="grid-template-columns: repeat(2, 1fr);">
          <div class="report-cell"><div class="n">🔥 ${state.streak || 0}</div><div class="l">Dias seguidos</div></div>
          <div class="report-cell"><div class="n">${state.dailyCount || 0}/${state.dailyGoal || 10}</div><div class="l">Meta de hoje</div></div>
        </div>
        <div class="prog-wrap">
          <div class="prog-head"><span>Meta diária</span><span>${dailyPct}% concluído</span></div>
          <div class="prog-bar"><div class="prog-fill" style="width:${dailyPct}%"></div></div>
          <div class="goal-pills">
            ${[5, 10, 20, 30].map(g => `<button class="btn-pill ${state.dailyGoal === g ? 'active' : ''}" data-action="set-goal" data-val="${g}">${g}/dia</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <h2>📊 Desempenho por Matéria</h2>
        ${SUBJECTS.map(s => {
          const st = (state.bySubject && state.bySubject[s.id]) || { done: 0, ok: 0 };
          const sp = st.done ? Math.round((st.ok / st.done) * 100) : 0;
          return `
            <div class="prog-wrap">
              <div class="prog-head"><span><strong>${s.name}</strong></span><span>${st.ok}/${st.done} (${sp}%)</span></div>
              <div class="prog-bar"><div class="prog-fill" style="width:${sp}%"></div></div>
            </div>`;
        }).join('')}
      </div>

      <div class="card">
        <h2>🎖️ Medalhas</h2>
        <div class="medals-grid">
          ${medals.map(m => `
            <div class="medal ${m.unlocked ? 'unlocked' : 'locked'}">
              <div class="ico">${m.ico}</div>
              <div>
                <div class="mt">${m.title}</div>
                <div class="md">${m.desc} • <strong style="color:var(--gold)">+${m.xpBonus} XP</strong></div>
              </div>
            </div>`).join('')}
        </div>
      </div>

      <div class="card">
        <h2>🕒 Histórico Recente</h2>
        ${state.history.length === 0
          ? '<p class="subtitle">Nenhum simulado concluído ainda. Comece um treino para registrar aqui.</p>'
          : state.history.map(h => `
            <div class="hist-item">
              <div><div class="ht">${h.label}</div><div class="hs">${h.date} • ${h.ok}/${h.total} acertos • ${h.secs}s</div></div>
              <div class="hxp">+${h.xp} XP</div>
            </div>`).join('')
        }
        <button class="btn-secondary" style="margin-top:8px" data-action="go-home">← Voltar ao Simulador</button>
      </div>`;
  } else if (app.view === 'classroom') {
    el.innerHTML = `
      <div class="card">
        <h2>🌿 Sala de Aula — Olívia Aprova</h2>
        <p class="subtitle">Toque em um tópico para revisar a dica estratégica e praticar na hora.</p>
        ${SUBJECTS.map(s => `
          <h3 style="margin:14px 0 6px; font-size:0.95rem; color:var(--olive-light);">${s.name}</h3>
          ${s.topics.map(t => `
            <div class="topic-item">
              <button class="topic-head" data-action="toggle-topic">${t}<span>▼</span></button>
              <div class="topic-body">
                <p style="margin:0 0 10px;"><strong>Dica da Olívia:</strong> ${CLASSROOM_TIPS[t] || 'Leia com atenção o comando da questão e elimine alternativas extremas.'}</p>
                <button class="btn-secondary" data-action="practice-topic" data-subj="${s.id}" data-topic="${t}">Praticar este tópico →</button>
              </div>
            </div>`).join('')}
        `).join('')}
      </div>`;
  } else if (app.view === 'errors') {
    el.innerHTML = `
      <div class="card">
        <h2>Caderno de Erros</h2>
        <p class="subtitle">Revise os pontos que precisam de reforço.</p>
        ${state.errors.length === 0
          ? '<p class="subtitle">Nenhum erro registrado ainda. Continue firme!</p>'
          : `<div class="btn-row" style="margin-bottom:12px;">
               <button class="btn-primary" style="margin-top:0; flex:1;" data-action="practice-errors">Treinar meus erros →</button>
               <button class="btn-secondary" data-action="clear-errors">Limpar</button>
             </div>` +
            state.errors.map(e => `<div class="tip-box"><strong>${e.subject} • ${e.topic}</strong><br>${e.tip}</div>`).join('')
        }
      </div>`;
  }
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const act = btn.dataset.action;

  if (act === 'go-home') { app.view = 'home'; app.step = 1; render(); }
  else if (act === 'nav') { app.view = btn.dataset.view; render(); }
  else if (act === 'step') { app.step = Number(btn.dataset.val); render(); }
  else if (act === 'pick-banca') { app.banca = btn.dataset.val; app.step = 2; render(); }
  else if (act === 'pick-subject') { app.subject = btn.dataset.val; app.step = 3; render(); }
  else if (act === 'pick-topic') { app.topic = btn.dataset.val; app.step = 4; render(); }
  else if (act === 'pick-qty') { app.qty = Number(btn.dataset.val); render(); }
  else if (act === 'start-quiz') { startQuiz(); }
  else if (act === 'practice-errors') { startErrorQuiz(); }
  else if (act === 'set-goal') { state.dailyGoal = Number(btn.dataset.val); saveState(); render(); }
  else if (act === 'choose-alt' && !app.confirmed) { app.chosen = Number(btn.dataset.val); render(); }
  else if (act === 'confirm-alt' && app.chosen !== null && !app.confirmed) {
    const q = app.quiz[app.idx];
    app.confirmed = true;
    state.answered++;
    recordDailyActivity();

    if (!state.bySubject) state.bySubject = {};
    const sid = q.subjId || 'mat';
    if (!state.bySubject[sid]) state.bySubject[sid] = { done: 0, ok: 0 };
    state.bySubject[sid].done++;

    if (app.chosen === q.correct) {
      state.correct++; state.xp += 10; app.sessionOk++; app.sessionXp += 10;
      state.bySubject[sid].ok++;
      showXpToast('+10 XP');
      buzz(40);
    } else {
      state.errors.unshift({ subject: q.subject, topic: q.topic, tip: q.tip });
      state.errors = state.errors.slice(0, 30);
    }
    saveState(); render();
  }
  else if (act === 'next-q') {
    if (app.idx + 1 < app.quiz.length) { app.idx++; app.chosen = null; app.confirmed = false; render(); }
    else { finalizeQuiz(); }
  }
  else if (act === 'toggle-topic') { btn.parentElement.classList.toggle('open'); }
  else if (act === 'practice-topic') {
    app.banca = 'Misto'; app.subject = btn.dataset.subj; app.topic = btn.dataset.topic; app.qty = 5;
    startQuiz();
  }
  else if (act === 'clear-errors') { state.errors = []; saveState(); render(); }
});

render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}