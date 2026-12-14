# Performance and validation / Desempenho e validação

## Windows x64 · 2026-12-14 · 0.3.8 branch / branch 0.3.8

Production renderer, simulated IPC, Edge, 1280×720. Search and tag filter, median / p95 in ms. One warm-up and ten inputs. Only this table was rerun after integration with f4679a0.

Interface em produção, IPC simulado, Edge, 1280×720. Busca e filtro de tags, mediana / p95 em ms. Um aquecimento e dez entradas. Apenas esta tabela foi medida novamente após a integração com f4679a0.

| Books / Livros | Search / Busca | Filter / Filtro |
| ---: | ---: | ---: |
| 100 | 1.70 / 2.90 | 5.30 / 5.70 |
| 1,000 | 1.35 / 2.50 | 4.55 / 6.60 |
| 10,000 | 2.25 / 3.10 | 6.65 / 8.50 |
| 50,000 | 9.70 / 12.30 | 23.35 / 29.70 |

## Historical comparison / Comparação histórica

The following figures compare two local 0.3.6 builds. The original baseline 1cd709d belongs to a separate local history and is unavailable in the public repository.

Os números abaixo comparam duas builds locais da 0.3.6. A referência 1cd709d pertence a outro histórico local e não está disponível no repositório público.

Synthetic books only. Values are median / nearest-rank p95 in milliseconds. Times include local scheduling noise. With 3, 7 or 10 samples the reported p95 is the maximum. These are operation timings, not a single application speedup.

Somente livros sintéticos. Valores em milissegundos, mediana / p95 pelo posto mais próximo. A carga da máquina influencia os tempos. Em séries de 3, 7 ou 10 amostras, o p95 corresponde ao máximo. Cada ganho vale para a operação indicada.

## Renderer / Interface

Edge headless, production React bundle, simulated IPC, 1280×720. One warm-up and ten alternating inputs per operation, including synchronous layout and excluding paint. Both search terms match all rows. Tags select half. The old tag handler failed on a deferred event, so there is no valid timing.

Edge sem janela, React em produção, IPC simulado, 1280×720. Um aquecimento e dez entradas alternadas por operação. Inclui layout síncrono e exclui pintura. Ambas as buscas retornam tudo. Cada tag retorna metade. O filtro antigo falhava ao acessar o evento adiado, sem tempo válido.

| Books / Livros | Search before / Busca antes | After / Depois | Gain / Ganho | Tag after / Depois |
| ---: | ---: | ---: | ---: | ---: |
| 100 | 9.45 / 11.70 | 2.55 / 4.40 | 3.7× | 6.80 / 9.70 |
| 1,000 | 92.85 / 116 | 2.40 / 3.40 | 38.7× | 6.85 / 7.40 |
| 10,000 | 1359.85 / 1451 | 4.20 / 4.90 | 323.8× | 10.50 / 12.80 |
| 50,000 | 7864.05 / 8331.60 | 16.90 / 20.50 | 465.3× | 39.65 / 42 |

## Catalog / Catálogo

Seven runs. JSON decode with one shared temporary cover path on 10% of rows. Candidate search excludes writing. UUID lookup includes building the index unless marked warm. Excludes CLI startup and rendering.

Sete rodadas. Decodificação de JSON com o mesmo caminho temporário de capa em 10% dos registros. Busca de candidatos sem gravação. A resolução por UUID inclui criar o índice salvo indicação de índice pronto. Exclui inicialização da CLI e renderização.

| Books / Livros | Decode / Decodificação | Candidates / Candidatos | 100 UUID |
| ---: | --- | --- | --- |
| 100 | 8.15/19.36 → 5.65/6.51 | 0.41/0.48 → 0.19/0.20 | 1.10/1.47 → 0.74/0.93 |
| 1,000 | 92.59/128.20 → 51.19/63.34 | 5.80/17.29 → 1.24/1.49 | 10.84/17.00 → 0.55/0.65 |
| 10,000 | 853.59/1455.86 → 468.53/544.27 | 53.76/69.17 → 13.15/14.12 | 240.61/280.67 → 3.53/5.38 |
| 50,000 | 3850.79/4366.99 → 2105.78/2219.52 | 149.69/173.95 → 67.88/73.66 | 631/819.78 → 16.72/18.05 |

Full batch / Lote completo de 10,000 UUIDs · 10254.21/11790.56 → 39.57/52.85 (259×).

Separate warm run / Rodada separada com índice pronto, 100 UUIDs em 50,000 · 675.52/1079.30 → 1.02/2.59 (662×).

## Local sync / Sincronização local

Three runs on predecoded fixtures. Preview assembles matches. Import stages and confirms in SQLite. Replay repeats an existing digest. No USB, network or external service time.

Três rodadas com dados já decodificados. A prévia reúne os vínculos. A importação prepara e confirma no SQLite. A repetição usa um digest existente. Sem USB, rede ou serviço externo.

| Books / Livros | Preview / Prévia | SQLite | Replay / Repetição |
| ---: | --- | --- | --- |
| 100 | 3.34/3.97 → 6.12/6.13 | 36.08/40.31 → 45.32/47.94 | 2.25/2.43 → 2.26/2.41 |
| 1,000 | 47.23/65.75 → 40.09/57.65 | 182.81/191.33 → 256.55/298.67 | 2.27/2.56 → 3.50/3.92 |
| 10,000 | 2281.16/2566.85 → 535.74/593.02 | 2573.02/3002.22 → 4597.03/5701.52 | 2.75/4.02 → 3.71/4.14 |
| 50,000 | 46590/55056.31 → 904.67/2262.69 | 16192.72/16482.18 → 13218.55/17599.08 | 4.14/4.42 → 1.56/1.96 |

SQLite remains the bottleneck. At 10k the median increased 79%. At 50k other final-build runs took 17.26 and 30.74 seconds (the latter during dependency installation). The last 50k median improved 18%, but p95 increased 6.8%. No consistent write gain demonstrated.

SQLite continua sendo o gargalo. Em 10 mil a mediana aumentou 79%. Em 50 mil outras rodadas da versão modificada levaram 17,26 e 30,74 segundos (a última durante instalação de dependências). A mediana final em 50 mil melhorou 18%, mas o p95 aumentou 6,8%. Não há ganho consistente de gravação.

## Scope / Escopo

| Metric / Métrica | Before / Antes | After / Depois | Change / Diferença |
| --- | ---: | ---: | ---: |
| Production lines / Linhas produtivas | 31,569 | 32,571 | +3.2% |
| Production files / Arquivos produtivos | 61 | 61 | 0 |
| Runtime dependencies / Dependências de execução | 6 | 4 | −33% |
| Dev and build / Desenvolvimento e build | 25 | 27 | +8% |
| Bundled runtimes / Ambientes embarcados | Electron + Python | Electron + Python | 0 |
| Processes, idle RAM and CPU / Processos, RAM e CPU em repouso | NM | NM | NM |
| Setup bytes | build failed / falhou | 178,976,768 | NM |
| ZIP bytes | 188,092,213 | 182,875,684 | −2.8% |
| app.asar bytes | 46,376,213 | 1,660,730 | −96.4% |
| Unpacked bytes / Bytes descompactados | 485,693,758 | 441,018,723 | −9.2% |
| Installed bytes / Bytes instalados | NM | NM | NM |
| Startup to interactive / Início até interação | NM | NM | NM |
| Smoke cycle / Ciclo de validação | NM | 666 / 796 ms | NM |
| Tests / Testes | 660 | 689 | +29 |
| Passed / Aprovados | 650 | 685 | +35 |

Counted physical lines including whitespace in tracked Python, TS, TSX and CSS under src and desktop/src excluding tests. CSS formatting accounts for much of the growth. Dependencies are direct manifest entries. Archive reference is the first build available during this work, not a clean baseline build. Nine warm cycles include launch, renderer → preload → service status and exit. NM means not measured. The isolated check exits before steady state, uses no library and does not install or upgrade the system. Initial runs timed out under compiler load.

Contagem física com linhas em branco nos arquivos Python, TS, TSX e CSS versionados em src e desktop/src, excluindo testes. A formatação do CSS explica boa parte do aumento. Dependências diretas dos manifestos. Referência dos pacotes obtida na primeira build disponível durante o trabalho, sem baseline limpo. Nove ciclos aquecidos incluem abertura, consulta de estado da interface ao serviço via preload e encerramento. NM significa não mensurado. O teste isolado termina antes do repouso, sem biblioteca, instalação ou atualização do sistema. Tentativas iniciais excederam o tempo durante a compilação.

## Reproduce / Reproduzir

Use the same machine and the setup in CONTRIBUTING. Run one command at a time. To compare Python, extract src from 1cd709d in a separate directory and point PYTHONPATH at that src for the same scripts. For the old UI use the same harness on the previous renderer, skipping the broken tag step and adjusting selectors for the old view.

Use a mesma máquina e o ambiente do CONTRIBUTING. Execute em sequência. Para comparar Python, extraia src de 1cd709d em diretório separado e aponte PYTHONPATH para esse src com os mesmos scripts. Para a interface anterior use o mesmo teste sobre o renderer antigo, pulando a etapa de tag com falha e ajustando os seletores à visualização antiga.

```powershell
uv run --locked python scripts/benchmark_catalog.py
uv run --locked python scripts/benchmark_sync.py --runs 3
npm --prefix desktop run benchmark
pwsh -NoProfile -File scripts/test-electron-package.ps1
```
