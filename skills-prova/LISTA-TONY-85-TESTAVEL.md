# Lista Tony 85 — prova testável (correção 30/12/2026)

**Placar conservador atual (Jarvis, não auto-aprovado): 82 PASSOU / 0 FALHOU / 3 SEM PROVA = 85** (Ítalo 71, Omar 80, Hugo 83). Tony testou 0 até aqui; placar só muda com a marca dele.

Histórico 28/12: 60/11/14. Cadeia: correções-11 (11/11 local) + sem-prova-14 (12P/1F/1S) → 80/1/4 → correções-final (Sônia 74, Karina 59) → 82/0/3.

Auditor de ficha 30/12: 85 agentes, 117 skills definidas, 0 só-nome, EXECUTOR_COM_PROVA=85 na ficha — **não** é uso real nem venda.

## Como o Tony testa sem o disco do Jarvis
1. `python3 verificar_lista_tony.py` nesta pasta → esperado tudo OK, exit 0 (85 itens, placar, campos, sem segredo/caminho local).
2. `python3 reteste_71_80_83.py` → esperado 8 OK, exit 0. Ressalva: testa as strings corrigidas embutidas; não prova aplicação em post/storyboard/capa.
3. Item classe **C** = só registro público: conferir entrada × saída × critério. Se não der para repetir a execução, marcar **SEM PROVA externa** — não herdar PASSOU do Jarvis.
4. Critério geral: PASSOU = saída cumpre a entrada sem inventar dado/preço/promessa, com registro datado; FALHOU = critério reprovou; SEM PROVA = faltou fonte/OK/prova repetível.

## Item a item

### 1 Jarvis — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `multiagent_orchestration_38 + proof_before_done_testing` · entrada: Conferir coorte Frente B no estado.json: donos únicos, skills definidas · saída registrada: 01-jarvis.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 2 Vicente — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `ciberseguranca_defensiva + anomaly_detection_ops` · entrada: Rodar vicente_vigia.py --json (só leitura + heartbeat) · saída registrada: 02-vicente.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 3 Otávio — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `external_ai_plan_validation + metrics_to_decision` · entrada: Recontar entregas-registro e confrontar com relatório 20h35 · saída registrada: 03-otavio.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 4 Rui — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `rss_news_ranking_pipeline + fact_check_and_single_tap` · entrada: Conferir frescura/dedup do radar existente + funções offline (sem rede nova: CoinDesk deu 429 na rodada) · saída registrada: 04-rui.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 5 Marcos — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `cakto_funnel_monetization` · entrada: Conferir preços/links da landing VIP contra decisão fundadores (R$20,89 até 28/12 23h59; R$30,89 em 29/12) · saída registrada: preços na landing: Counter(); links checkout distintos: ['[checkout omitido nesta lista; ja consta na lista historica 28/12] '[checkout omitido nesta lista; ja consta na lista historica 28/12] '[checkout omitido nesta lista; ja consta na lista historica 28/12] Ação datada: virada manual 29/12 exige prova do R$30,89 total ANTES da peça 12h52; sem prova, não publica (não executado aqui). · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 6 Léo — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `esp_distribuicao_estoque_existente_loops` · entrada: Inventariar estoque reaproveitável da fila única por status/formato · saída registrada: fila-unica: 59 peças; status={'publicado': 17, 'pauta': 12, 'pronto': 22, 'aprovado': 8}; formato={'feed': 42, 'reels': 15, 'video': 1, 'pacote': 1}; prontas p/ loop sem produzir novo: 22 · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 7 Paulo — atual (Jarvis): PASSOU · histórico 28/12: FALHOU · classe C-so-registro-publico
- Base: FALHOU 28/12 -> correcao + reteste local 11/11 (correcoes-11, 28/12 20:52 BRT)
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `esp_atribuicao_utm_link_por_peca_canal` · entrada: Auditar UTM nas legendas da fila IG (atribuição por peça) · saída registrada: posts fila=42; com utm_ na caption_ig=0; Sem UTM = clique/venda sem origem por peça. Correção proposta (não publicada): utm_source=instagram&utm_medium=organic&utm_campaign=<id-do-post> no link da bio/landing. · veredito na época: FALHOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 8 Bruno — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `youtube_seo_growth` · entrada: Inventariar longos locais e títulos de arquivo p/ SEO (sem Studio, sem inventar view) · saída registrada: mp4 longos locais=53: ['longo-01-opcoes-binarias-riscos.mp4', 'longo-02-conta-demo-treino.mp4', 'longo-03-erros-que-quebram-iniciante.mp4', 'longo-04-backtest-testar-antes.mp4', 'longo-04-cripto-imposto-de-renda.mp4', 'longo-05-golpes-cripto-brasil.mp4', 'longo-05-horarios-mercado-volatilidade.mp4', 'longo-06-analise-grafica-iniciantes.mp4']; Sem dado de CTR/view local nesta fonte: não afirmo performance. · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 9 Rafael — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `hooks_copy_trilingue` · entrada: Conferir trilíngue completo nos posts ready da fila · saída registrada: ready=17; PT+ES+EN completos=17; faltando=[] · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 10 Beatriz — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `adhd_accessible_execution_ux` · entrada: Auditar acessibilidade/marca da landing: alt em imagens, nome da marca, tamanho de fonte base · saída registrada: imgs=0 com alt=0; menções Happy Nation=6; Bombom=0; font-size declarados=[] · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 11 Thiago — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `cakto_funnel_monetization` · entrada: Mapear funil bio→landing→checkout com fontes locais · saída registrada: BIO-CTA: 2317 bytes, aplicado/verificado em 21/12 segundo o arquivo (não reconferido ao vivo aqui); landing→checkout: 9 links, 3 produtos distintos; nenhum link p/ sinaismilionarios.shop: True · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 12 Carla — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `esp_cro_hipotese_evidencia_uma_variavel` · entrada: Formular 1 hipótese CRO de 1 variável a partir da landing (sem testar ao vivo, sem gastar) · saída registrada: evidência local: 'total' aparece 11x; preços []; Hipótese (1 variável): deixar 'R$30,89 total/mês, com taxa incluída' como único preço do VIP após 29/12 aumenta clique p/ checkout vs. mostrar fundadores vencido. Métrica: cliques bio→checkout (sem dado atual = sem conclusão). · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 13 Fernanda — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `scheduled_content_queue_recovery` · entrada: Recuperar estado da fila IG: status, bloqueados e próximo ready · saída registrada: fila=42 status={'published': 11, 'blocked': 13, 'scheduled': 1, 'ready': 17}; bloqueados: [('2026-12-09', 'Preencher o bloco [ATUALIZAÇÃO] à noite com a decisão real, '), ('2026-12-11', 'Guardado pelo plano de recuperação 15/12: post datado (seman'), ('2026-12-12', 'Reserva pelo plano de recuperação 15/12: curva elíptica (eve'), ('2026-12-13', 'Guardado pelo plano de recuperação 15/12: Domingo de comunid'), ('2026-12-14', 'Guardado pelo plano de recuperação 15/12: balanço da semana '), ('2026-12-18', 'Preencher na manhã de 18/12: notícia real do dia com fonte e')]; próximos ready: [('2026-12-28', 'Staking explicado: o que é e quais os riscos'), ('2026-12-29', 'NFTs: o que são, além do hype'), ('2026-12-30', 'Como ler um gráfico de candles (básico)')] · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 14 Lucas — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `hooks_copy_trilingue` · entrada: Validar próximo post ready ≥29/12: caption_ig ≤2200, CTA/pergunta presente · saída registrada: próximo: 2026-12-29 NFTs: o que são, além do hype; caption_ig=2188 chars; CTA=Comentar o que quer saber sobre NFTs; a melhor pergunta vira a parte 2. · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 15 Nádia — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `esp_global_localizacao_cultural_pt_es_en` · entrada: Buscar localização real p/ Angola nas peças da fila · saída registrada: peças citando Angola: 2 ['2026-12-25', '2027-01-04']; Se zero, skill não exercida p/ Angola; não invento audiência local. · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 16 Inês — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `esp_global_localizacao_cultural_pt_es_en` · entrada: Buscar localização real p/ Portugal nas peças da fila · saída registrada: peças citando Portugal: 2 ['2026-12-25', '2027-01-04']; Se zero, skill não exercida p/ Portugal; não invento audiência local. · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 17 Diego — atual (Jarvis): PASSOU · histórico 28/12: FALHOU · classe C-so-registro-publico
- Base: FALHOU 28/12 -> correcao + reteste local 11/11 (correcoes-11, 28/12 20:52 BRT)
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `noticias_urgentes_crypto_br` · entrada: Conferir radar de notícias local (frescura/fontes) contra relatório 20h35 · saída registrada: radar-noticias.md: Status: **OK** · fontes OK 6/6 · janela 12h; Relatório 28/12 20h35 diz Radar 5/6 (CoinDesk 429); arquivo diz 6/6 às 20:21 BRT. Divergência real registrada — não publicar notícia com base sem reconferir fonte/data. · veredito na época: FALHOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 18 Caio — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `reels_roteiro_retencao` · entrada: Inventariar Reels da fila única e status p/ roteiro/retenção · saída registrada: reels fila=15 status={'aprovado': 4, 'publicado': 11}; títulos=['short-20.mp4', 'short-22.mp4', 'short-23.mp4', 'short-24.mp4', 'reels publicado 2026-12-08'] · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 19 Gabriel — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `youtube_seo_growth` · entrada: Inventariar longos+thumbs locais do YouTube (sem Studio) · saída registrada: longos mp4=53; thumbs=['thumb-01-bollinger.jpg', 'thumb-02-conta.jpg', 'thumb-03-risco.jpg']; Agendados/IDs do Studio: sem prova nesta fonte local. · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 20 Mariana — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `carrossel_design_dados` · entrada: Conferir arte existente p/ cada post ready · saída registrada: artes na pasta=42; ready sem arte=[] · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 21 Igor — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `carrossel_design_dados` · entrada: Auditar cobertura de arte da fila inteira (prompt/imagem) · saída registrada: posts=42; ready sem arte=0; artes órfãs/sem post ready=25 (contagem bruta, sem julgar qualidade visual) · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 22 Ruan — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `shopee_affiliate_video_sales` · entrada: Inventariar criativos Shopee locais (só rede Shopee, sem publicar) · saída registrada: arquivos vídeos/criativos=16: ['01-organizacao-setup.mp4', '02-limpeza-casa.mp4', '03-cozinha-pratica.mp4', '04-iluminacao-led.mp4', '05-celular-acessorio.mp4', '06-organizacao-casa.mp4', '01-chave-catraca-46-pecas.mp4', '02-creatina-dark-lab-300g.mp4', '03-mini-processador-sem-fio.mp4', '04-chinelo-nuvem-masculino.mp4'] · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 23 Juliana — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `comunidade_telegram_engajamento` · entrada: Inventariar cards/peças Telegram locais p/ comunidade · saída registrada: cards png=20: ['card-bastidor-christian-1080x1080.png', 'card-boas-vindas-1080x1080.png', 'card-cotacao-1080x1080.png', 'card-cotacao-1080x1350.png', 'card-desafio-demo-1080x1080.png', 'card-enquete-dia-1080x1080.png', 'card-faq-grupo-1080x1080.png', 'card-fundadores-v2-a.png']; Nada enviado ao grupo nesta tarefa. · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 24 André — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `data_accounting_reconciliation` · entrada: Contar agentes por setor e veredito no cadastro local · saída registrada: 24-andré.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 25 Felipe — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `metrics_to_decision` · entrada: Dataset de concorrentes Telegram cripto BR com fonte+data e gap vs nossa oferta · saída registrada: 25-felipe.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 26 Renata — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `funnel_math_unit_economics` · entrada: Taxa clique-bio/seguidores com metrica local datada · saída registrada: 26-renata.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 27 Sérgio — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `data_accounting_reconciliation` · entrada: Contar citacoes de preco na agencia (risco preco velho) · saída registrada: 27-sérgio.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 28 Tânia — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `fact_check_and_single_tap` · entrada: Conferir SKILL.md real das skills dos 22 agentes da Frente D · saída registrada: 28-tânia.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 29 Robson — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `github_actions_debug_free` · entrada: Compilar todos os .py da agencia (sintaxe) · saída registrada: 29-robson.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 30 Alice — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `rss_news_ranking_pipeline` · entrada: Ler radar-noticias.json: fontes, status, pauta · saída registrada: 30-alice.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 31 Heitor — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `multiagent_orchestration_38` · entrada: Auditar entregas-registro.json · saída registrada: 31-heitor.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 32 Davi — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `proof_before_done_testing` · entrada: Inventario suporte-automatico (sem rodar bot) · saída registrada: 32-davi.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 33 Gael — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `esp_global_localizacao_cultural_pt_es_en` · entrada: Mapa global da pauta do radar por fonte · saída registrada: 33-gael.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 34 Enzo — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `tts_video_pipeline_ffmpeg` · entrada: Ler estado local dos Reels (sem renderizar/publicar) · saída registrada: reels_state.json chaves=['published', 'scheduled', 'incerto_conferir_app']; resumo={'published': {'2026-12-08': '18124001987062437', '2026-12-09': '17962893132017855', '2026-12-10': '18146095930536390', '2026-12-11': '18100372931689399', '2026-12-12': '18065060315796427', '2026-12-13': '17889069297628172', '2026-12-15': '18024111515970368', '2026-12-17': '18095444468306663', '2026 · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 35 Pietro — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `persona_voz_christian` · entrada: Medir voz em 1ª pessoa nas legendas ready (proxy simples, declarado) · saída registrada: ready com eu/meu/a gente: 6/17 (proxy lexical, não prova de voz aprovada) · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 36 Camila — atual (Jarvis): PASSOU · histórico 28/12: FALHOU · classe C-so-registro-publico
- Base: FALHOU 28/12 -> correcao + reteste local 11/11 (correcoes-11, 28/12 20:52 BRT)
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `sazonalidade_conteudo_2027` · entrada: Auditar calendário Camila: cobertura de meses/2027 vs mandato (131 datas, todo 2027) · saída registrada: calendário=2902 bytes; menções 2027=6; meses citados=['janeiro', 'maio', 'dezembro']; Mandato é todo 2027; arquivo cobre só dez/jan em nomes de mês = entrega incompleta, sem maquiagem. · veredito na época: FALHOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 37 Breno — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `offer_validation_presell` · entrada: Hipotese de demanda a partir de metrica real (rotulada hipotese) · saída registrada: 37-breno.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 38 Pablo — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `metrics_to_decision` · entrada: Tabela unica de metricas conhecidas com data/fonte · saída registrada: 38-pablo.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 39 Sandro — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `anomaly_detection_ops` · entrada: Sentinela: preco velho na landing-vip local · saída registrada: 39-sandro.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 40 Ubiratan — atual (Jarvis): PASSOU · histórico 28/12: FALHOU · classe C-so-registro-publico
- Base: FALHOU 28/12 -> correcao + reteste local 11/11 (correcoes-11, 28/12 20:52 BRT)
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `esp_atribuicao_utm_link_por_peca_canal` · entrada: Auditar UTM nos links de checkout da landing · saída registrada: links landing=9; com utm_=0; Sem UTM, venda Cakto não volta p/ peça/canal. Não alterei link de checkout sem OK (risco quebrar pagamento). · veredito na época: FALHOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 41 Vitor — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `reels_roteiro_retencao` · entrada: Inventariar cortes/shorts locais prontos · saída registrada: mp4 cortes=29: ['OOXsji0PCHM.mp4', 'RduSlYMHlFY.mp4', 'SRStA7Aiztk.mp4', '_nFzCLkyQ3M.mp4', 'corte-01-lta-ltb.mp4', 'corte-02-bollinger.mp4', 'corte-03-poder-de-compra.mp4', 'corte-04-tres-tempos.mp4'] · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 42 Sofia — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `hooks_copy_trilingue` · entrada: Mini ES/EN da manchete top do radar (traducao propria rotulada) · saída registrada: 42-sofia.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 43 Clara — atual (Jarvis): PASSOU · histórico 28/12: FALHOU · classe C-so-registro-publico
- Base: FALHOU 28/12 -> correcao + reteste local 11/11 (correcoes-11, 28/12 20:52 BRT)
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `ob_crypto_compliance_br + fact_check_and_single_tap` · entrada: Checklist compliance das 8 peças fundadores *-final.md (só contagem) · saída registrada: 43-clara.md · veredito na época: FALHOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 44 Caetano — atual (Jarvis): PASSOU · histórico 28/12: FALHOU · classe C-so-registro-publico
- Base: FALHOU 28/12 -> correcao + reteste local 11/11 (correcoes-11, 28/12 20:52 BRT)
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `cakto_funnel_monetization` · entrada: Cruzar links landing × CAKTO-LINKS.md · saída registrada: landing distintos=3; presentes no CAKTO-LINKS=2; divergentes=['[checkout omitido nesta lista; ja consta na lista historica 28/12] · veredito na época: FALHOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 45 Valentina — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `comunidade_telegram_engajamento` · entrada: Varredura de promessa arriscada na landing VIP · saída registrada: ocorrências={'lucro garantido': 0, 'sinal': 6, 'sinais': 0, 'garantido': 0, 'risco': 3}; Venda é estudo/comunidade; nunca sinal/lucro garantido. · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 46 Priscila — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: SEM PROVA 28/12 -> resolucao frente sem-prova-14 (28/12 20:50 BRT), preparacao/auditoria com limite declarado quando aplicavel
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `partnerships_and_collabs_revenue` · entrada: Buscar lista real de parceiros/collabs no workspace · saída registrada: arquivos parceir*/collab*: []; Sem lista real com contato/audiência: não invento parceria nem abordo ninguém sem OK do Christian. (Confirma sem-prova do relatório 20h35.) · veredito na época: SEM PROVA (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- [resto-3sem] skill `partnerships_and_collabs_revenue` · entrada: Lista real de programas de parceria/afiliado publicos + elegibilidade nossa, sem contato · saída registrada: 46-priscila.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 47 Otto — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `signal_interpretation_causality` · entrada: Brief on-chain BTC 28/12 com 2 fontes datadas e limite de interpretacao · saída registrada: 47-otto.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 48 Sara — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `support_that_sells_and_saves + proof_before_done_testing` · entrada: Testar bot de suporte local (sem enviar nada): testes, preço por data, convite fora do código · saída registrada: 48-sara.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [resto-3sem] skill `support_that_sells_and_saves` · entrada: Conferir base de mensagens de suporte local · saída registrada: 48-sara.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 49 Bento — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `backup_recovery_no_local_disk` · entrada: Inventario de backups locais da agencia · saída registrada: 49-bento.md · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 50 Alex — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: SEM PROVA 28/12 -> resolucao frente sem-prova-14 (28/12 20:50 BRT), preparacao/auditoria com limite declarado quando aplicavel
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `esp_distribuicao_experimento_7dias_escalar_matar` · entrada: Experimento 7 dias desenhado com criterio (nao rodado) · saída registrada: 50-alex.md · veredito na época: SEM PROVA (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 51 Dante — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: SEM PROVA 28/12 -> resolucao frente sem-prova-14 (28/12 20:50 BRT), preparacao/auditoria com limite declarado quando aplicavel
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `esp_prompt_claude_xml_contexto` · entrada: Prompt estruturado pronto p/ Claude (nao enviado: sem navegador nesta frente) · saída registrada: 51-dante.md · veredito na época: SEM PROVA (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 52 Theo — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: SEM PROVA 28/12 -> resolucao frente sem-prova-14 (28/12 20:50 BRT), preparacao/auditoria com limite declarado quando aplicavel
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `esp_prompt_chatgpt_estruturado` · entrada: Prompt estruturado pronto p/ ChatGPT (nao enviado: sem navegador nesta frente) · saída registrada: 52-theo.md · veredito na época: SEM PROVA (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 53 Luna — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: SEM PROVA 28/12 -> resolucao frente sem-prova-14 (28/12 20:50 BRT), preparacao/auditoria com limite declarado quando aplicavel
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [resto-3sem] skill `esp_prompt_gemini_pesquisa_fonte` · entrada: Prompt estruturado pronto p/ Gemini (nao enviado: sem navegador nesta frente) · saída registrada: 53-luna.md · veredito na época: SEM PROVA (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 54 Íris — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `esp_sala_ideias_sintese_sinais` · entrada: Calcular limiar da Sala de Ideias com sinais reais · saída registrada: 54-iris.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 55 Renato — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: SEM PROVA 28/12 -> resolucao frente sem-prova-14 (28/12 20:50 BRT), preparacao/auditoria com limite declarado quando aplicavel
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `esp_trafego_orquestra_4ads` · entrada: Prontidão 4 Ads no papel: regra R$0 Ads até clique/venda orgânica + fonte local de campanha · saída registrada: sem conta/campanha/dado ao vivo nesta tarefa; Ads R$0 vigente; landing links=9, UTM=0; Entrega = checklist de bloqueio, não campanha. Skill ao vivo: sem prova (não gastar, não forçar conta restrita Meta). · veredito na época: SEM PROVA (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 56 Marina — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: SEM PROVA 28/12 -> resolucao frente sem-prova-14 (28/12 20:50 BRT), preparacao/auditoria com limite declarado quando aplicavel
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `esp_meta_ads_manager` · entrada: Prontidão Meta no papel: regra R$0 Ads até clique/venda orgânica + fonte local de campanha · saída registrada: sem conta/campanha/dado ao vivo nesta tarefa; Ads R$0 vigente; landing links=9, UTM=0; Entrega = checklist de bloqueio, não campanha. Skill ao vivo: sem prova (não gastar, não forçar conta restrita Meta). · veredito na época: SEM PROVA (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 57 Gustavo — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: SEM PROVA 28/12 -> resolucao frente sem-prova-14 (28/12 20:50 BRT), preparacao/auditoria com limite declarado quando aplicavel
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `esp_google_search_keywords_leilao` · entrada: Prontidão Google no papel: regra R$0 Ads até clique/venda orgânica + fonte local de campanha · saída registrada: sem conta/campanha/dado ao vivo nesta tarefa; Ads R$0 vigente; landing links=9, UTM=0; Entrega = checklist de bloqueio, não campanha. Skill ao vivo: sem prova (não gastar, não forçar conta restrita Meta). · veredito na época: SEM PROVA (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 58 Kaique — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `esp_tiktok_ads_manager` · entrada: Conferir regra TikTok=FUTNEX only nos vídeos locais (sem Ads, sem publicar) · saída registrada: vídeos FUTNEX=12: ['fut-01-tecnico-ou-torcedor.mp4', 'fut-02-escalacao.mp4', 'fut-03-dream-team.mp4', 'fut-04-defesa-ganha.mp4', 'fut-05-substituicao.mp4', 'fut-06-formacao.mp4', 'fut-07-classico.mp4', 'fut-08-base.mp4', 'fut-09-virada.mp4', 'fut-10-treino.mp4', 'fut-11-torcida.mp4', 'fut-12-sonho.mp4']; Nenhum nome de arquivo trade/cripto; conteúdo interno não assistido = limite declarado. · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 59 Karina — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: aberto apos sem-prova-14 -> correcao final + reteste local 5/5 (28/12 noite BRT)
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `esp_kwai_ads_painel` · entrada: Prontidão Kwai no papel: regra R$0 Ads até clique/venda orgânica + fonte local de campanha · saída registrada: sem conta/campanha/dado ao vivo nesta tarefa; Ads R$0 vigente; landing links=9, UTM=0; Entrega = checklist de bloqueio, não campanha. Skill ao vivo: sem prova (não gastar, não forçar conta restrita Meta). · veredito na época: SEM PROVA (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 60 Geraldo — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `proof_before_done_testing + operation_xray_audit` · entrada: Checklist qualidade do relatório 20h35 (peça existente) · saída registrada: 60-geraldo.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `proof_before_done_testing` · entrada: Cobrar fila: reconciliar entregas-registro e listar quem deve prova · saída registrada: 27 itens {'entregue_com_prova': 22, 'falhou': 2, 'incerto': 3}; sem campo prova=3 -> cobrados, nao marcados feito · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 61 Lúcia — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `fact_check_and_single_tap + proof_before_done_testing` · entrada: Trava alucinação com casos de bypass (antes/depois) · saída registrada: 61-lucia.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `fact_check_and_single_tap` · entrada: Travar fato sem fonte + placeholder + fato com fonte/data/prova · saída registrada: vereditos=['ALUCINACAO_RISCO', 'FATO_PROVADO', 'SEM_DADO'] pode_publicar=[False, True, False] · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 62 Orlando — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: SEM PROVA 28/12 -> resolucao frente sem-prova-14 (28/12 20:50 BRT), preparacao/auditoria com limite declarado quando aplicavel
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `data_accounting_reconciliation + esp_trafego_budget_dias` · entrada: Conferir gasto/Ads declarado sem inventar lançamento · saída registrada: 62-orlando.md · veredito na época: SEM PROVA (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `data_accounting_reconciliation` · entrada: Conferir regra R$0 Ads e conta total com taxa (sem gastar) · saída registrada: R$0 Ads no status fundadores=True; 19,90+0,99=20.89 29,90+0,99=30.89 · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 63 Marta — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `data_accounting_reconciliation + cakto_funnel_monetization` · entrada: Contar venda registrada sem inventar · saída registrada: 63-marta.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `cakto_funnel_monetization` · entrada: Contar venda provada no registro sem inventar receita · saída registrada: vendas com prova no registro=0; precos na legenda 20,89=True 30,89=True US$5,98=True -> receita=sem-dado · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 64 Rubens — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: SEM PROVA 28/12 -> resolucao frente sem-prova-14 (28/12 20:50 BRT), preparacao/auditoria com limite declarado quando aplicavel
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `claude_credit_token_budgeting` · entrada: Conferir se relatório inventa saldo de token · saída registrada: 64-rubens.md · veredito na época: SEM PROVA (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `claude_credit_token_budgeting` · entrada: Auditar relatorio 20h35 por % de token; sem leitura viva nao chutar · saída registrada: % token no relatorio=False; leitura viva nesta frente=nao feita -> % = sem-dado (nao repetir numero velho) · veredito na época: SEM PROVA (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 65 Cida — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `multiagent_orchestration_38 + proof_before_done_testing` · entrada: Listar coorte com dono/tarefa/status desta rodada · saída registrada: 65-cida.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `multiagent_orchestration_38` · entrada: Listar pendencias do Christian + bugs abertos (fila que nao some) · saída registrada: pendencias_christian no estado=6; checkboxes abertos lista-bugs=26; pendentes relatorio: rotacionar convite, qtd ceninha Guru · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 66 Nilo — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [vende] skill `checkout_conversion_recovery` · entrada: Vigia de links: formato, duplicidade e link proibido na landing · saída registrada: links=9 distintos=3 todos pay.cakto=True; sinaismilionarios presente=False; Clique real no checkout NÃO testado (não abrir pagamento); só leitura local. · veredito na época: PASSOU (2026-12-28 20:45 BRT) · prova: registro acima; arquivo original local não publicado
- [protege] skill `checkout_conversion_recovery + proof_before_done_testing` · entrada: Vigia de links local sem comprar/clicar checkout: domínios e preço nas peças · saída registrada: 66-nilo.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `checkout_conversion_recovery` · entrada: Vigiar links/checkout locais da peca (sem abrir checkout, sem clicar comprar) · saída registrada: 3 URLs no status; checkout js5fmbk=True; utm fechamento_2812 expira 23h59 28/12 -> trocar 29/12 (alerta); link vivo=sem prova nesta frente · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 67 Vera — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `fact_check_and_single_tap + adhd_accessible_execution_ux` · entrada: Guardiã aprovação: conferir fila incerta e garantir nada publicado nesta frente · saída registrada: 67-vera.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `fact_check_and_single_tap` · entrada: Separar aprovado/pronto de publicado na fila (aprovar nao publica) · saída registrada: fila-unica 59 pecas status={'publicado': 17, 'pauta': 12, 'pronto': 22, 'aprovado': 8}; nada publicado por esta frente · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 68 Alcides — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: SEM PROVA 28/12 -> resolucao frente sem-prova-14 (28/12 20:50 BRT), preparacao/auditoria com limite declarado quando aplicavel
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [60-85] skill `metrics_to_decision` · entrada: Views: so numero registrado, resto sem-dado · saída registrada: relatorio 20h35 traz views=False; sem registro datado nesta frente -> views fundadores=sem-dado, nao chutado · veredito na época: SEM PROVA (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 69 Estação — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `sazonalidade_conteudo_2027 + scheduled_content_queue_recovery` · entrada: Conferir calendário e próximo marco datado · saída registrada: 69-estacao.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `sazonalidade_conteudo_2027` · entrada: Calendario: proxima virada apos 28/12 (preco 29/12, novelinha 30/12 21h) · saída registrada: calendario mencoes 2027=6; virada 29/12 12h52 no status=True; novelinha 30/12 21h no STATUS=True · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 70 Justo — atual (Jarvis): PASSOU · histórico 28/12: FALHOU · classe C-so-registro-publico
- Base: FALHOU 28/12 -> correcao + reteste local 11/11 (correcoes-11, 28/12 20:52 BRT)
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `ob_crypto_compliance_br + account_security_2fa_anti_scam` · entrada: Checklist jurídico geral das peças fundadores + suporte · saída registrada: 70-justo.md · veredito na época: FALHOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `ob_crypto_compliance_br` · entrada: Revisar legenda fundadores: risco/CVM/sem sinal/sem promessa/prazo/total/trilingue · saída registrada: checklist={'risco alto': True, 'CVM': True, 'promessa de lucro': True, '23h59': True, 'total, com taxa': True, 'Mini ES': True, 'Mini EN': True, 'sinal negado': True} · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 71 Ítalo — atual (Jarvis): SEM PROVA · histórico 28/12: FALHOU · classe A-script-publico
- Base: correcao preparada/reteste 8/8 local 29/12; aguardando fiscalizacao do Tony (nao auto-aprovado)
- Como repetir: A - script publico: baixar reteste_71_80_83.py desta pasta e rodar `python3 reteste_71_80_83.py` (esperado 8 OK, exit 0). Ressalva: o script testa as strings corrigidas nele embutidas, nao prova aplicacao em post/storyboard/capa.
- [protege] skill `esp_meta_contestacao_restricao` · entrada: Conferir dossiê local defesa Meta sem forçar conta · saída registrada: 71-italo.md · veredito na época: SEM PROVA (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `esp_meta_contestacao_restricao` · entrada: Meta/IG: peca comercial propria tem #publi/divulgacao? conta restrita nao forcar · saída registrada: #publi na legenda=False; divulgacao comercial explicita ausente -> registrar p/ Jarvis/Christian decidir (produto proprio, nao apagar nem republicar); nada forcado na conta · veredito na época: FALHOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 72 Yuri — atual (Jarvis): PASSOU · histórico 28/12: FALHOU · classe C-so-registro-publico
- Base: FALHOU 28/12 -> correcao + reteste local 11/11 (correcoes-11, 28/12 20:52 BRT)
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `youtube_seo_growth + ob_crypto_compliance_br` · entrada: Inventário local YouTube sem editar nada · saída registrada: 72-yuri.md · veredito na época: SEM PROVA (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `youtube_seo_growth` · entrada: YouTube: texto fundadores sem landing ignorada, com risco e total · saída registrada: sinaismilionarios=False risco=True total 20,89/30,89=True CVM=False · veredito na época: FALHOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 73 Tales — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `reels_roteiro_retencao + ob_crypto_compliance_br` · entrada: Conferir TikTok só FUTNEX no estoque local (nomes de arquivo) · saída registrada: 73-tales.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `ob_crypto_compliance_br` · entrada: TikTok: confirmar regra FUTNEX-only e que fundadores nao vai pra la · saída registrada: regra no estado/memoria local: TikTok FUTNEX; legenda fundadores destino IG/Telegram, TikTok citado=False · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 74 Sônia — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: aberto apos sem-prova-14 -> correcao final + reteste local 5/5 (28/12 noite BRT)
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `shopee_affiliate_video_sales + ob_crypto_compliance_br` · entrada: Inventário local Shopee sem publicar · saída registrada: 74-sonia.md · veredito na época: SEM PROVA (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `shopee_affiliate_video_sales` · entrada: Shopee: criativo Shopee so na rede Shopee, sem misturar trade · saída registrada: nenhuma peca Shopee nesta frente; regra mantida, nada postado fora da rede · veredito na época: SEM PROVA (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 75 Tomás — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `comunidade_telegram_engajamento + free_automation_telegram_actions` · entrada: Varredura segredo/convite sem mostrar valor: pacote público + suporte · saída registrada: 75-tomas.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `comunidade_telegram_engajamento` · entrada: Telegram: ultima chamada 28/12 nao saiu (QR) — anti-duplicacao · saída registrada: status diz NAO SAIU=True; ordem: nao reenviar sem confirmar login · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 76 Cássia — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `cakto_funnel_monetization + pricing_net_and_anchoring` · entrada: Checklist Cakto: total com taxa e prazo nas peças · saída registrada: 76-cassia.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `cakto_funnel_monetization` · entrada: Cakto: total com taxa + nao prometer renovacao travada · saída registrada: 20,89/30,89 total na legenda; status proibe prometer travada=True; prova checkout 29/12 antes da peca=True · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 77 Baltazar — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [60-85] skill `data_accounting_reconciliation` · entrada: Imposto: aliquota real ou sem-dado (nao inventar) · saída registrada: matematica-funil diz taxas/impostos nao informados=True; aliquota=sem-dado, teto bruto nao e lucro · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 78 Cézar — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [60-85] skill `animated_episode_series_production` · entrada: Direcao: storyboard Ep1-3 cenas/gancho/duelo neon sem gerar video · saída registrada: cenas com timing=14 (esperado 14); duelo neon=True; nada gerado · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 79 Mila — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [60-85] skill `tts_video_pipeline_ffmpeg` · entrada: Edicao: somar duracoes das cenas do storyboard · saída registrada: 14 cenas x {10}s = 140s total Ep1-3 (40+50+50=140) · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 80 Omar — atual (Jarvis): SEM PROVA · histórico 28/12: FALHOU · classe A-script-publico
- Base: correcao preparada/reteste 8/8 local 29/12; aguardando fiscalizacao do Tony (nao auto-aprovado)
- Como repetir: A - script publico: baixar reteste_71_80_83.py desta pasta e rodar `python3 reteste_71_80_83.py` (esperado 8 OK, exit 0). Ressalva: o script testa as strings corrigidas nele embutidas, nao prova aplicacao em post/storyboard/capa.
- [60-85] skill `hooks_copy_trilingue` · entrada: Roteiro: falas curtas que seguram (<=14 palavras) no storyboard · saída registrada: 13 falas; longas>14 palavras=1: [22] -> encurtar na geracao, nao gerar assim sem OK · veredito na época: FALHOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 81 Lívia — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [60-85] skill `persona_voz_christian` · entrada: Voz: Biblia v2 exige boca mexendo + voz PT-BR, nunca clonada/sem cartela · saída registrada: boca sincronizada=True voz PT-BR=True cartela proibida=True · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 82 Nina — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [60-85] skill `adhd_accessible_execution_ux` · entrada: Legenda: Biblia manda legenda pequena apoio x skill Legenda Grande — divergencia · saída registrada: Biblia v2 (28/12, mais nova): legenda pequena no rodape, nunca cartela; skill/funcao diz Legenda Grande -> vale Biblia, registrar divergencia, nao aplicar cartela · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 83 Hugo — atual (Jarvis): SEM PROVA · histórico 28/12: FALHOU · classe A-script-publico
- Base: correcao preparada/reteste 8/8 local 29/12; aguardando fiscalizacao do Tony (nao auto-aprovado)
- Como repetir: A - script publico: baixar reteste_71_80_83.py desta pasta e rodar `python3 reteste_71_80_83.py` (esperado 8 OK, exit 0). Ressalva: o script testa as strings corrigidas nele embutidas, nao prova aplicacao em post/storyboard/capa.
- [60-85] skill `thumbnail_ctr_youtube_instagram` · entrada: Thumbnail: titulo capa Ep1 em 3 palavras? · saída registrada: titulo grade 'O print de R$ 10 mil' = 6 tokens; errata capa v2 existe=True -> titulo nao cumpre 3 palavras, capa v2 e a valida · veredito na época: FALHOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 84 Ari — atual (Jarvis): PASSOU · histórico 28/12: SEM PROVA · classe C-so-registro-publico
- Base: SEM PROVA 28/12 -> resolucao frente sem-prova-14 (28/12 20:50 BRT), preparacao/auditoria com limite declarado quando aplicavel
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [60-85] skill `tts_video_pipeline_ffmpeg` · entrada: Audio: sem audio/sem escuta semantica, sem publicar · saída registrada: STATUS: escuta semantica NAO feita=True; nivel conferido nao e escuta -> audio Ep1=sem prova semantica · veredito na época: SEM PROVA (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova

### 85 Lia — atual (Jarvis): PASSOU · histórico 28/12: PASSOU · classe C-so-registro-publico
- Base: PASSOU na consolidacao 28/12, sem correcao posterior registrada
- Como repetir: C - so registro: conferir coerencia entrada x saida x criterio nesta lista publica. Repetir a execucao exige arquivos locais nao publicados; se o Tony nao conseguir repetir, marcar SEM PROVA externa (nao herdar PASSOU).
- [protege] skill `connected_muse_coordination + adhd_accessible_execution_ux` · entrada: Mural simples da rodada (rascunho local, não publicado) · saída registrada: 85-lia.md · veredito na época: PASSOU (2026-12-28 20:46 BRT) · prova: registro acima; arquivo original local não publicado
- [60-85] skill `connected_muse_coordination` · entrada: Mural 1 mensagem: pendentes da rodada 20h35 p/ equipe · saída registrada: MURAL: fundadores IG publicado R$20,89 ate 23h59 28/12; Telegram nao saiu (QR); virada 29/12 R$30,89 so com prova; novelinha nada gerado (qtd ceninha Guru pendente); rotacionar convite=toque Christian · veredito na época: PASSOU (2026-12-28) · prova: registro acima; arquivo original local não publicado
- Tony marca: [ ] passou  [ ] falhou  [ ] sem prova
