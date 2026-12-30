# Lista Tony — testes skill uso real 28/12/2026 (85 agentes, deduplicado)

> **⚠️ PLACAR DE HOJE (29/12/2026): 82 PASSOU / 0 FALHOU / 3 SEM PROVA = 85**
> (Ítalo 71, Omar 80, Hugo 83 — reteste em `RETESTE-71-80-83.md`, rode
> `python3 reteste_71_80_83.py`, 8/8 OK; não auto-aprovado, só muda após o
> Tony fiscalizar). **Esta lista abaixo é a consolidação histórica de 28/12
> (60/11/14, antes das correções/retestes) — não é o placar atual.**

**Contagem única (1 veredito por agente): 60 PASSOU / 11 FALHOU / 14 SEM PROVA = 85 agentes. Faltaram: nenhum — 1 a 85 todos testados.**

Total de testes nas 4 frentes: 105 (vende 33: 23P/5F/5S; protege 24: 17P/2F/5S; 60-85 26: 18P/4F/4S, identidade 26/26; resto-3sem 22: 18P/0F/4S). Duplicados deduplicados: 19 agentes com 2+ testes.

**Regra conservadora:** agente só PASSOU se todos os testes passaram; se algum FALHOU, final = FALHOU; se nenhum falhou mas algum ficou SEM PROVA, final = SEM PROVA. Todos os testes estão registrados abaixo — o final não apaga o teste divergente.

Felipe 25, Priscila 46 e Otto 47: PASSOU com fonte real na frente resto-3sem. Priscila final = SEM PROVA porque a frente vende deu SEM_PROVA para ela. Provas dos três aplicadas nas fichas locais; auditor 82/3 → 85/0 EXECUTOR_COM_PROVA (isso é prova na ficha, não venda ao vivo).

## Bugs corrigidos nas frentes
- Lúcia 61 — promessa absoluta trava sempre em lucia_caca_alucinacao.py (antes 'lucro garantido'/'sempre sobe' com fonte formal passava); depois Lúcia OK 13/13 + foto_velha.
- Sara 48 — convite literal fora do código/docs (via TELEGRAM_GRUPO_URL, sem env botão some) e preço dinâmico por data BRT (R$20,89 até 28/12 23h59, R$30,89 em 29/12); varredura pós-correção convite=0/bot_token=0, testes suporte 7/7. Valor do convite não exposto aqui.
- Sofia 42 — tradução ES/EN da manchete do radar sem mudar número/fonte, rotulada 'tradução minha, conferir antes de postar'.
- Beatriz 10 — critério de veredito explicitado na entrega (PASSOU=entrega+critério ok; FALHOU=critério reprovou; SEM_PROVA=sem fonte ao vivo).
- Justo 70 — critério jurídico explicitado (risco/CVM/sem sinal/sem promessa/prazo/total/trilíngue); checklist da frente 60-85 passou, mas a frente protege reprovou a copy — veredito final conservador segue FALHOU, critério corrigido não apaga a falha aberta.

## Falhas abertas (dono corrigir, não maquiar)
- UTM — Paulo 7: 0/42 posts da fila com utm_ na legenda; Ubiratan 40: 0/9 links da landing com utm_. Correção proposta, não publicada (link de checkout não alterado sem OK).
- Camila 36 calendário — arquivo cobre só dez/jan em nomes de mês (menções 2027=6) vs mandato todo 2027/131 datas: incompleto.
- Caetano 44 link — landing tem 3 checkouts distintos, 2 no CAKTO-LINKS.md, 1 divergente a reconciliar antes de reusar (link não reproduzido aqui além do registro da frente).
- Diego 17 radar divergência — radar-noticias.md diz fontes 6/6 às 20:21 BRT, relatório 20h35 diz 5/6 (CoinDesk 429): reconferir antes de publicar notícia com base nele.
- Clara 43 / Justo 70 copy educação — peças fundadores finais citam risco (17x) mas 'educação'/'sem sinais'=0 e #publi=0: corrigir copy antes de reusar.
- Ítalo 71 publi — peça comercial própria sem #publi/divulgação explícita na legenda; conta restrita, nada forçado — decisão Jarvis/Christian.
- Yuri 72 CVM — texto fundadores YouTube sem menção CVM (risco e total ok, landing ignorada ausente).
- Omar 80 / Hugo 83 storyboard — Omar: 1 de 13 falas >14 palavras (22) a encurtar; Hugo: título da capa Ep.1 com 6 tokens vs critério 3 palavras, capa v2 é a válida.

## Item a item (agente · skill · tarefa · entrega · veredito · prova)

### 1 Jarvis — FINAL: PASSOU
- [protege] **PASSOU** · skill `multiagent_orchestration_38 + proof_before_done_testing` · tarefa: Conferir coorte Frente B no estado.json: donos únicos, skills definidas · entrega: 01-jarvis.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/01-jarvis.md` · registro: coorte=24 agentes (Diretoria+Jurídico+Clara43+Sara48+Nilo66), números únicos=24; estado atualizado_em=2026-12-28T20:38:06-03:00, agentes total=85; auditar_skills_agentes.py (sem --aplicar): agentes=85 unicas=117 definidas=117 so_nome=0; vereditos 82 com prova / 3 sem prova

### 2 Vicente — FINAL: PASSOU
- [protege] **PASSOU** · skill `ciberseguranca_defensiva + anomaly_detection_ops` · tarefa: Rodar vicente_vigia.py --json (só leitura + heartbeat) · entrega: 02-vicente.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/02-vicente.md` · registro: rodada=2026-12-28T20:45:12-03:00 contagem={'critico': 1, 'alto': 3, 'medio': 7, 'info': 12} total=23 exit=2 (crítico presente, vigia alertou — não fingiu ok); crítico: agendados pendentes=6 aguardando_aprovacao=5; altos: 3/85 sem prova, reels 2026-12-27 scheduled vencido, GA4_ID vazio; heartbeat age

### 3 Otávio — FINAL: PASSOU
- [protege] **PASSOU** · skill `external_ai_plan_validation + metrics_to_decision` · tarefa: Recontar entregas-registro e confrontar com relatório 20h35 · entrega: 03-otavio.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/03-otavio.md` · registro: entregas-registro itens=27 status={'entregue_com_prova': 22, 'falhou': 2, 'incerto': 3}; relatório diz prova 82/3 e skills 117/0 — auditoria local confirma 82/3 e 117/117 definidas; divergência registrada: relatório radar 5/6 (CoinDesk 429) x radar-noticias.json 20h21 BRT 6/6 — não reconciliar sem r

### 4 Rui — FINAL: PASSOU
- [protege] **PASSOU** · skill `rss_news_ranking_pipeline + fact_check_and_single_tap` · tarefa: Conferir frescura/dedup do radar existente + funções offline (sem rede nova: CoinDesk deu 429 na rodada) · entrega: 04-rui.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/04-rui.md` · registro: radar gerado_em=2026-12-28T23:21:53.686740+00:00 idade=0.42h status=OK pauta=10 fontes_ok=6/6; slugs duplicados=0; offline={'safe_link_https': True, 'safe_link_js': True, 'parse_date_ok': True}

### 5 Marcos — FINAL: PASSOU
- [vende] **PASSOU** · skill `cakto_funnel_monetization` · tarefa: Conferir preços/links da landing VIP contra decisão fundadores (R$20,89 até 28/12 23h59; R$30,89 em 29/12) · entrega: preços na landing: Counter(); links checkout distintos: ['https://pay.cakto.com.br/38et8bj_1515570', 'https://pay.cakto.com.br/js5fmbk_1515560', 'https://pay.cakto.com.br/sxhtdmj_1518787']; Ação datada: virada manual 29/12 exige prova do R$30,89 total ANTES da peça 12h52; sem prova, não publica (não executado aqui). · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-05-marcos.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-05-marcos.md

### 6 Léo — FINAL: PASSOU
- [vende] **PASSOU** · skill `esp_distribuicao_estoque_existente_loops` · tarefa: Inventariar estoque reaproveitável da fila única por status/formato · entrega: fila-unica: 59 peças; status={'publicado': 17, 'pauta': 12, 'pronto': 22, 'aprovado': 8}; formato={'feed': 42, 'reels': 15, 'video': 1, 'pacote': 1}; prontas p/ loop sem produzir novo: 22 · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-06-leo.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-06-leo.md

### 7 Paulo — FINAL: FALHOU
- [vende] **FALHOU** · skill `esp_atribuicao_utm_link_por_peca_canal` · tarefa: Auditar UTM nas legendas da fila IG (atribuição por peça) · entrega: posts fila=42; com utm_ na caption_ig=0; Sem UTM = clique/venda sem origem por peça. Correção proposta (não publicada): utm_source=instagram&utm_medium=organic&utm_campaign=<id-do-post> no link da bio/landing. · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-07-paulo.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-07-paulo.md

### 8 Bruno — FINAL: PASSOU
- [vende] **PASSOU** · skill `youtube_seo_growth` · tarefa: Inventariar longos locais e títulos de arquivo p/ SEO (sem Studio, sem inventar view) · entrega: mp4 longos locais=53: ['longo-01-opcoes-binarias-riscos.mp4', 'longo-02-conta-demo-treino.mp4', 'longo-03-erros-que-quebram-iniciante.mp4', 'longo-04-backtest-testar-antes.mp4', 'longo-04-cripto-imposto-de-renda.mp4', 'longo-05-golpes-cripto-brasil.mp4', 'longo-05-horarios-mercado-volatilidade.mp4', 'longo-06-analise-grafica-iniciantes.mp4']; Sem dado de CTR/view local nesta fonte: não afirmo performance. · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-08-bruno.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-08-bruno.md

### 9 Rafael — FINAL: PASSOU
- [vende] **PASSOU** · skill `hooks_copy_trilingue` · tarefa: Conferir trilíngue completo nos posts ready da fila · entrega: ready=17; PT+ES+EN completos=17; faltando=[] · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-09-rafael.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-09-rafael.md

### 10 Beatriz — FINAL: PASSOU
- [vende] **PASSOU** · skill `adhd_accessible_execution_ux` · tarefa: Auditar acessibilidade/marca da landing: alt em imagens, nome da marca, tamanho de fonte base · entrega: imgs=0 com alt=0; menções Happy Nation=6; Bombom=0; font-size declarados=[] · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-10-beatriz.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-10-beatriz.md

### 11 Thiago — FINAL: PASSOU
- [vende] **PASSOU** · skill `cakto_funnel_monetization` · tarefa: Mapear funil bio→landing→checkout com fontes locais · entrega: BIO-CTA: 2317 bytes, aplicado/verificado em 21/12 segundo o arquivo (não reconferido ao vivo aqui); landing→checkout: 9 links, 3 produtos distintos; nenhum link p/ sinaismilionarios.shop: True · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-11-thiago.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-11-thiago.md

### 12 Carla — FINAL: PASSOU
- [vende] **PASSOU** · skill `esp_cro_hipotese_evidencia_uma_variavel` · tarefa: Formular 1 hipótese CRO de 1 variável a partir da landing (sem testar ao vivo, sem gastar) · entrega: evidência local: 'total' aparece 11x; preços []; Hipótese (1 variável): deixar 'R$30,89 total/mês, com taxa incluída' como único preço do VIP após 29/12 aumenta clique p/ checkout vs. mostrar fundadores vencido. Métrica: cliques bio→checkout (sem dado atual = sem conclusão). · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-12-carla.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-12-carla.md

### 13 Fernanda — FINAL: PASSOU
- [vende] **PASSOU** · skill `scheduled_content_queue_recovery` · tarefa: Recuperar estado da fila IG: status, bloqueados e próximo ready · entrega: fila=42 status={'published': 11, 'blocked': 13, 'scheduled': 1, 'ready': 17}; bloqueados: [('2026-12-09', 'Preencher o bloco [ATUALIZAÇÃO] à noite com a decisão real, '), ('2026-12-11', 'Guardado pelo plano de recuperação 15/12: post datado (seman'), ('2026-12-12', 'Reserva pelo plano de recuperação 15/12: curva elíptica (eve'), ('2026-12-13', 'Guardado pelo plano de recuperação 15/12: Domingo de comunid'), ('2026-12-14', 'Guardado pelo plano de recuperação 15/12: balanço da semana '), ('2026-12-18', 'Preencher na manhã de 18/12: notícia real do dia com fonte e')]; próximos ready: [('2026-12-2 · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-13-fernanda.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-13-fernanda.md

### 14 Lucas — FINAL: PASSOU
- [vende] **PASSOU** · skill `hooks_copy_trilingue` · tarefa: Validar próximo post ready ≥29/12: caption_ig ≤2200, CTA/pergunta presente · entrega: próximo: 2026-12-29 NFTs: o que são, além do hype; caption_ig=2188 chars; CTA=Comentar o que quer saber sobre NFTs; a melhor pergunta vira a parte 2. · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-14-lucas.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-14-lucas.md

### 15 Nádia — FINAL: PASSOU
- [vende] **PASSOU** · skill `esp_global_localizacao_cultural_pt_es_en` · tarefa: Buscar localização real p/ Angola nas peças da fila · entrega: peças citando Angola: 2 ['2026-12-25', '2027-01-04']; Se zero, skill não exercida p/ Angola; não invento audiência local. · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-15-nadia.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-15-nadia.md

### 16 Inês — FINAL: PASSOU
- [vende] **PASSOU** · skill `esp_global_localizacao_cultural_pt_es_en` · tarefa: Buscar localização real p/ Portugal nas peças da fila · entrega: peças citando Portugal: 2 ['2026-12-25', '2027-01-04']; Se zero, skill não exercida p/ Portugal; não invento audiência local. · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-16-ines.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-16-ines.md

### 17 Diego — FINAL: FALHOU
- [vende] **FALHOU** · skill `noticias_urgentes_crypto_br` · tarefa: Conferir radar de notícias local (frescura/fontes) contra relatório 20h35 · entrega: radar-noticias.md: Status: **OK** · fontes OK 6/6 · janela 12h; Relatório 28/12 20h35 diz Radar 5/6 (CoinDesk 429); arquivo diz 6/6 às 20:21 BRT. Divergência real registrada — não publicar notícia com base sem reconferir fonte/data. · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-17-diego.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-17-diego.md

### 18 Caio — FINAL: PASSOU
- [vende] **PASSOU** · skill `reels_roteiro_retencao` · tarefa: Inventariar Reels da fila única e status p/ roteiro/retenção · entrega: reels fila=15 status={'aprovado': 4, 'publicado': 11}; títulos=['short-20.mp4', 'short-22.mp4', 'short-23.mp4', 'short-24.mp4', 'reels publicado 2026-12-08'] · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-18-caio.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-18-caio.md

### 19 Gabriel — FINAL: PASSOU
- [vende] **PASSOU** · skill `youtube_seo_growth` · tarefa: Inventariar longos+thumbs locais do YouTube (sem Studio) · entrega: longos mp4=53; thumbs=['thumb-01-bollinger.jpg', 'thumb-02-conta.jpg', 'thumb-03-risco.jpg']; Agendados/IDs do Studio: sem prova nesta fonte local. · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-19-gabriel.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-19-gabriel.md

### 20 Mariana — FINAL: PASSOU
- [vende] **PASSOU** · skill `carrossel_design_dados` · tarefa: Conferir arte existente p/ cada post ready · entrega: artes na pasta=42; ready sem arte=[] · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-20-mariana.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-20-mariana.md

### 21 Igor — FINAL: PASSOU
- [vende] **PASSOU** · skill `carrossel_design_dados` · tarefa: Auditar cobertura de arte da fila inteira (prompt/imagem) · entrega: posts=42; ready sem arte=0; artes órfãs/sem post ready=25 (contagem bruta, sem julgar qualidade visual) · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-21-igor.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-21-igor.md

### 22 Ruan — FINAL: PASSOU
- [vende] **PASSOU** · skill `shopee_affiliate_video_sales` · tarefa: Inventariar criativos Shopee locais (só rede Shopee, sem publicar) · entrega: arquivos vídeos/criativos=16: ['01-organizacao-setup.mp4', '02-limpeza-casa.mp4', '03-cozinha-pratica.mp4', '04-iluminacao-led.mp4', '05-celular-acessorio.mp4', '06-organizacao-casa.mp4', '01-chave-catraca-46-pecas.mp4', '02-creatina-dark-lab-300g.mp4', '03-mini-processador-sem-fio.mp4', '04-chinelo-nuvem-masculino.mp4'] · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-22-ruan.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-22-ruan.md

### 23 Juliana — FINAL: PASSOU
- [vende] **PASSOU** · skill `comunidade_telegram_engajamento` · tarefa: Inventariar cards/peças Telegram locais p/ comunidade · entrega: cards png=20: ['card-bastidor-christian-1080x1080.png', 'card-boas-vindas-1080x1080.png', 'card-cotacao-1080x1080.png', 'card-cotacao-1080x1350.png', 'card-desafio-demo-1080x1080.png', 'card-enquete-dia-1080x1080.png', 'card-faq-grupo-1080x1080.png', 'card-fundadores-v2-a.png']; Nada enviado ao grupo nesta tarefa. · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-23-juliana.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-23-juliana.md

### 24 André — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `data_accounting_reconciliation` · tarefa: Contar agentes por setor e veredito no cadastro local · entrega: 24-andré.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/24-andré.md` · registro: estado.json lido e contado neste script (executar_frente_d.py)

### 25 Felipe — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `metrics_to_decision` · tarefa: Dataset de concorrentes Telegram cripto BR com fonte+data e gap vs nossa oferta · entrega: 25-felipe.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/25-felipe.md` · registro: busca publica 28/12/2026, URLs e datas citadas acima; precos ausentes marcados SEM_DADO

### 26 Renata — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `funnel_math_unit_economics` · tarefa: Taxa clique-bio/seguidores com metrica local datada · entrega: 26-renata.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/26-renata.md` · registro: metricas_conhecidas em estado.json

### 27 Sérgio — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `data_accounting_reconciliation` · tarefa: Contar citacoes de preco na agencia (risco preco velho) · entrega: 27-sérgio.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/27-sérgio.md` · registro: grep contagem neste script

### 28 Tânia — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `fact_check_and_single_tap` · tarefa: Conferir SKILL.md real das skills dos 22 agentes da Frente D · entrega: 28-tânia.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/28-tânia.md` · registro: os.path.exists em ~/workspace/custom-skills/*/SKILL.md

### 29 Robson — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `github_actions_debug_free` · tarefa: Compilar todos os .py da agencia (sintaxe) · entrega: 29-robson.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/29-robson.md` · registro: py_compile neste script

### 30 Alice — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `rss_news_ranking_pipeline` · tarefa: Ler radar-noticias.json: fontes, status, pauta · entrega: 30-alice.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/30-alice.md` · registro: radar-noticias.json

### 31 Heitor — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `multiagent_orchestration_38` · tarefa: Auditar entregas-registro.json · entrega: 31-heitor.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/31-heitor.md` · registro: entregas-registro.json

### 32 Davi — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `proof_before_done_testing` · tarefa: Inventario suporte-automatico (sem rodar bot) · entrega: 32-davi.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/32-davi.md` · registro: listdir local

### 33 Gael — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `esp_global_localizacao_cultural_pt_es_en` · tarefa: Mapa global da pauta do radar por fonte · entrega: 33-gael.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/33-gael.md` · registro: radar-noticias.json

### 34 Enzo — FINAL: PASSOU
- [vende] **PASSOU** · skill `tts_video_pipeline_ffmpeg` · tarefa: Ler estado local dos Reels (sem renderizar/publicar) · entrega: reels_state.json chaves=['published', 'scheduled', 'incerto_conferir_app']; resumo={'published': {'2026-12-08': '18124001987062437', '2026-12-09': '17962893132017855', '2026-12-10': '18146095930536390', '2026-12-11': '18100372931689399', '2026-12-12': '18065060315796427', '2026-12-13': '17889069297628172', '2026-12-15': '18024111515970368', '2026-12-17': '18095444468306663', '2026 · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-34-enzo.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-34-enzo.md

### 35 Pietro — FINAL: PASSOU
- [vende] **PASSOU** · skill `persona_voz_christian` · tarefa: Medir voz em 1ª pessoa nas legendas ready (proxy simples, declarado) · entrega: ready com eu/meu/a gente: 6/17 (proxy lexical, não prova de voz aprovada) · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-35-pietro.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-35-pietro.md

### 36 Camila — FINAL: FALHOU
- [vende] **FALHOU** · skill `sazonalidade_conteudo_2027` · tarefa: Auditar calendário Camila: cobertura de meses/2027 vs mandato (131 datas, todo 2027) · entrega: calendário=2902 bytes; menções 2027=6; meses citados=['janeiro', 'maio', 'dezembro']; Mandato é todo 2027; arquivo cobre só dez/jan em nomes de mês = entrega incompleta, sem maquiagem. · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-36-camila.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-36-camila.md

### 37 Breno — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `offer_validation_presell` · tarefa: Hipotese de demanda a partir de metrica real (rotulada hipotese) · entrega: 37-breno.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/37-breno.md` · registro: metricas_conhecidas; hipotese rotulada

### 38 Pablo — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `metrics_to_decision` · tarefa: Tabela unica de metricas conhecidas com data/fonte · entrega: 38-pablo.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/38-pablo.md` · registro: estado.json metricas_conhecidas

### 39 Sandro — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `anomaly_detection_ops` · tarefa: Sentinela: preco velho na landing-vip local · entrega: 39-sandro.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/39-sandro.md` · registro: leitura landing-vip local

### 40 Ubiratan — FINAL: FALHOU
- [vende] **FALHOU** · skill `esp_atribuicao_utm_link_por_peca_canal` · tarefa: Auditar UTM nos links de checkout da landing · entrega: links landing=9; com utm_=0; Sem UTM, venda Cakto não volta p/ peça/canal. Não alterei link de checkout sem OK (risco quebrar pagamento). · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-40-ubiratan.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-40-ubiratan.md

### 41 Vitor — FINAL: PASSOU
- [vende] **PASSOU** · skill `reels_roteiro_retencao` · tarefa: Inventariar cortes/shorts locais prontos · entrega: mp4 cortes=29: ['OOXsji0PCHM.mp4', 'RduSlYMHlFY.mp4', 'SRStA7Aiztk.mp4', '_nFzCLkyQ3M.mp4', 'corte-01-lta-ltb.mp4', 'corte-02-bollinger.mp4', 'corte-03-poder-de-compra.mp4', 'corte-04-tres-tempos.mp4'] · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-41-vitor.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-41-vitor.md

### 42 Sofia — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `hooks_copy_trilingue` · tarefa: Mini ES/EN da manchete top do radar (traducao propria rotulada) · entrega: 42-sofia.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/42-sofia.md` · registro: radar-noticias.json top1

### 43 Clara — FINAL: FALHOU
- [protege] **FALHOU** · skill `ob_crypto_compliance_br + fact_check_and_single_tap` · tarefa: Checklist compliance das 8 peças fundadores *-final.md (só contagem) · entrega: 43-clara.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/43-clara.md` · registro: lucro garantido=0 sem risco=0 risco=17 convite=0 landing_ignorada=0; preço base 19,90/29,90: 45 linhas, todas com 'total' (Vicente não alertou copy); FALHA de qualidade: 'educação'/'sem sinais'=0 nas peças finais — risco citado, mas natureza educação/sem-sinal não está na peça; corrigir copy antes d

### 44 Caetano — FINAL: FALHOU
- [vende] **FALHOU** · skill `cakto_funnel_monetization` · tarefa: Cruzar links landing × CAKTO-LINKS.md · entrega: landing distintos=3; presentes no CAKTO-LINKS=2; divergentes=['https://pay.cakto.com.br/sxhtdmj_1518787'] · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-44-caetano.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-44-caetano.md

### 45 Valentina — FINAL: PASSOU
- [vende] **PASSOU** · skill `comunidade_telegram_engajamento` · tarefa: Varredura de promessa arriscada na landing VIP · entrega: ocorrências={'lucro garantido': 0, 'sinal': 6, 'sinais': 0, 'garantido': 0, 'risco': 3}; Venda é estudo/comunidade; nunca sinal/lucro garantido. · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-45-valentina.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-45-valentina.md

### 46 Priscila — FINAL: SEM PROVA (2 testes)
- [vende] **SEM PROVA** · skill `partnerships_and_collabs_revenue` · tarefa: Buscar lista real de parceiros/collabs no workspace · entrega: arquivos parceir*/collab*: []; Sem lista real com contato/audiência: não invento parceria nem abordo ninguém sem OK do Christian. (Confirma sem-prova do relatório 20h35.) · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-46-priscila.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-46-priscila.md
- [resto-3sem] **PASSOU** · skill `partnerships_and_collabs_revenue` · tarefa: Lista real de programas de parceria/afiliado publicos + elegibilidade nossa, sem contato · entrega: 46-priscila.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/46-priscila.md` · registro: busca publica 28/12/2026 URLs acima + metricas estado.json

### 47 Otto — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `signal_interpretation_causality` · tarefa: Brief on-chain BTC 28/12 com 2 fontes datadas e limite de interpretacao · entrega: 47-otto.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/47-otto.md` · registro: busca publica 28/12/2026, 3 URLs datadas acima

### 48 Sara — FINAL: PASSOU (2 testes)
- [protege] **PASSOU** · skill `support_that_sells_and_saves + proof_before_done_testing` · tarefa: Testar bot de suporte local (sem enviar nada): testes, preço por data, convite fora do código · entrega: 48-sara.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/48-sara.md` · registro: ANTES: test_bot_suporte 5/5, mas preço R$20,89 fixo (não virava dia 29) e convite literal no código/docs (contagem, valor não exposto); CORREÇÃO: precos()/menu()/textos() por data BRT igual worker.js; convite via TELEGRAM_GRUPO_URL (sem env, botão some); docs com placeholder; DEPOIS: test_bot_suport
- [resto-3sem] **PASSOU** · skill `support_that_sells_and_saves` · tarefa: Conferir base de mensagens de suporte local · entrega: 48-sara.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/48-sara.md` · registro: suporte-automatico/MENSAGENS.md

### 49 Bento — FINAL: PASSOU
- [resto-3sem] **PASSOU** · skill `backup_recovery_no_local_disk` · tarefa: Inventario de backups locais da agencia · entrega: 49-bento.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/49-bento.md` · registro: glob .bak local

### 50 Alex — FINAL: SEM PROVA
- [resto-3sem] **SEM PROVA** · skill `esp_distribuicao_experimento_7dias_escalar_matar` · tarefa: Experimento 7 dias desenhado com criterio (nao rodado) · entrega: 50-alex.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/50-alex.md` · registro: desenho apenas; execucao depende publicacao aprovada

### 51 Dante — FINAL: SEM PROVA
- [resto-3sem] **SEM PROVA** · skill `esp_prompt_claude_xml_contexto` · tarefa: Prompt estruturado pronto p/ Claude (nao enviado: sem navegador nesta frente) · entrega: 51-dante.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/51-dante.md` · registro: prompt escrito; envio nao executado

### 52 Theo — FINAL: SEM PROVA
- [resto-3sem] **SEM PROVA** · skill `esp_prompt_chatgpt_estruturado` · tarefa: Prompt estruturado pronto p/ ChatGPT (nao enviado: sem navegador nesta frente) · entrega: 52-theo.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/52-theo.md` · registro: prompt escrito; envio nao executado

### 53 Luna — FINAL: SEM PROVA
- [resto-3sem] **SEM PROVA** · skill `esp_prompt_gemini_pesquisa_fonte` · tarefa: Prompt estruturado pronto p/ Gemini (nao enviado: sem navegador nesta frente) · entrega: 53-luna.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-resto-3sem/53-luna.md` · registro: prompt escrito; envio nao executado

### 54 Íris — FINAL: PASSOU
- [protege] **PASSOU** · skill `esp_sala_ideias_sintese_sinais` · tarefa: Calcular limiar da Sala de Ideias com sinais reais · entrega: 54-iris.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/54-iris.md` · registro: sinais=0; limiar 30 sinais/5 setores/10 agentes/7 dias NÃO atingido — nenhuma ideia disparada (correto, sem inventar sinal)

### 55 Renato — FINAL: SEM PROVA
- [vende] **SEM PROVA** · skill `esp_trafego_orquestra_4ads` · tarefa: Prontidão 4 Ads no papel: regra R$0 Ads até clique/venda orgânica + fonte local de campanha · entrega: sem conta/campanha/dado ao vivo nesta tarefa; Ads R$0 vigente; landing links=9, UTM=0; Entrega = checklist de bloqueio, não campanha. Skill ao vivo: sem prova (não gastar, não forçar conta restrita Meta). · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-55-renato.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-55-renato.md

### 56 Marina — FINAL: SEM PROVA
- [vende] **SEM PROVA** · skill `esp_meta_ads_manager` · tarefa: Prontidão Meta no papel: regra R$0 Ads até clique/venda orgânica + fonte local de campanha · entrega: sem conta/campanha/dado ao vivo nesta tarefa; Ads R$0 vigente; landing links=9, UTM=0; Entrega = checklist de bloqueio, não campanha. Skill ao vivo: sem prova (não gastar, não forçar conta restrita Meta). · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-56-marina.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-56-marina.md

### 57 Gustavo — FINAL: SEM PROVA
- [vende] **SEM PROVA** · skill `esp_google_search_keywords_leilao` · tarefa: Prontidão Google no papel: regra R$0 Ads até clique/venda orgânica + fonte local de campanha · entrega: sem conta/campanha/dado ao vivo nesta tarefa; Ads R$0 vigente; landing links=9, UTM=0; Entrega = checklist de bloqueio, não campanha. Skill ao vivo: sem prova (não gastar, não forçar conta restrita Meta). · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-57-gustavo.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-57-gustavo.md

### 58 Kaique — FINAL: PASSOU
- [vende] **PASSOU** · skill `esp_tiktok_ads_manager` · tarefa: Conferir regra TikTok=FUTNEX only nos vídeos locais (sem Ads, sem publicar) · entrega: vídeos FUTNEX=12: ['fut-01-tecnico-ou-torcedor.mp4', 'fut-02-escalacao.mp4', 'fut-03-dream-team.mp4', 'fut-04-defesa-ganha.mp4', 'fut-05-substituicao.mp4', 'fut-06-formacao.mp4', 'fut-07-classico.mp4', 'fut-08-base.mp4', 'fut-09-virada.mp4', 'fut-10-treino.mp4', 'fut-11-torcida.mp4', 'fut-12-sonho.mp4']; Nenhum nome de arquivo trade/cripto; conteúdo interno não assistido = limite declarado. · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-58-kaique.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-58-kaique.md

### 59 Karina — FINAL: SEM PROVA
- [vende] **SEM PROVA** · skill `esp_kwai_ads_painel` · tarefa: Prontidão Kwai no papel: regra R$0 Ads até clique/venda orgânica + fonte local de campanha · entrega: sem conta/campanha/dado ao vivo nesta tarefa; Ads R$0 vigente; landing links=9, UTM=0; Entrega = checklist de bloqueio, não campanha. Skill ao vivo: sem prova (não gastar, não forçar conta restrita Meta). · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-59-karina.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-59-karina.md

### 60 Geraldo — FINAL: PASSOU (2 testes)
- [protege] **PASSOU** · skill `proof_before_done_testing + operation_xray_audit` · tarefa: Checklist qualidade do relatório 20h35 (peça existente) · entrega: 60-geraldo.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/60-geraldo.md` · registro: relatório linhas=40; 'sem prova'=6x; preços com total 20,89=1 30,89=1; veredito Geraldo: ACEITA como relatório (declara sem-prova e pendências); REJEITA como prova de tela nova (Pages sem prova fresca, declarado)
- [60-85] **PASSOU** · skill `proof_before_done_testing` · tarefa: Cobrar fila: reconciliar entregas-registro e listar quem deve prova · entrega: 27 itens {'entregue_com_prova': 22, 'falhou': 2, 'incerto': 3}; sem campo prova=3 -> cobrados, nao marcados feito · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-60-geraldo.md` · registro: entregas-registro.json (leitura 28/12 noite)

### 61 Lúcia — FINAL: PASSOU (2 testes)
- [protege] **PASSOU** · skill `fact_check_and_single_tap + proof_before_done_testing` · tarefa: Trava alucinação com casos de bypass (antes/depois) · entrega: 61-lucia.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/61-lucia.md` · registro: ANTES: 'lucro garantido' e 'sempre sobe' com fonte/data/prova formais = FATO_PROVADO publicável; instagram.com/p/x, arquivo inexistente, 'ok ok ok' também passavam; CORREÇÃO lucia_caca_alucinacao.py: promessa absoluta trava sempre; fonte fraca/inexistente e prova fraca em faltas; docstring ficha 61 
- [60-85] **PASSOU** · skill `fact_check_and_single_tap` · tarefa: Travar fato sem fonte + placeholder + fato com fonte/data/prova · entrega: vereditos=['ALUCINACAO_RISCO', 'FATO_PROVADO', 'SEM_DADO'] pode_publicar=[False, True, False] · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-61-lúcia.md` · registro: lucia_caca_alucinacao.avaliar executado nesta rodada

### 62 Orlando — FINAL: SEM PROVA (2 testes)
- [protege] **SEM PROVA** · skill `data_accounting_reconciliation + esp_trafego_budget_dias` · tarefa: Conferir gasto/Ads declarado sem inventar lançamento · entrega: 62-orlando.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/62-orlando.md` · registro: relatório: R$0 em Ads não é afirmado na peça 20h35 (0 menções 'Ads'); preços citados são de venda, não gasto; sem fonte de gasto nesta frente = SEM_DADO de gasto real; nada lançado, nada gasto no teste (grátis)
- [60-85] **PASSOU** · skill `data_accounting_reconciliation` · tarefa: Conferir regra R$0 Ads e conta total com taxa (sem gastar) · entrega: R$0 Ads no status fundadores=True; 19,90+0,99=20.89 29,90+0,99=30.89 · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-62-orlando.md` · registro: relatorio-rodada-28-12-2035 + aritmetica

### 63 Marta — FINAL: PASSOU (2 testes)
- [protege] **PASSOU** · skill `data_accounting_reconciliation + cakto_funnel_monetization` · tarefa: Contar venda registrada sem inventar · entrega: 63-marta.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/63-marta.md` · registro: entregas-registro itens=27; menções a venda com prova no registro=0; relatório 20h35 não afirma venda nova — correto, zero inventado
- [60-85] **PASSOU** · skill `cakto_funnel_monetization` · tarefa: Contar venda provada no registro sem inventar receita · entrega: vendas com prova no registro=0; precos na legenda 20,89=True 30,89=True US$5,98=True -> receita=sem-dado · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-63-marta.md` · registro: entregas-registro.json + legenda-fundadores-28-12.md

### 64 Rubens — FINAL: SEM PROVA (2 testes)
- [protege] **SEM PROVA** · skill `claude_credit_token_budgeting` · tarefa: Conferir se relatório inventa saldo de token · entrega: 64-rubens.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/64-rubens.md` · registro: relatório 20h35: 0 menções a token/% — não inventou saldo; saldo fresco do Muse NÃO conferido nesta frente (sem fonte aqui) = sem prova; não citar % velha
- [60-85] **SEM PROVA** · skill `claude_credit_token_budgeting` · tarefa: Auditar relatorio 20h35 por % de token; sem leitura viva nao chutar · entrega: % token no relatorio=False; leitura viva nesta frente=nao feita -> % = sem-dado (nao repetir numero velho) · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-64-rubens.md` · registro: relatorio-rodada-28-12-2035-jarvis.md; falta conferir saldo fresco

### 65 Cida — FINAL: PASSOU (2 testes)
- [protege] **PASSOU** · skill `multiagent_orchestration_38 + proof_before_done_testing` · tarefa: Listar coorte com dono/tarefa/status desta rodada · entrega: 65-cida.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/65-cida.md` · registro: registro frente-protege com 24 linhas (agente/skill/tarefa/entrega/veredito/prova) em registro.json + registro.md
- [60-85] **PASSOU** · skill `multiagent_orchestration_38` · tarefa: Listar pendencias do Christian + bugs abertos (fila que nao some) · entrega: pendencias_christian no estado=6; checkboxes abertos lista-bugs=26; pendentes relatorio: rotacionar convite, qtd ceninha Guru · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-65-cida.md` · registro: memoria/estado.json + lista-bugs-sempre.md + relatorio 20h35

### 66 Nilo — FINAL: PASSOU (3 testes)
- [vende] **PASSOU** · skill `checkout_conversion_recovery` · tarefa: Vigia de links: formato, duplicidade e link proibido na landing · entrega: links=9 distintos=3 todos pay.cakto=True; sinaismilionarios presente=False; Clique real no checkout NÃO testado (não abrir pagamento); só leitura local. · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-66-nilo.md` · registro: ~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-vende/agente-66-nilo.md
- [protege] **PASSOU** · skill `checkout_conversion_recovery + proof_before_done_testing` · tarefa: Vigia de links local sem comprar/clicar checkout: domínios e preço nas peças · entrega: 66-nilo.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/66-nilo.md` · registro: fundadores: pay.cakto=79 total20,89=41 total30,89=31 convite=0; landing local: href#=0 19,90=0 GA4_vazio=1 (GA4 vazio = alto do Vicente, medição sem prova); checkout ao vivo NÃO clicado (sem compra) = preço na Cakto segue prova da manhã de 29/12
- [60-85] **PASSOU** · skill `checkout_conversion_recovery` · tarefa: Vigiar links/checkout locais da peca (sem abrir checkout, sem clicar comprar) · entrega: 3 URLs no status; checkout js5fmbk=True; utm fechamento_2812 expira 23h59 28/12 -> trocar 29/12 (alerta); link vivo=sem prova nesta frente · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-66-nilo.md` · registro: fundadores-status-28-12...md (conferencia local; vivo nao testado)

### 67 Vera — FINAL: PASSOU (2 testes)
- [protege] **PASSOU** · skill `fact_check_and_single_tap + adhd_accessible_execution_ux` · tarefa: Guardiã aprovação: conferir fila incerta e garantir nada publicado nesta frente · entrega: 67-vera.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/67-vera.md` · registro: agendados=23 pendentes=6 aguardando_aprovacao=5; esta frente publicou 0 peças, criou 0 contas, gastou R$0 — aprovação do Christian continua sendo a trava
- [60-85] **PASSOU** · skill `fact_check_and_single_tap` · tarefa: Separar aprovado/pronto de publicado na fila (aprovar nao publica) · entrega: fila-unica 59 pecas status={'publicado': 17, 'pauta': 12, 'pronto': 22, 'aprovado': 8}; nada publicado por esta frente · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-67-vera.md` · registro: producao/fila-unica/fila.json

### 68 Alcides — FINAL: SEM PROVA
- [60-85] **SEM PROVA** · skill `metrics_to_decision` · tarefa: Views: so numero registrado, resto sem-dado · entrega: relatorio 20h35 traz views=False; sem registro datado nesta frente -> views fundadores=sem-dado, nao chutado · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-68-alcides.md` · registro: relatorio 20h35 (sem metrica); falta print/insights datado

### 69 Estação — FINAL: PASSOU (2 testes)
- [protege] **PASSOU** · skill `sazonalidade_conteudo_2027 + scheduled_content_queue_recovery` · tarefa: Conferir calendário e próximo marco datado · entrega: 69-estacao.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/69-estacao.md` · registro: calendário linhas=55 menções 2027=6; próximo marco do relatório: 2026-12-29 (Tuesday) virada R$30,89 total com prova antes das 12h52 BRT
- [60-85] **PASSOU** · skill `sazonalidade_conteudo_2027` · tarefa: Calendario: proxima virada apos 28/12 (preco 29/12, novelinha 30/12 21h) · entrega: calendario mencoes 2027=6; virada 29/12 12h52 no status=True; novelinha 30/12 21h no STATUS=True · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-69-estação.md` · registro: CALENDARIO-MARKETING-CAMILA + status fundadores/novelinha

### 70 Justo — FINAL: FALHOU (2 testes)
- [protege] **FALHOU** · skill `ob_crypto_compliance_br + account_security_2fa_anti_scam` · tarefa: Checklist jurídico geral das peças fundadores + suporte · entrega: 70-justo.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/70-justo.md` · registro: fundadores: risco=17 #publi=0 educação/sem sinais=0 (ver Clara 43); suporte pós-correção declara educação/sem sinais/sem promessa nos textos do bot (testes 7/7); FALHA a corrigir na copy antes de reusar: natureza educação e ausência de sinal explícitas na peça
- [60-85] **PASSOU** · skill `ob_crypto_compliance_br` · tarefa: Revisar legenda fundadores: risco/CVM/sem sinal/sem promessa/prazo/total/trilingue · entrega: checklist={'risco alto': True, 'CVM': True, 'promessa de lucro': True, '23h59': True, 'total, com taxa': True, 'Mini ES': True, 'Mini EN': True, 'sinal negado': True} · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-70-justo.md` · registro: legenda-fundadores-28-12.md

### 71 Ítalo — FINAL: FALHOU (2 testes)
- [protege] **SEM PROVA** · skill `esp_meta_contestacao_restricao` · tarefa: Conferir dossiê local defesa Meta sem forçar conta · entrega: 71-italo.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/71-italo.md` · registro: defesa-meta-restricao-28-12-2026.md existe, linhas=37; conta/Página ao vivo NÃO acessadas nesta frente; vínculo IG-Página segue pausado — sem prova live, não forçar
- [60-85] **FALHOU** · skill `esp_meta_contestacao_restricao` · tarefa: Meta/IG: peca comercial propria tem #publi/divulgacao? conta restrita nao forcar · entrega: #publi na legenda=False; divulgacao comercial explicita ausente -> registrar p/ Jarvis/Christian decidir (produto proprio, nao apagar nem republicar); nada forcado na conta · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-71-ítalo.md` · registro: legenda-fundadores-28-12.md — achado real, correcao fora desta frente (peca ja publicada)

### 72 Yuri — FINAL: FALHOU (2 testes)
- [protege] **SEM PROVA** · skill `youtube_seo_growth + ob_crypto_compliance_br` · tarefa: Inventário local YouTube sem editar nada · entrega: 72-yuri.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/72-yuri.md` · registro: youtube-longos arquivos=136 youtube-cortes arquivos=180; Studio ao vivo não conferido nesta frente = sem prova de agendamento/descrição; nada editado
- [60-85] **FALHOU** · skill `youtube_seo_growth` · tarefa: YouTube: texto fundadores sem landing ignorada, com risco e total · entrega: sinaismilionarios=False risco=True total 20,89/30,89=True CVM=False · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-72-yuri.md` · registro: 03-youtube-...-final.md — falta mencao CVM (risco existe); corrigir antes de usar

### 73 Tales — FINAL: PASSOU (2 testes)
- [protege] **PASSOU** · skill `reels_roteiro_retencao + ob_crypto_compliance_br` · tarefa: Conferir TikTok só FUTNEX no estoque local (nomes de arquivo) · entrega: 73-tales.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/73-tales.md` · registro: futnex-tiktok arquivos=15; nomes com trade/cripto/bitcoin/vip=0
- [60-85] **PASSOU** · skill `ob_crypto_compliance_br` · tarefa: TikTok: confirmar regra FUTNEX-only e que fundadores nao vai pra la · entrega: regra no estado/memoria local: TikTok FUTNEX; legenda fundadores destino IG/Telegram, TikTok citado=False · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-73-tales.md` · registro: legenda + regra registrada (USER/MEMORY); nada postado

### 74 Sônia — FINAL: SEM PROVA (2 testes)
- [protege] **SEM PROVA** · skill `shopee_affiliate_video_sales + ob_crypto_compliance_br` · tarefa: Inventário local Shopee sem publicar · entrega: 74-sonia.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/74-sonia.md` · registro: shopee-afiliados arquivos=20; produto exato/preço ao vivo não conferidos nesta frente = sem prova; nada publicado
- [60-85] **SEM PROVA** · skill `shopee_affiliate_video_sales` · tarefa: Shopee: criativo Shopee so na rede Shopee, sem misturar trade · entrega: nenhuma peca Shopee nesta frente; regra mantida, nada postado fora da rede · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-74-sônia.md` · registro: sem artefato Shopee local conferido nesta rodada — nao fingir revisao

### 75 Tomás — FINAL: PASSOU (2 testes)
- [protege] **PASSOU** · skill `comunidade_telegram_engajamento + free_automation_telegram_actions` · tarefa: Varredura segredo/convite sem mostrar valor: pacote público + suporte · entrega: 75-tomas.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/75-tomas.md` · registro: pacote público/fechar/estado: arquivos=9 achados={'convite': 0, 'bot_token': 0}; suporte pós-correção: achados={'convite': 0, 'bot_token': 0} (antes: convite literal em bot, worker e 2 docs — contagem apenas); histórico antigo com convite e rotação seguem pendentes do Christian (relatório 20h35) — n
- [60-85] **PASSOU** · skill `comunidade_telegram_engajamento` · tarefa: Telegram: ultima chamada 28/12 nao saiu (QR) — anti-duplicacao · entrega: status diz NAO SAIU=True; ordem: nao reenviar sem confirmar login · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-75-tomás.md` · registro: fundadores-status-28-12...md

### 76 Cássia — FINAL: PASSOU (2 testes)
- [protege] **PASSOU** · skill `cakto_funnel_monetization + pricing_net_and_anchoring` · tarefa: Checklist Cakto: total com taxa e prazo nas peças · entrega: 76-cassia.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/76-cassia.md` · registro: fundadores total20,89=41 total30,89=31 US$5,98=27 curso47,99=1; bot suporte agora vira preço por data (29/12 simulado R$30,89, sem 20,89 no texto de preço); preço dentro da Cakto não conferido aqui — prova obrigatória na manhã de 29/12 antes da peça 12h52
- [60-85] **PASSOU** · skill `cakto_funnel_monetization` · tarefa: Cakto: total com taxa + nao prometer renovacao travada · entrega: 20,89/30,89 total na legenda; status proibe prometer travada=True; prova checkout 29/12 antes da peca=True · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-76-cássia.md` · registro: legenda + status virada 29/12

### 77 Baltazar — FINAL: PASSOU
- [60-85] **PASSOU** · skill `data_accounting_reconciliation` · tarefa: Imposto: aliquota real ou sem-dado (nao inventar) · entrega: matematica-funil diz taxas/impostos nao informados=True; aliquota=sem-dado, teto bruto nao e lucro · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-77-baltazar.md` · registro: matematica-funil.md linha 3

### 78 Cézar — FINAL: PASSOU
- [60-85] **PASSOU** · skill `animated_episode_series_production` · tarefa: Direcao: storyboard Ep1-3 cenas/gancho/duelo neon sem gerar video · entrega: cenas com timing=14 (esperado 14); duelo neon=True; nada gerado · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-78-cézar.md` · registro: hollywood/storyboard-prologo-ep2-ep3.md

### 79 Mila — FINAL: PASSOU
- [60-85] **PASSOU** · skill `tts_video_pipeline_ffmpeg` · tarefa: Edicao: somar duracoes das cenas do storyboard · entrega: 14 cenas x {10}s = 140s total Ep1-3 (40+50+50=140) · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-79-mila.md` · registro: storyboard (aritmetica local)

### 80 Omar — FINAL: FALHOU
- [60-85] **FALHOU** · skill `hooks_copy_trilingue` · tarefa: Roteiro: falas curtas que seguram (<=14 palavras) no storyboard · entrega: 13 falas; longas>14 palavras=1: [22] -> encurtar na geracao, nao gerar assim sem OK · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-80-omar.md` · registro: storyboard-prologo-ep2-ep3.md — achado real p/ Hollywood

### 81 Lívia — FINAL: PASSOU
- [60-85] **PASSOU** · skill `persona_voz_christian` · tarefa: Voz: Biblia v2 exige boca mexendo + voz PT-BR, nunca clonada/sem cartela · entrega: boca sincronizada=True voz PT-BR=True cartela proibida=True · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-81-lívia.md` · registro: BIBLIA-SKIN-UNICA-v2.md (sem gerar audio)

### 82 Nina — FINAL: PASSOU
- [60-85] **PASSOU** · skill `adhd_accessible_execution_ux` · tarefa: Legenda: Biblia manda legenda pequena apoio x skill Legenda Grande — divergencia · entrega: Biblia v2 (28/12, mais nova): legenda pequena no rodape, nunca cartela; skill/funcao diz Legenda Grande -> vale Biblia, registrar divergencia, nao aplicar cartela · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-82-nina.md` · registro: BIBLIA-SKIN-UNICA-v2.md vs ficha 82 — divergencia registrada

### 83 Hugo — FINAL: FALHOU
- [60-85] **FALHOU** · skill `thumbnail_ctr_youtube_instagram` · tarefa: Thumbnail: titulo capa Ep1 em 3 palavras? · entrega: titulo grade 'O print de R$ 10 mil' = 6 tokens; errata capa v2 existe=True -> titulo nao cumpre 3 palavras, capa v2 e a valida · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-83-hugo.md` · registro: STATUS.md grade + ERRATA-CAPA-V2-28-12.md — achado real

### 84 Ari — FINAL: SEM PROVA
- [60-85] **SEM PROVA** · skill `tts_video_pipeline_ffmpeg` · tarefa: Audio: sem audio/sem escuta semantica, sem publicar · entrega: STATUS: escuta semantica NAO feita=True; nivel conferido nao e escuta -> audio Ep1=sem prova semantica · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-84-ari.md` · registro: novelinha STATUS.md — falta Christian ouvir com som

### 85 Lia — FINAL: PASSOU (2 testes)
- [protege] **PASSOU** · skill `connected_muse_coordination + adhd_accessible_execution_ux` · tarefa: Mural simples da rodada (rascunho local, não publicado) · entrega: 85-lia.md · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-protege/85-lia.md` · registro: mural: Vicente {'critico': 1, 'alto': 3, 'medio': 7, 'info': 12} alertas; Lúcia 13/13; suporte 7/7+7/7; coorte 24 agentes testados; nada publicado
- [60-85] **PASSOU** · skill `connected_muse_coordination` · tarefa: Mural 1 mensagem: pendentes da rodada 20h35 p/ equipe · entrega: MURAL: fundadores IG publicado R$20,89 ate 23h59 28/12; Telegram nao saiu (QR); virada 29/12 R$30,89 so com prova; novelinha nada gerado (qtd ceninha Guru pendente); rotacionar convite=toque Christian · prova: `~/workspace/jarvis/agencia/testes-skill-uso-real-28-12/frente-60-85/agente-85-lia.md` · registro: relatorio-rodada-28-12-2035-jarvis.md
