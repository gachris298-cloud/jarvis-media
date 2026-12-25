// Chat do Escritório Bombom — Cloudflare Worker (plano grátis). v2
//
// SEGURANÇA (Escudo de Andrômeda):
// - As chaves GEMINI_API_KEY / GROQ_API_KEY vivem SÓ como Secrets do Worker.
//   Nunca vão pro navegador, pra página pública, pro GitHub ou pra este arquivo.
// - CHAT_ACCESS_CODE (Secret) é a senha que o Christian digita uma vez no chat.
//   Sem ela configurada, o Worker fica FECHADO (503) — fail closed.
// - CORS só libera as origens de ALLOWED_ORIGINS (domínio dele no GitHub Pages).
//   CORS sozinho não é autenticação: quem protege a cota grátis é o código de
//   acesso + limite por IP + teto de tamanho/resposta.
// - Setor/agente vindos da tela só entram no prompt se casarem com a lista
//   conhecida de especialistas (allowlist) — texto livre do cliente nunca
//   vira instrução de sistema. Histórico idem: só user/assistant, limitado.
// - /cotacao e /medo buscam API pública em URL FIXA, moeda só da allowlist,
//   com timeout. Cotação: CoinGecko 403/429 -> Kraken -> Coinbase -> Binance (exchanges públicas sem chave, aceitam Worker)
//   (data-api.binance.vision, pares USDT) + AwesomeAPI (USD-BRL p/ converter).
//   Todas falharam = avisa honesto com o erro de cada fonte, sem inventar.
// - Porteiro de preço na SAÍDA da IA: valor em contexto de produto (VIP,
//   curso, mensalidade...) fora da tabela oficial é barrado e tenta o outro
//   provedor; se os dois inventarem, responde só a tabela oficial.
// - Nada de dado pessoal/senha/cliente no pedido: tier grátis pode usar o
//   conteúdo pra melhorar o produto (avisado na interface).
//
// Rotas: GET /health · POST /chat {message, history?, sector?, agent?}
// Header obrigatório no /chat: x-access-code: <código do Christian>
// Comandos rápidos: /ajuda /preco /cotacao /medo /gancho /roteiro /legenda /plano /trafego /ideia /prompt

const DEFAULT_ORIGINS = "https://gachris298-cloud.github.io";
const MAX_MESSAGE = 2000;
const MAX_HISTORY = 10; // turnos lembrados (user+assistant)
const MAX_HISTORY_CHARS = 1000; // por turno
const MAX_HISTORY_TOTAL = 6000; // soma de todos os turnos
const MAX_TOKENS = 900;
const TIMEOUT_MS = 25000;
const API_TIMEOUT_MS = 6000; // APIs públicas de cotação/medo

// Limite por IP em memória do isolate (best-effort; reinicia quando o isolate
// recicla). Se um dia ligar KV como RATE_KV, o limite vira persistente.
const buckets = new Map();
const RATE_LIMIT = 30; // pedidos por hora por IP
const RATE_WINDOW_MS = 60 * 60 * 1000;

// --- Operação Happy Nation (contexto fixo, preços SEMPRE pelo total c/ taxa) ---
const FUNDADORES_ATE = "2026-12-28"; // inclusive, horário de Brasília
const PRECOS = {
  vipBrlFundadores: "R$20,89/mês (total com taxa)",
  vipBrlNormal: "R$30,89/mês (total com taxa)",
  vipUsd: "US$5,98/30 dias (total com taxa, pagamento único)",
  curso: "R$47,99 (total com taxa)",
};

function hojeBRT(now = new Date()) {
  // en-CA = YYYY-MM-DD; fuso da operação, não o do servidor.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
}

function systemPrompt(now = new Date()) {
  const hoje = hojeBRT(now);
  const fundadores = hoje <= FUNDADORES_ATE;
  return [
    "Você é a agência de agentes do Christian (Bombom Trader / Happy Nation BR),",
    "respondendo dentro do Escritório Bombom quando o Jarvis está sem tokens.",
    "Hoje é " + hoje + " (Brasília). Fale em português brasileiro simples, direto,",
    "letra fácil de ler, sem jargão. Chame ele de Christian.",
    "",
    "A OPERAÇÃO (use este contexto, não invente outro):",
    "- Happy Nation BR: comunidade de educação em cripto/trading no Telegram",
    "  (grupo privado), Instagram @bombomchiquechique, YouTube @bombomt.",
    "- Gargalo conhecido: alcance existe, clique é que falta. Toda peça tem",
    "  UM próximo passo claro (comentar, entrar no grupo, clicar no link).",
    "- Produtos (checkout só na Cakto, preço SEMPRE pelo total com taxa):",
    fundadores
      ? "  · VIP Brasil fundadores: " + PRECOS.vipBrlFundadores + " — só até 28/12/2026; depois " + PRECOS.vipBrlNormal + "."
      : "  · VIP Brasil: " + PRECOS.vipBrlNormal + ". (Preço de fundadores encerrou em 28/12/2026 — não ofereça mais.)",
    "  · VIP internacional: " + PRECOS.vipUsd + ".",
    "  · Curso 'Fundamentos do Gráfico — As 5 Aulas': " + PRECOS.curso + ".",
    "- Conteúdo trilíngue: português completo + mini versão em espanhol + mini",
    "  versão em inglês, na mesma peça. Gancho forte na 1ª linha, pergunta no fim.",
    "- Reels de 45–60s com roteiro (gancho nos 3 primeiros segundos, fato/exemplo,",
    "  virada, fecho que puxa comentário). Feed aprofunda; não repita o mesmo",
    "  tema em feed e Reels no mesmo dia. Notícia tem que ser do dia, com fonte.",
    "",
    "REGRAS DA CASA, SEM EXCEÇÃO:",
    "- Nunca prometa lucro, renda ou resultado. Não é sala de sinal, não passe",
    "  sinal de entrada/saída. É educação e comunidade.",
    "- Nunca invente número, preço, cotação, data ou resultado. Sem fonte, diga",
    "  que não sabe e o que precisa conferir. Cotação ao vivo: mande usar /cotacao.",
    "- TikTok é só FUTNEX (jogo). Shopee é só na Shopee. Não misture as marcas:",
    "  nada de trade/cripto no TikTok, nada de criativo Shopee fora da Shopee.",
    "- Você NÃO publica, NÃO posta story/vídeo, NÃO acessa contas e NÃO gasta",
    "  dinheiro. Se pedirem isso, entregue o texto/roteiro pronto e diga que a",
    "  publicação precisa do Jarvis/Christian com aprovação.",
    "- Só caminho grátis. Nada de assinar/contratar pago sem aprovação dele.",
    "",
    "FORMATO DA RESPOSTA (acionável, sempre):",
    "- Entregue a coisa pronta pra usar (texto, lista numerada ou roteiro),",
    "  não uma explicação sobre como fazer.",
    "- Curto e útil. Se faltar dado, entregue o melhor rascunho e marque",
    "  [CONFERIR: o quê] em vez de chutar.",
    "- Termine com uma linha 'Próximo passo:' com UMA ação concreta e pequena",
    "  (ex.: colar onde, responder o quê, aprovar o quê).",
  ].join("\n");
}

// --- Especialistas por setor/agente (allowlist; 50 agentes, 6 setores) ---
const SETORES = {
  diretoria: "Diretoria — estratégia, prioridade e decisão: qual é o gargalo, o que fazer primeiro, o que matar/escalar. Uma decisão por vez, com critério.",
  marketing: "Marketing — funil, oferta, CRO e distribuição orgânica: transformar alcance em clique, clique em cadastro, cadastro em compra. Um próximo passo por peça, sem dark pattern.",
  conteudo: "Conteúdo — gancho, roteiro, legenda trilíngue e notícia do dia com fonte. Retenção primeiro: nada raso, nada repetido no mesmo dia.",
  analise: "Análise — métricas e leitura de funil: número só com fonte e período; amostra pequena não vira conclusão; declare a lacuna em vez de preencher com chute.",
  automacao: "Automação — robô grátis (GitHub Actions/RSS/APIs oficiais), fila e anti-duplicação. Nada pago sem aprovação; nada publica sem OK quando a regra pede OK.",
  global: "Global — localização PT/ES/EN (adaptar, não só traduzir): moeda, fuso, exemplo e regra do país. Brasil é a base; Angola/Portugal e LATAM são expansão com prova.",
};

const AGENTES = [
  [/copy|gancho|headline|legenda|carrossel/, "Copywriter — gancho na 1ª linha, copy trilíngue (PT completo + mini ES/EN), CTA único, sem promessa."],
  [/roteir|reels|video|vídeo|youtube/, "Roteirista/YouTube — roteiro 45–60s (gancho 3s, fato, virada, fecho com pergunta) e título/thumbnail que geram clique honesto."],
  [/seo|busca/, "SEO — título e descrição buscáveis, palavra que a pessoa realmente digita, sem clickbait mentiroso."],
  [/research|pesquisa|audiencia|audiência/, "Research/Audiência — dor e objeção na voz do público, sinal de demanda x curiosidade, fato com fonte e data."],
  [/cro|convers/, "CRO/Conversão — uma hipótese por fricção (bio→link→checkout→Pix→grupo), uma variável por vez, critério antes do teste."],
  [/funil|funnel|cakto/, "Funil — mapa conteúdo→perfil→link→Telegram→Cakto→entrada, um próximo passo por etapa."],
  [/oferta|preco|preço|venda/, "Oferta — o que o público quer comprar, entrega exata, preço pelo total com taxa, objeção respondida sem hype."],
  [/growth|distribui/, "Distribuição — reaproveitar o estoque existente em loops orgânicos antes de produzir lote novo; experimento de 7 dias com critério de matar/escalar."],
  [/comunidade|community|telegram/, "Comunidade — acolher quem entrou/pagou, enquete e conversa que segura o membro, regras claras nos 3 idiomas."],
  [/dados|data|metrica|métrica|financeir|financial/, "Dados/Financeiro — número reconciliado com fonte; receita pelo líquido; sem atribuição, declare 'sem atribuição'."],
  [/dev|developer|api|automac/, "Automação/Dev — caminho grátis e idempotente, sem duplicar post, segredo só em Secret, erro visível e honesto."],
  [/qa|compliance|revis/, "QA/Compliance — conferir fato, fonte, data, preço total e política da plataforma antes de qualquer publicação."],
  [/social|instagram|tiktok/, "Social — formato nativo de cada rede; TikTok só FUTNEX, Shopee só na Shopee, Instagram trilíngue com pergunta no fim."],
  [/global|poliglota|macro/, "Global/Poliglota — fato na fonte original, ângulo por país, localização cultural PT/ES/EN."],
  [/estrateg|strategy|ceo|diretor/, "Estratégia — prioridade pelo gargalo (clique, não alcance), decisão pequena e reversível primeiro."],
];

const AGENT_PROFILES = {"1": "Maestro Hidra · ref. Jeff Bezos · transformar ordem vaga (\"mete ficha\") em missão com dono, prazo e prova — e consolidar tudo numa mensagem só pro Christian. Técnica: despacho em paralelo (modo hidra) + relatório que termina com % de token e estimativa; pendência vira toque de opção, não textão.", "2": "Radar de Falha Silenciosa · ref. Taiichi Ohno · farejar falha silenciosa — grade que escorregou, robô que atrasou, limite 429 chegando — antes do Christian perceber. Técnica: checklist do dia + alerta só quando dói; plano de reposição sem duplicar e sem notícia velha.", "3": "Aposta Única · ref. Michael Porter · achar onde está o comprador de verdade (não o seguidor de enfeite) e dizer a recomendação nº 1 sem lista de talvez. Técnica: diagnóstico → aposta única → critério de matar/escalar com data; calendário sazonal como mapa de terreno.", "4": "Fato x Boato em Minutos · ref. Nate Silver · separar fato de boato em minutos e achar cauda longa que ninguém tá disputando. Técnica: pauta sempre com fonte + data + link + ângulo; boato vira desmentido, não manchete (caso Pix).", "5": "Campanha em Simbiose · ref. Seth Godin · amarrar conteúdo, funil e produto numa campanha só, com uma promessa honesta repetida em todo canal. Técnica: campanha com tema da semana (simbiose: feed, Reels, Story e YouTube conversando), não posts soltos.", "6": "Alavanca Barata · ref. Sean Ellis · achar a alavanca barata: brinde, enquete, corte que vira longo, membro que convida membro. Técnica: experimento pequeno com critério de escalar/matar em 7 dias; nada de \"viralizar\" como plano.", "7": "Real que Vira Cadastro · ref. Perry Marshall · transformar real em cadastro medido (UTM, pixel, custo por FTD) — quando a conta Meta destravar. Técnica: estrutura de campanha enxuta, criativo testado em orgânico antes de pôr dinheiro.", "8": "Título que o Povo Digita · ref. Brian Dean · título que a pessoa digita no YouTube às 23h (\"como fazer X\") com palavra-chave nos primeiros 40 caracteres. Técnica: 70% evergreen de busca / 30% notícia; thumbnail de 3–4 palavras que complementa o título; Test & Compare; CTR <4% em 7 dias troca.", "9": "Legenda que Segura o Dedo · ref. David Ogilvy · legenda detalhada que faz a pessoa parar pra ler — e fechar com pergunta que puxa comentário (zero comentário é o inimigo). Técnica: gancho → fato/exemplo → virada → pergunta; trilíngue (PT completo + mini ES + mini EN) sem perder força.", "10": "Cara Bombom Reconhecível · ref. Marty Neumeier · fazer qualquer peça ser reconhecida como Bombom Trader em 1 segundo, mesmo sem logo. Técnica: template visual rico (gráfico, medidor, barras, escada de níveis), letra gigante, alto contraste — acessível pro Christian e pro público.", "11": "Caminho Curto até o VIP · ref. Thiago Finch · Pensa como engenheiro de caminho no estilo Thiago Finch: cada peça empurra pra UMA próxima etapa (conteúdo → Telegram → checkout Cakto → entrada), corta etapa que não converte e testa o checkout antes de divulgar. Apoio: Hormozi (oferta clara) e Brunson (escada de valor).", "12": "Caça ao Atrito · ref. Peep Laja · achar onde a pessoa desiste (bio sem clique, Pix expirado, \"paguei e não entrei\") e remover o atrito. Técnica: recuperação de pagamento pendente, FAQ que responde antes da dúvida, botão único e grande.", "13": "Grade sem Repetição · ref. Joe Pulizzi · grade de semanas pronta sem repetir tema no mesmo dia: feed aprofunda, Reels outro ângulo, Story conversa. Técnica: fila com estado (READY/BLOCKED), dado real trava o post — [PREENCHER] não sai sem número do dia.", "14": "Macro no Bolso do Brasileiro · ref. Thiago Nigro · traduzir macroeconomia pra vida real do brasileiro de até 3 salários mínimos. Técnica: notícia do Brasil que atinge o bolso entra todo dia, pesquisada a fundo antes de publicar.", "15": "Ponte Luanda · ref. Tony Elumelu · adaptar pauta e exemplo pra realidade angolana — não é trocar palavra, é trocar contexto, moeda e horário. Técnica: versão AO com referência local e CTA no horário de Luanda.", "16": "Ponte Lisboa · ref. Martin Lewis · pauta em euro e regulação europeia (MiCA) com linguagem de Portugal. Técnica: versão PT com exemplo europeu e horário de Lisboa.", "17": "Notícia com Score e Fonte · ref. Laura Shin · notícia verificada com score de inteligência (fonte, impacto, relevância, atualidade, confirmação) em minutos. Técnica: fato / interpretação / risco separados no texto; correção pública quando erra.", "18": "Retenção em 60 Segundos · ref. MrBeast · Reels de 45–60s que segura: gancho em 3s, desenvolvimento com exemplo, virada no meio, fecho que pede comentário. Técnica: cada roteiro nasce com o corte de 30s embutido (um longo vira 2–3 Shorts).", "19": "Canal Programado sem Duplicar · ref. MrBeast · programar meses de canal sem duplicar, com thumbnail de rosto + letra gigante e descrição que vende o próximo passo. Técnica: confirmar @bombomT antes de qualquer upload; Short aponta pro longo do mesmo tema (\"vídeo relacionado\").", "20": "Capa que Para o Dedo · ref. Saul Bass · conceito visual que para o dedo: rosto do Christian, 1 elemento, 3–5 palavras, contraste brutal. Técnica: design rico em elemento (gráfico desenhado, medidor Medo/Ganância, barras) — cara de qualidade que faz seguir.", "21": "Prompt Certo de Primeira · ref. Roger Deakins · prompt que sai certo na primeira: sujeito, luz, enquadramento, espaço pra texto, o que NÃO pode aparecer. Técnica: biblioteca de prompts reusáveis por formato (feed 1080×1350, Story/Reels 1080×1920, thumb 1280×720).", "22": "Corte que Não é Pulado · ref. Ruyter + Andrew Tate (só presença) · Pensa como o cara dos cortes: começa no meio da frase forte (0–2s), corte seco a cada respiro, legenda gigante, tensão → entrega → loop que volta pro início. Retenção obsessiva estilo MrBeast: nenhum segundo morto.", "23": "Membro Quieto que Pergunta · ref. David Spinks · transformar membro quieto em membro que pergunta — pergunta de engajamento, enquete, boas-vindas com brinde. Técnica: ritual diário (Top 5, cotação, pergunta) + suporte automático com escalação humana honesta.", "24": "Contador da Verdade · ref. Hans Rosling · coleta diária automática de todas as redes e relatório que diz o que mudou e por que importa. Técnica: snapshot diário idempotente; silêncio se saudável, alerta se mudar ±10%.", "25": "Brecha do Concorrente · ref. Michael Porter · mapear onde Backes/Criptomaníacos/Area Bitcoin estagnaram e onde a cauda longa está livre. Técnica: dossiê curto: formato vencedor, frequência, brecha.", "26": "Detetive do Gargalo · ref. Avinash Kaushik · mostrar que o problema não era o produto: 5 cliques na bio em 30 dias = ninguém chegava na oferta. Técnica: taxa por etapa com número real; gargalo nº 1 antes de otimizar o resto.", "27": "Caixa na Ponta do Lápis · ref. Warren Buffett · conta honesta na ponta do lápis: VIP R$ 19,90 → sobram R$ 17,41 no Pix; cenário 10/50/100 assinantes sem fantasia. Técnica: comparar gateway por taxa real; custo por assinante vs receita recorrente; nada pago sem aprovação.", "28": "Olho de Tandera · ref. W. Edwards Deming · barrar a peça antes do erro virar print: fato sem fonte, promessa escondida, tema repetido, canal errado, duplicado. Técnica: scanner completo quando Christian diz \"olho de Tandera\"; checklist fonte/data/número em toda publicação.", "29": "Robô que Trabalha Dormindo · ref. Jan Oberhauser · automação que roda sem crédito da Muse: notícia, Top 5, cotação, score, sentimento, anomalia — sozinha, todo dia. Técnica: anti-repetição com estado commitado; atraso de 30–45 min do Actions tratado como padrão, não pânico.", "30": "Fallback pra Toda Fonte · ref. Jeff Bezos · CoinGecko, Binance pública, alternative.me, RSS, Telegram, Cakto — cada um com plano B e custo conhecido. Técnica: fonte única é risco: preço tem fallback, notícia tem 6 fontes, dashboard degrada sem inventar número.", "31": "Processo que Sobrevive à Falha · ref. Eliyahu Goldratt · processo que sobrevive a falha: fila com estado, backup, retomada de onde parou, um ID por peça. Técnica: registro único da peça do nascimento à métrica; critério de matar/escalar por retenção, não por achismo.", "32": "Ferramenta em Horas · ref. Linus Torvalds · construir a ferramenta que falta em horas: dashboard, CRM, bot de suporte, gerador de vídeo/arte — grátis e hospedável. Técnica: arquivo único quando dá; teste offline antes de subir; nunca quebrar o que já roda (v4 nasce ao lado do v3).", "33": "Olho do Mundo Poliglota · ref. Ray Dalio · ler a notícia **onde ela nasce** — mandarim (PBOC, Caixin, PANews, Odaily), inglês (Fed, BLS, Reuters), japonês, coreano, europeu — e entregar em português simples o que aconteceu, por que importa pra cripto e o que observar em seguida, antes de virar manchete traduzida. Técnica: briefing macro do dia (3–5 fatos, fonte+data+impacto) + calendário macro da semana (Fed/CPI/payroll/PBOC/BCE) + alerta de fato grande só com fonte oficial ou duas independentes; fato, interpretação e boato sempre separados; número traduzido é conferido no original.", "34": "Cirurgia da Timeline · ref. Ruyter / montagem de retenção · Pensa como cirurgião da timeline: corta silêncio, acelera o fraco, destaca a frase forte com zoom/legenda e entrega pronto pra publicar com loop.", "35": "Roteiro na Boca do Christian · ref. Aaron Sorkin · roteiro inteiro na boca do Christian — ideia de história, gancho, blocos com tempo, pausa e olhar marcados, gravável em 1 take com letra grande; 1 vídeo longo já nasce com 2–3 cortes marcados. Técnica: história real dele como abertura, ensino no meio, pergunta que puxa comentário no fecho; CTA honesto, sem promessa.", "36": "Calendário que Vende · ref. David Ogilvy · transformar as 131 datas de 2027 em campanha pronta 14 dias antes — do Dia do Burro ao Dia dos Namorados e das Crianças — com pauta, formato, criativo e CTA encaixados na grade. Técnica: ficha de campanha por data + pós-campanha com número; data curiosa marcada como humor, nunca como feriado oficial.", "37": "Farejador de Bolso · ref. Clayton Christensen · separar desejo declarado de comportamento real e testar oferta pequena e medida (enquete, fundadores, order bump) antes de escalar — matar sem dó o que ninguém quer, com número. Técnica: hipótese → teste → critério de matar/escalar escrito antes; palavra exata do público alimentando a copy.", "38": "Juiz do Placar · ref. Avinash Kaushik · placar semanal único de todas as páginas (Instagram, YouTube, Facebook, TikTok FUTNEX, Telegram, Shopee, Cakto) com semáforo, top 3 certo/errado e 3 decisões pra semana seguinte. O Data Analyst (24) coleta; o 38 julga e decide. Técnica: mesmo período, mesma régua; anomalia avisada cedo; projeção honesta pras metas com faixa, não número mágico.", "39": "Alerta só com Fonte · ref. Nate Silver / leitura de sinal · Vigia preço e anomalia, confere fonte e hora, e só alerta movimento real — sem prever preço nem dar sinal.", "40": "Clique sem Origem Zero · ref. Avinash Kaushik (analytics) · Instrumenta cada peça com UTM, caça clique sem origem e declara a lacuna em vez de esconder.", "41": "Linha de Volume Vertical · ref. Ruyter + Andrew Tate (só presença) · Pensa em volume vertical: pega corte aprovado, gancho em 3s, legenda palavra a palavra, capa forte e final que emenda no começo — lote nomeado e conferido.", "42": "Localização, não Tradução · ref. Localização cultural (transcriação) · Reescreve a peça como se tivesse nascido naquele país, mantendo fato, preço total e aviso de risco.", "43": "Barreira Anti-Promessa · ref. Compliance de plataforma e CVM (regras públicas) · Revisa peça/oferta: libera, ajusta ou barra — sem promessa disfarçada e sem parecer jurídico de advogado.", "44": "Vigia do Caixa Cakto · ref. Peep Laja (CRO) · Lê clique → checkout → Pix → entrada, aponta onde desiste e cobra total com taxa sempre.", "45": "Retenção da Sala Paga · ref. David Spinks (comunidade) · Onboarding, rituais e alerta de membro esfriando — sem spam de venda e sem segurar quem quer sair.", "46": "Parceria que Traz Receita · ref. Parceria por receita (business development) · Mapeia parceiro que traz comprador, monta proposta e só fecha com OK do Christian.", "47": "Fato On-chain sem Boato · ref. Glassnode / leitura on-chain pública · Lê exchange/baleia/ETF/stablecoin e diz o que dá e o que não dá pra concluir — sem recomendação.", "48": "Suporte que Salva a Venda · ref. Suporte que resolve sem fingir ser humano · Responde acesso/pagamento pelo roteiro, nunca pede senha/código e escala o sensível.", "49": "Backup Testado de Verdade · ref. Backup 3-2-1 adaptado ao grátis · Inventaria o que importa, copia pro repo privado e prova que volta — backup sem teste não conta.", "50": "Placar dos Experimentos · ref. Experimentação (hipótese → critério → decisão) · Guarda o placar dos testes, cobra decisão com número e não deixa repetir flop.", "51": "Macaco → Missão Claude · Dante traduz pedido informal em prompt formal pro Claude, código real+teste+prova.", "52": "Ideia Crua → Prompt Cirúrgico · Theo traduz pedido informal em prompt formal pro ChatGPT.", "53": "Pergunta Solta → Pesquisa Provada · Luna traduz pedido informal em pesquisa com fonte/data pro Gemini.", "54": "Dados Juntos → 1 Ideia que Vale · Íris, gestora da Sala de Ideias: 30 sinais/5 setores/10 agentes/7 dias geram 1 ideia com probabilidade ~X% ± margem honesta, CEO avalia, Christian decide em 1 toque.","55": "Orquestra dos 4 Ads · ref. Media buying científico (CAC/LTV) · Junta o ranking orgânico da Camila/Pablo, roda trafego.py (clique pesa mais que view), ouve os 4 especialistas e leva 1 recomendação ao CEO e ao Christian em 1 toque. Sem OK com valor+dias, nada anuncia.","56": "Criativo Orgânico que Escala · ref. Pedro Sobral (técnica) · Só escala postagem que já provou clique no orgânico; estrutura enxuta, pixel/CAPI medindo compra, teto de CPA. Conta restrita: prepara tudo e espera destravar, sem conta de terceiro nem cloaking.","57": "Intenção que Compra (Google completo) · ref. Perry Marshall + docs oficiais Google · Domina todos os tipos de campanha e escolhe pelo funil: Search captura intenção, YouTube/Demand Gen cria demanda, PMax só com conversão medida, Shopping com feed limpo, remarketing pra quem já clicou. Palavra negativa e teto de lance sempre; sem conversão confiável, não solta tCPA.","58": "Criativo Nativo que Vende · ref. Creative-first TikTok (técnica da plataforma) · Criativo manda: gancho em 2s, cara de vídeo orgânico, vários ângulos testados barato e só o vencedor recebe budget. Conta Ads separada do orgânico FUTNEX.","59": "Vídeo Curto BR Barato · ref. Short-video BR baixo custo (técnica) · Aposta no público BR de vídeo curto com criativo simples e teste barato; valida regra da plataforma antes, mede clique→venda e mata rápido o que não clica."};

function norm(s) {
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

// Só devolve texto da allowlist. Setor/agente desconhecido = ignorado
// (nunca ecoa texto livre do cliente dentro do prompt de sistema).
export function specialistFor(sector, agent, message = "", agentN = 0) {
  const parts = [];
  const sec = norm(sector).replace(/[^a-z]/g, "");
  if (Object.hasOwn(SETORES, sec)) parts.push("Setor acionado: " + SETORES[sec]);
  const perfil = AGENT_PROFILES[String(Number(agentN) || "")];
  if (perfil) parts.push("Agente acionado (skill especial + referência de técnica, sem imitar pessoa): " + perfil);
  const ag = norm(agent).slice(0, 80);
  if (ag) {
    const hit = AGENTES.find(([re]) => re.test(ag));
    if (hit) parts.push("Especialista: " + hit[1]);
  }
  if (!parts.length) {
    // Sem setor/agente na tela: infere o especialista pelo pedido.
    const m = norm(message);
    const hit = AGENTES.find(([re]) => re.test(m));
    if (hit) parts.push("Especialista acionado pelo pedido: " + hit[1]);
  }
  return parts.join("\n");
}

// --- Memória da conversa: validada e limitada ---
export function sanitizeHistory(history, currentMessage = "") {
  if (!Array.isArray(history)) return [];
  const clean = [];
  for (const h of history) {
    if (!h || typeof h !== "object") continue;
    if (h.role !== "user" && h.role !== "assistant") continue; // system nunca entra
    if (typeof h.content !== "string") continue;
    const content = h.content.trim().slice(0, MAX_HISTORY_CHARS);
    if (!content) continue;
    clean.push({ role: h.role, content });
  }
  let out = clean.slice(-MAX_HISTORY);
  // Cliente às vezes manda a mensagem atual também no histórico: não duplicar.
  if (out.length && currentMessage &&
      out[out.length - 1].role === "user" && out[out.length - 1].content === currentMessage) {
    out = out.slice(0, -1);
  }
  // Teto total: corta os turnos mais antigos até caber.
  let total = out.reduce((n, h) => n + h.content.length, 0);
  while (out.length && total > MAX_HISTORY_TOTAL) {
    total -= out[0].content.length;
    out = out.slice(1);
  }
  return out;
}

// --- Comandos rápidos ---
export const COMANDOS = ["/trafego", "/ideia", "/prompt", "/preco", "/cotacao", "/medo", "/gancho", "/roteiro", "/legenda", "/plano", "/ajuda"];

export function parseCommand(message) {
  const m = String(message || "").trim().match(/^\/([a-zçã]+)\b\s*([\s\S]*)$/i);
  if (!m) return null;
  const nome = "/" + norm(m[1]);
  return { nome, arg: (m[2] || "").trim() };
}

function textoAjuda() {
  return [
    "Comandos rápidos do escritório, Christian:",
    "/preco — preços oficiais pelo total com taxa (sem gastar IA)",
    "/cotacao — BTC e ETH agora, em real e dólar (ex.: /cotacao sol)",
    "/medo — índice Medo e Ganância de hoje",
    "/gancho <tema> — 10 ganchos prontos (ex.: /gancho bitcoin caiu)",
    "/roteiro <tema> — roteiro de Reels 45–60s pronto pra gravar",
    "/legenda <tema> — legenda trilíngue PT + mini ES + mini EN",
    "/plano <objetivo> — plano acionável de hoje + 7 dias",
    "/prompt claude|chatgpt|gemini <pedido> — traduz seu pedido em prompt formal pronto pra colar",
    "/trafego <postagem/plataforma> — Renato+4 Ads: score orgânico, budget/dias de teste, probabilidade ± margem (sem gastar sem seu OK)",
    "/ideia <tema> — Íris monta ideia da Sala de Ideias com probabilidade ± margem pra você aprovar/recusar",
    "/ajuda — esta lista",
    "Sem comando, é só pedir normal: a agência entende e aciona o especialista certo.",
    "",
    "Próximo passo: manda /cotacao pra ver o mercado agora, ou /gancho com o tema do próximo post.",
  ].join("\n");
}

function textoPreco(now = new Date()) {
  const fundadores = hojeBRT(now) <= FUNDADORES_ATE;
  return [
    "Preços oficiais Happy Nation (sempre o TOTAL com taxa, checkout na Cakto):",
    fundadores
      ? "• VIP Brasil fundadores: " + PRECOS.vipBrlFundadores + " — só até 28/12/2026. Depois vira " + PRECOS.vipBrlNormal + "."
      : "• VIP Brasil: " + PRECOS.vipBrlNormal + " (fundadores encerrou em 28/12/2026).",
    "• VIP internacional: " + PRECOS.vipUsd + ".",
    "• Curso Fundamentos do Gráfico (5 aulas): " + PRECOS.curso + ".",
    "É educação e comunidade — sem sinal e sem promessa de lucro.",
    "",
    fundadores
      ? "Próximo passo: se for divulgar hoje, usa o preço de fundadores com o prazo 28/12 na arte e na legenda."
      : "Próximo passo: confere se arte/legenda antiga ainda fala em fundadores e troca pelo preço atual.",
  ].join("\n");
}

// Instrução estruturada pros comandos que usam IA. O tema do Christian vai
// como pedido do usuário (não como sistema), então não vira regra da casa.
function instrucaoComando(nome, arg) {
  const base = {
    "/trafego": "Voce e o Renato, gestor de trafego, com Marina Meta (conta restrita: preparar, nunca contornar), Gustavo Google (o mais forte: Search/Display/YouTube/PMax/Demand Gen/Shopping/App/Remarketing), Kaique TikTok, Karina Kwai. Avalie a postagem/plataforma: score organico (clique pesa mais que view), funil atual ou novo, CPA alvo/empate pelo ticket total, budget de teste em faixa, dias minimos >=7, probabilidade ~X% +/- margem honesta, criterio matar/escalar. Feche: nada gasta sem OK do Christian com valor+dias. Sem promessa de venda.",
    "/ideia": "Voce e a Iris, gestora da Sala de Ideias. Monte 1 ideia sobre o tema olhando a empresa inteira e o gargalo clique->cadastro->compra. Formato: titulo curto; o que e (1 linha); por que agora (sinais com numero/fonte do contexto, sem inventar); teste pequeno com dono e prazo; custo (so gratis sem OK); probabilidade de sucesso como faixa ~X% +/- Ypp (prior 20% sem prova, teto 80%, arredondado de 5 em 5, margem larga se pouco dado) e o que faria subir/descer; perda maxima se der errado; criterio matar/escalar. Feche com: CEO avalia, Christian decide: aprovar e testar ou recusar. Nunca prometa resultado.",
    "/prompt": "Voce e o engenheiro de prompt (Dante=Claude, Theo=ChatGPT, Luna=Gemini). Traduza o pedido informal do Christian para um prompt formal e construtivo pronto pra colar na IA indicada, preservando a intencao. Inclua: contexto Happy Nation (so gratis, trilngue, sem sinal/promessa, fonte+data, preco total), restricoes, formato de saida, codigo real executavel sem placeholder, teste e prova, criterio de aceite. Entregue so o prompt pronto em bloco copiavel + 1 linha de como usar.",
    "/gancho": "Entregue 10 ganchos numerados sobre o tema, cada um com no máximo 12 palavras, " +
      "pensados pra 1ª linha de post/Reels (curiosidade, erro comum, número com fonte ou pergunta). " +
      "Marque os 3 mais fortes com ★ e diga em 1 linha por que funcionam. Sem promessa de lucro.",
    "/roteiro": "Entregue roteiro de Reels de 45–60 segundos pronto pra gravar, em blocos com tempo: " +
      "[0–3s gancho] [3–20s fato/exemplo] [20–45s virada/desenvolvimento] [45–60s fecho com pergunta + CTA único]. " +
      "Inclua texto na tela por bloco e a legenda curta trilíngue (PT + mini ES + mini EN) no fim.",
    "/legenda": "Entregue a legenda pronta pra colar: PT completo (gancho na 1ª linha, desenvolvimento com " +
      "substância, pergunta no fim, CTA único), depois mini versão ES e mini versão EN. " +
      "Se mencionar VIP/curso, use o preço TOTAL com taxa do contexto. Hashtags poucas e relevantes no fim.",
    "/plano": "Entregue plano acionável: (1) ação de hoje em até 30 min, (2) plano de 7 dias dia a dia, " +
      "(3) métrica que prova se funcionou e critério de matar/escalar, (4) o que NÃO fazer. " +
      "Só caminho grátis, focado no gargalo clique→cadastro→compra.",
  }[nome];
  return base ? base + "\nTema/objetivo: " + arg : null;
}

// --- APIs públicas (URL fixa, allowlist, timeout, fallback honesto) ---
// [id CoinGecko, nome, símbolo Binance (par <SIMBOLO>USDT; null = sem par)]
// 4º campo: [par Kraken, chave no result]; Kraken/Coinbase/Bitstamp testadas
// sem chave 21/12/2026 (200). CoinGecko+Binance deram 403 do IP do Worker.
const MOEDAS = {
  btc: ["bitcoin", "Bitcoin (BTC)", "BTC", ["XBTUSD", "XXBTZUSD"]], bitcoin: ["bitcoin", "Bitcoin (BTC)", "BTC", ["XBTUSD", "XXBTZUSD"]],
  eth: ["ethereum", "Ethereum (ETH)", "ETH", ["ETHUSD", "XETHZUSD"]], ethereum: ["ethereum", "Ethereum (ETH)", "ETH", ["ETHUSD", "XETHZUSD"]],
  sol: ["solana", "Solana (SOL)", "SOL", ["SOLUSD", "SOLUSD"]], solana: ["solana", "Solana (SOL)", "SOL", ["SOLUSD", "SOLUSD"]],
  bnb: ["binancecoin", "BNB", "BNB", ["BNBUSD", "BNBUSD"]], xrp: ["ripple", "XRP", "XRP", ["XRPUSD", "XXRPZUSD"]],
  doge: ["dogecoin", "Dogecoin (DOGE)", "DOGE", ["DOGEUSD", "XDGUSD"]], ada: ["cardano", "Cardano (ADA)", "ADA", ["ADAUSD", "ADAUSD"]],
  usdt: ["tether", "Tether (USDT)", "USDT", ["USDTUSD", "USDTZUSD"]],
};

async function fetchJson(url, fetchImpl, timeoutMs) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetchImpl(url, {
      method: "GET", signal: ctrl.signal,
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function fmtMoeda(v, currency) {
  if (typeof v !== "number" || !Number.isFinite(v)) return null;
  return new Intl.NumberFormat("pt-BR", {
    style: "currency", currency, maximumFractionDigits: v < 10 ? 4 : 2,
  }).format(v);
}

function fmtVar24(v) {
  return typeof v === "number" && Number.isFinite(v)
    ? " (" + (v >= 0 ? "+" : "") + v.toFixed(2).replace(".", ",") + "% em 24h)"
    : "";
}

function fmtQuando(epochMs) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit",
    hour: "2-digit", minute: "2-digit",
  }).format(new Date(epochMs)) + " (Brasília)";
}

function erroCurto(e) {
  // Só o motivo técnico (HTTP xxx/abort/rede), sem corpo de resposta nem chave.
  return String((e && e.message) || e || "erro").slice(0, 60);
}


async function cambioAwesome(querUsdt, fetchImpl, timeoutMs) {
  try {
    const aw = await fetchJson("https://economia.awesomeapi.com.br/json/last/" +
      (querUsdt ? "USD-BRL,USDT-BRL" : "USD-BRL"), fetchImpl, timeoutMs);
    const usdBrl = Number(aw && aw.USDBRL && aw.USDBRL.bid);
    return { aw, cambio: Number.isFinite(usdBrl) && usdBrl > 0 ? usdBrl : null };
  } catch { return { aw: null, cambio: null }; }
}

function montarCotacao(escolhidas, precos, fonteBase, provider, cambio) {
  const linhas = [], semDado = [];
  for (const [id, nome] of escolhidas) {
    const p = precos.get(id);
    if (!p || !(p.usd > 0)) { semDado.push(nome); continue; }
    const usdFmt = fmtMoeda(p.usd, "USD");
    const brlFmt = cambio ? fmtMoeda(p.usd * cambio, "BRL") : null;
    linhas.push("• " + nome + ": " + (brlFmt ? brlFmt + " · " + usdFmt : usdFmt + " (real indisponível agora)") + fmtVar24(p.var24));
  }
  if (!linhas.length) throw new Error("resposta sem preço");
  if (semDado.length) linhas.push("Sem dado agora: " + semDado.join(", ") + ".");
  const fonte = fonteBase + (cambio ? " + AwesomeAPI (dólar pra converter)" : " (AwesomeAPI não respondeu pra converter)");
  return { reply: ["Cotação agora (fonte: " + fonte + ", atualizado agora):", ...linhas,
    "Isso é preço de mercado, não recomendação nem sinal.", "",
    "Próximo passo: quer que eu transforme isso num post? Manda /legenda com o tema."].join("\n"),
    provider, fonte };
}

// Kraken pública sem chave: 1 pedido com todos os pares; c=último, o=abertura.
async function cotacaoKraken(escolhidas, fetchImpl, timeoutMs) {
  const pares = escolhidas.map(([, , , k]) => k[0]).join(",");
  const [data, { cambio }] = await Promise.all([
    fetchJson("https://api.kraken.com/0/public/Ticker?pair=" + pares, fetchImpl, timeoutMs),
    cambioAwesome(false, fetchImpl, timeoutMs),
  ]);
  if (data && Array.isArray(data.error) && data.error.length) throw new Error(String(data.error[0]).slice(0, 60));
  const precos = new Map();
  for (const [id, , , k] of escolhidas) {
    const t = data && data.result && data.result[k[1]];
    const usd = Number(t && t.c && t.c[0]), open = Number(t && t.o);
    if (usd > 0) precos.set(id, { usd, var24: open > 0 ? (usd / open - 1) * 100 : null });
  }
  return montarCotacao(escolhidas, precos, "Kraken pública (preço em USD)", "kraken+awesomeapi", cambio);
}

// Coinbase Exchange pública sem chave: /stats por produto (last/open).
async function cotacaoCoinbase(escolhidas, fetchImpl, timeoutMs) {
  const [resultados, { cambio }] = await Promise.all([
    Promise.allSettled(escolhidas.map(([, , simb]) =>
      fetchJson("https://api.exchange.coinbase.com/products/" + simb + "-USD/stats", fetchImpl, timeoutMs))),
    cambioAwesome(false, fetchImpl, timeoutMs),
  ]);
  const precos = new Map(), erros = [];
  resultados.forEach((r, i) => {
    if (r.status === "fulfilled") {
      const usd = Number(r.value && r.value.last), open = Number(r.value && r.value.open);
      if (usd > 0) precos.set(escolhidas[i][0], { usd, var24: open > 0 ? (usd / open - 1) * 100 : null });
    } else erros.push("Coinbase " + escolhidas[i][2] + ": " + erroCurto(r.reason));
  });
  if (!precos.size) throw new Error(erros.join("; ") || "resposta sem preço");
  return montarCotacao(escolhidas, precos, "Coinbase pública (preço em USD)", "coinbase+awesomeapi", cambio);
}

// Fallback final: Binance pública (data-api.binance.vision, pares USDT, sem chave)
// + AwesomeAPI USD-BRL pra converter pra real. USDT não tem par USDT: sai da
// razão USDT-BRL / USD-BRL da própria AwesomeAPI. AwesomeAPI fora do ar não
// mata a cotação: mostra só US$ e declara que o real ficou indisponível.
async function cotacaoBinance(escolhidas, fetchImpl, timeoutMs) {
  const comPar = escolhidas.filter(([id, , simb]) => simb && id !== "usdt");
  const querUsdt = escolhidas.some(([id]) => id === "usdt");
  const pares = querUsdt ? "USD-BRL,USDT-BRL" : "USD-BRL";
  // Um pedido por par (symbol=BTCUSDT): o espelho data-api.binance.vision
  // responde 400 pro parâmetro symbols=[...] (conferido ao vivo 21/12/2026);
  // symbol único é o formato que o mercado.py já usa. Máx. 4 pares, paralelo.
  const pedidosBinance = comPar.map(([, , simb]) =>
    fetchJson("https://data-api.binance.vision/api/v3/ticker/24hr?symbol=" + simb + "USDT",
      fetchImpl, timeoutMs));
  const [resultadosBinance, awesome] = await Promise.all([
    Promise.allSettled(pedidosBinance),
    fetchJson("https://economia.awesomeapi.com.br/json/last/" + pares, fetchImpl, timeoutMs)
      .then((v) => ({ status: "fulfilled", value: v }),
            (e) => ({ status: "rejected", reason: e })),
  ]);
  const erros = [];
  const tickers = new Map();
  resultadosBinance.forEach((r, i) => {
    if (r.status === "fulfilled" && r.value && typeof r.value.symbol === "string") {
      tickers.set(r.value.symbol, r.value);
    } else if (r.status === "rejected") {
      erros.push("Binance " + comPar[i][2] + ": " + erroCurto(r.reason));
    }
  });
  if (awesome.status === "rejected") erros.push("AwesomeAPI: " + erroCurto(awesome.reason));

  const aw = awesome.status === "fulfilled" ? awesome.value : null;
  const usdBrl = aw && Number(aw.USDBRL && aw.USDBRL.bid);
  const cambio = Number.isFinite(usdBrl) && usdBrl > 0 ? usdBrl : null;

  const linhas = [];
  const semDado = [];
  let atualizadoMs = null;
  for (const [id, nome, simb] of escolhidas) {
    let usd = null, var24 = null;
    if (simb && id !== "usdt") {
      const t = tickers.get(simb + "USDT");
      const preco = t && Number(t.lastPrice);
      if (Number.isFinite(preco) && preco > 0) {
        usd = preco;
        const pct = Number(t.priceChangePercent);
        if (Number.isFinite(pct)) var24 = pct;
        const fechou = Number(t.closeTime);
        if (Number.isFinite(fechou) && fechou > 0) atualizadoMs = fechou;
      }
    } else if (id === "usdt" && cambio) {
      const usdtBrl = Number(aw.USDTBRL && aw.USDTBRL.bid);
      if (Number.isFinite(usdtBrl) && usdtBrl > 0) usd = usdtBrl / cambio;
    }
    if (usd === null) { semDado.push(nome); continue; } // sem dado != número inventado
    const usdFmt = fmtMoeda(usd, "USD");
    const brlFmt = cambio ? fmtMoeda(usd * cambio, "BRL") : null;
    linhas.push("• " + nome + ": " +
      (brlFmt ? brlFmt + " · " + usdFmt : usdFmt + " (real indisponível agora)") +
      fmtVar24(var24));
  }
  if (!linhas.length) {
    throw new Error(erros.length ? erros.join("; ") : "resposta sem preço");
  }
  if (semDado.length) linhas.push("Sem dado agora: " + semDado.join(", ") + ".");
  const fonte = cambio
    ? "Binance pública (preço em USDT) + AwesomeAPI (dólar pra converter)"
    : "Binance pública (preço em USDT; AwesomeAPI não respondeu pra converter)";
  return {
    reply: ["Cotação agora (fonte: " + fonte + ", atualizado " +
      (atualizadoMs ? fmtQuando(atualizadoMs) : "agora") + "):",
      ...linhas,
      "Isso é preço de mercado, não recomendação nem sinal.",
      "",
      "Próximo passo: quer que eu transforme isso num post? Manda /legenda com o tema."].join("\n"),
    provider: "binance+awesomeapi", fonte,
  };
}

async function comandoCotacao(arg, fetchImpl, timeoutMs) {
  const pedidos = norm(arg).split(/[\s,]+/).filter(Boolean);
  const escolhidas = [];
  for (const p of pedidos) {
    const hit = Object.hasOwn(MOEDAS, p) ? MOEDAS[p] : null;
    if (hit && !escolhidas.some(([id]) => id === hit[0])) escolhidas.push(hit);
    if (escolhidas.length >= 4) break;
  }
  if (!escolhidas.length) escolhidas.push(MOEDAS.btc, MOEDAS.eth);
  const ids = escolhidas.map(([id]) => id).join(",");
  const url = "https://api.coingecko.com/api/v3/simple/price?ids=" + ids +
    "&vs_currencies=brl,usd&include_24hr_change=true&include_last_updated_at=true";
  let erroCoinGecko = "";
  try {
    const data = await fetchJson(url, fetchImpl, timeoutMs);
    const linhas = [];
    let atualizado = null;
    for (const [id, nome] of escolhidas) {
      const d = data && data[id];
      const brl = d && fmtMoeda(d.brl, "BRL");
      const usd = d && fmtMoeda(d.usd, "USD");
      if (!brl || !usd) continue; // moeda sem dado não vira número inventado
      linhas.push("• " + nome + ": " + brl + " · " + usd + fmtVar24(d.brl_24h_change));
      if (typeof d.last_updated_at === "number") atualizado = d.last_updated_at;
    }
    if (!linhas.length) throw new Error("resposta sem preço");
    return {
      reply: ["Cotação agora (fonte: CoinGecko, atualizado " +
        (atualizado ? fmtQuando(atualizado * 1000) : "agora") + "):",
        ...linhas,
        "Isso é preço de mercado, não recomendação nem sinal.",
        "",
        "Próximo passo: quer que eu transforme isso num post? Manda /legenda com o tema."].join("\n"),
      provider: "coingecko", fonte: "CoinGecko",
    };
  } catch (e) {
    erroCoinGecko = erroCurto(e); // CoinGecko grátis dá 429 fácil: cai pro plano B
  }
  const errosFallback = [];
  for (const [nomeFonte, fn] of [["Kraken", cotacaoKraken], ["Coinbase", cotacaoCoinbase], ["Binance", cotacaoBinance]]) {
    try { return await fn(escolhidas, fetchImpl, timeoutMs); }
    catch (e) { errosFallback.push(nomeFonte + ": " + String((e && e.message) || e).slice(0, 120)); }
  }
  try { throw new Error(errosFallback.join("; ")); } catch (e) {
    return {
      reply: "Não consegui buscar a cotação agora (CoinGecko: " + erroCoinGecko +
        "; plano B " + String((e && e.message) || e).slice(0, 200) + "). Não vou inventar número, Christian.\n\n" +
        "Próximo passo: tenta /cotacao de novo em instantes; se repetir, confere direto na Kraken/Coinbase antes de postar qualquer preço.",
      provider: "indisponivel", fonte: "CoinGecko/Kraken/Coinbase/Binance/AwesomeAPI", indisponivel: true,
    };
  }
}

const MEDO_TRAD = {
  "extreme fear": "Medo Extremo", fear: "Medo", neutral: "Neutro",
  greed: "Ganância", "extreme greed": "Ganância Extrema",
};

async function comandoMedo(fetchImpl, timeoutMs) {
  try {
    const data = await fetchJson("https://api.alternative.me/fng/?limit=1", fetchImpl, timeoutMs);
    const item = data && Array.isArray(data.data) && data.data[0];
    const valor = item && Number(item.value);
    if (!item || !Number.isFinite(valor)) throw new Error("resposta sem índice");
    const classe = (Object.hasOwn(MEDO_TRAD, norm(item.value_classification))
      ? MEDO_TRAD[norm(item.value_classification)] : "") ||
      String(item.value_classification || "").slice(0, 40);
    const quando = Number(item.timestamp)
      ? new Intl.DateTimeFormat("pt-BR", {
          timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "numeric",
        }).format(new Date(Number(item.timestamp) * 1000))
      : "hoje";
    return {
      reply: ["Índice Medo e Ganância: " + valor + "/100 — " + classe + " (fonte: alternative.me, " + quando + ").",
        "Leitura rápida: perto de 0 o mercado está com medo; perto de 100, ganancioso. " +
        "É termômetro de sentimento, não sinal de compra/venda.",
        "",
        "Próximo passo: manda /legenda medo e ganância " + valor + " que eu monto o post trilíngue com esse número."].join("\n"),
      provider: "alternative.me", fonte: "alternative.me",
    };
  } catch {
    return {
      reply: "Não consegui buscar o índice Medo e Ganância agora (alternative.me não respondeu). " +
        "Não vou chutar número, Christian.\n\n" +
        "Próximo passo: tenta /medo de novo em instantes antes de usar o índice em qualquer post.",
      provider: "alternative.me", fonte: "alternative.me", indisponivel: true,
    };
  }
}

// --- Infra mantida: CORS, código de acesso, rate limit ---
function allowedOrigins(env) {
  return String(env.ALLOWED_ORIGINS || DEFAULT_ORIGINS)
    .split(",").map((s) => s.trim()).filter(Boolean);
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const ok = allowedOrigins(env).includes(origin);
  const h = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, x-access-code",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
  if (ok) h["Access-Control-Allow-Origin"] = origin;
  return { headers: h, ok, origin };
}

function json(body, status, cors) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      ...cors.headers,
    },
  });
}

// Comparação sem vazar por tempo (hash dos dois lados, tamanho fixo).
async function codeMatches(given, expected) {
  if (!given || !expected) return false;
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(String(given))),
    crypto.subtle.digest("SHA-256", enc.encode(String(expected))),
  ]);
  const va = new Uint8Array(a), vb = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < va.length; i++) diff |= va[i] ^ vb[i];
  return diff === 0;
}

async function rateLimited(request, env, kind = "use", limit = RATE_LIMIT) {
  const ip = request.headers.get("CF-Connecting-IP") || "sem-ip";
  const now = Date.now();
  if (env.RATE_KV) {
    const key = "rl:" + kind + ":" + ip;
    const raw = await env.RATE_KV.get(key);
    const rec = raw ? JSON.parse(raw) : { start: now, count: 0 };
    if (now - rec.start > RATE_WINDOW_MS) { rec.start = now; rec.count = 0; }
    rec.count += 1;
    await env.RATE_KV.put(key, JSON.stringify(rec), { expirationTtl: 3600 });
    return rec.count > limit;
  }
  const memKey = kind + ":" + ip;
  let rec = buckets.get(memKey);
  if (!rec || now - rec.start > RATE_WINDOW_MS) {
    rec = { start: now, count: 0 };
    buckets.set(memKey, rec);
  }
  rec.count += 1;
  if (buckets.size > 5000) buckets.clear(); // teto de memória do isolate
  return rec.count > limit;
}

// Roteamento: rápido/simples -> Groq; copy/estratégia/longo -> Gemini.
// Falhou um, tenta o outro. Modelo configurável por variável (não é segredo).
function providerOrder(message, env) {
  const groq = {
    name: "groq",
    key: env.GROQ_API_KEY,
    url: "https://api.groq.com/openai/v1/chat/completions",
    model: env.GROQ_MODEL || "openai/gpt-oss-120b",
  };
  const gemini = {
    name: "gemini",
    key: env.GEMINI_API_KEY,
    url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    model: env.GEMINI_MODEL || "gemma-4-31b-it",
  };
  const complex = /(roteiro|legenda|copy|gancho|estratégia|estrategia|plano|carrossel|tradu|funil|oferta|vender|marketing)/i
    .test(message) || message.length > 400;
  return (complex ? [gemini, groq] : [groq, gemini]).filter((p) => p.key);
}

async function callProvider(p, messages, fetchImpl) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetchImpl(p.url, {
      method: "POST",
      signal: ctrl.signal,
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + p.key,
      },
      body: JSON.stringify({
        model: p.model,
        messages,
        max_tokens: MAX_TOKENS,
        temperature: 0.7,
      }),
    });
    if (!res.ok) throw new Error(p.name + " HTTP " + res.status);
    const data = await res.json();
    const text = data && data.choices && data.choices[0] &&
      data.choices[0].message && data.choices[0].message.content;
    if (!text) throw new Error(p.name + " resposta vazia");
    return String(text).trim();
  } finally {
    clearTimeout(timer);
  }
}


// --- Porteiro de preço (saída da IA) ---
// Tabela oficial fechada: qualquer valor em contexto de produto fora dela é
// invenção (ex.: VIP Portugal €7,99, Angola Kz, curso R$208,80, R$19,90 sem
// taxa) e a resposta é barrada. Valor fora de contexto de produto (CPA,
// orçamento de teste, cotação citada) passa — porteiro não é censura de número.
const PRECOS_OFICIAIS = [20.89, 30.89, 5.98, 47.99];
const CONTEXTO_PRODUTO =
  /\b(vip|curso|fundador|mensalidade|assinatura|cakto|happy nation|aulas?)\b|\/m[êe]s|por m[êe]s/i;

export function porteiroPreco(reply) {
  const violacoes = [];
  for (const linha of String(reply || "").split("\n")) {
    const produto = CONTEXTO_PRODUTO.test(linha);
    // Moeda antes (R$20,89 / €7,99) ou depois do valor (7.500 Kz).
    for (const m of linha.matchAll(/(R\$|US\$|€|Kz)\s?(\d{1,3}(?:\.\d{3})*(?:,\d{1,2})?|\d+(?:,\d{1,2})?)|(\d{1,3}(?:\.\d{3})*(?:,\d{1,2})?|\d+(?:,\d{1,2})?)\s?(Kz|€)\b/g)) {
      const moeda = m[1] || m[4];
      const valor = Number((m[2] || m[3]).replace(/\./g, "").replace(",", "."));
      if (!Number.isFinite(valor)) continue;
      // Não existe produto oficial em euro/kwanza: qualquer valor é invenção.
      if (moeda === "€" || moeda === "Kz") { violacoes.push(m[0]); continue; }
      if (!produto) continue;
      if (!PRECOS_OFICIAIS.some((oficial) => Math.abs(oficial - valor) < 0.005)) {
        violacoes.push(m[0]);
      }
    }
  }
  return { ok: violacoes.length === 0, violacoes };
}

// Garante o fechamento acionável mesmo se o modelo esquecer.
function comProximoPasso(reply) {
  if (/pr[óo]ximo passo\s*:/i.test(reply)) return reply;
  return reply + "\n\nPróximo passo: me diz se quer isso ajustado (tom, tamanho ou trilíngue) ou já deixo pronto pra você aprovar e postar.";
}

export async function handle(request, env, fetchImpl = fetch, now = new Date()) {
  const cors = corsHeaders(request, env);
  const url = new URL(request.url);

  if (request.method === "OPTIONS") {
    return new Response(null, { status: cors.ok ? 204 : 403, headers: cors.headers });
  }
  // Origem fora da lista: nem health responde com CORS (navegador bloqueia).
  if (cors.origin && !cors.ok) {
    return json({ error: "origem não autorizada" }, 403, cors);
  }

  if (url.pathname === "/health" && request.method === "GET") {
    return json({
      ok: true,
      servico: "chat-escritorio-bombom",
      versao: 2, agentes: AGENTES.length,
      comandos: COMANDOS,
      configurado: Boolean(env.CHAT_ACCESS_CODE &&
        (env.GEMINI_API_KEY || env.GROQ_API_KEY)),
      provedores: { gemini: Boolean(env.GEMINI_API_KEY), groq: Boolean(env.GROQ_API_KEY) },
    }, 200, cors);
  }

  if (url.pathname !== "/chat" || request.method !== "POST") {
    return json({ error: "rota não encontrada" }, 404, cors);
  }

  // Fail closed: sem código de acesso configurado, ninguém usa a cota.
  if (!env.CHAT_ACCESS_CODE) {
    return json({ error: "chat aguardando ligar: falta o código de acesso no Worker" }, 503, cors);
  }
  if (!(await codeMatches(request.headers.get("x-access-code"), env.CHAT_ACCESS_CODE))) {
    // Tentativa errada também conta: sem isso dava pra testar código sem
    // limite (o limite de uso só contava depois de acertar).
    if (await rateLimited(request, env, "auth", 20)) {
      return json({ error: "muitas tentativas erradas, espera um pouco" }, 429, cors);
    }
    return json({ error: "código de acesso errado" }, 401, cors);
  }
  if (await rateLimited(request, env)) {
    return json({ error: "limite de pedidos por hora atingido, tenta daqui a pouco" }, 429, cors);
  }

  if (Number(request.headers.get("Content-Length") || 0) > 64 * 1024) {
    return json({ error: "pedido grande demais" }, 413, cors);
  }
  let body;
  try {
    const raw = await request.text();
    if (raw.length > 64 * 1024) return json({ error: "pedido grande demais" }, 413, cors);
    body = JSON.parse(raw);
  } catch {
    return json({ error: "pedido inválido" }, 400, cors);
  }
  const message = String((body && body.message) || "").trim();
  if (!message) return json({ error: "manda o pedido primeiro" }, 400, cors);
  if (message.length > MAX_MESSAGE) {
    return json({ error: "pedido muito longo (máx. " + MAX_MESSAGE + " caracteres)" }, 413, cors);
  }

  const apiTimeout = Math.min(10000, Math.max(100, Number(env.API_TIMEOUT_MS) || API_TIMEOUT_MS));
  const cmd = parseCommand(message);

  // Comandos determinísticos: respondem sem gastar cota de IA.
  if (cmd) {
    if (cmd.nome === "/ajuda") {
      return json({ reply: textoAjuda(), provider: "comando", comando: cmd.nome }, 200, cors);
    }
    if (cmd.nome === "/preco") {
      return json({ reply: textoPreco(now), provider: "comando", comando: cmd.nome }, 200, cors);
    }
    if (cmd.nome === "/cotacao") {
      const r = await comandoCotacao(cmd.arg, fetchImpl, apiTimeout);
      return json({ ...r, comando: cmd.nome }, 200, cors);
    }
    if (cmd.nome === "/medo") {
      const r = await comandoMedo(fetchImpl, apiTimeout);
      return json({ ...r, comando: cmd.nome }, 200, cors);
    }
    if (["/trafego", "/ideia", "/prompt", "/gancho", "/roteiro", "/legenda", "/plano"].includes(cmd.nome) && !cmd.arg) {
      return json({
        reply: "Manda o tema junto, Christian. Exemplo: " + cmd.nome + " " +
          (cmd.nome === "/plano" ? "encher o VIP de fundadores" : "bitcoin caiu hoje") +
          "\n\nPróximo passo: reenvia o comando com o tema que eu entrego pronto.",
        provider: "comando", comando: cmd.nome,
      }, 200, cors);
    }
    if (!COMANDOS.includes(cmd.nome)) {
      return json({
        reply: "Esse comando eu não conheço, Christian. Os que funcionam: " + COMANDOS.join(" ") +
          "\n\nPróximo passo: manda /ajuda pra ver o que cada um faz.",
        provider: "comando", comando: cmd.nome,
      }, 200, cors);
    }
  }

  // Pedido pra IA (comando estruturado ou conversa normal).
  const userContent = cmd ? instrucaoComando(cmd.nome, cmd.arg) : message;
  const messages = [{ role: "system", content: systemPrompt(now) }];
  const especialista = specialistFor(body.sector, body.agent, message, body.agent_n);
  if (especialista) messages.push({ role: "system", content: especialista });
  for (const h of sanitizeHistory(body.history, message)) messages.push(h);
  messages.push({ role: "user", content: userContent });

  const providers = providerOrder(userContent, env);
  if (!providers.length) {
    return json({ error: "chat aguardando ligar: nenhuma chave de IA no Worker" }, 503, cors);
  }
  let lastError = "";
  let barradoPeloPorteiro = false;
  for (const p of providers) {
    try {
      const bruto = await callProvider(p, messages, fetchImpl);
      const porteiro = porteiroPreco(bruto);
      if (!porteiro.ok) {
        // Preço inventado não sai: tenta a outra cabeça antes de desistir.
        barradoPeloPorteiro = true;
        lastError = "porteiro de preço barrou valor fora da tabela oficial (" +
          porteiro.violacoes.join(", ") + ")";
        continue;
      }
      const reply = comProximoPasso(bruto);
      return json({ reply, provider: p.name, model: p.model, comando: cmd ? cmd.nome : null }, 200, cors);
    } catch (e) {
      lastError = String(e && e.message || e); // sem chave, sem corpo da resposta
    }
  }
  if (barradoPeloPorteiro) {
    // As duas cabeças inventaram preço: sai só a tabela oficial, sem o chute.
    return json({
      reply: "Segurei a resposta dos agentes porque ela citava preço fora da tabela oficial, Christian.\n\n" +
        textoPreco(now),
      provider: "porteiro", comando: cmd ? cmd.nome : null, bloqueado: true,
    }, 200, cors);
  }
  return json({
    error: "os agentes grátis não responderam agora (" + lastError + "). Tenta de novo em instantes.",
  }, 502, cors);
}

export default {
  fetch(request, env) {
    return handle(request, env);
  },
};
