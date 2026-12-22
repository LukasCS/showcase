/**
 * Portuguese texts of the site: a machine-assisted translation of content/projects.ts and of the page texts in
 * content/i18n/en.ts. Every page in this language says so in a visible note (ui['translation.note']).
 * Project names, product names, code, commands and every number are kept as in the English; test/i18n.test.ts
 * compares the keys, the {placeholders} and the digits with the English.
 * Texts shown inside the projects' own apps (button labels, puzzle titles) may stay in English on purpose.
 *
 * Use: `ui` holds the page texts with {placeholders}; `localize(project)` returns a project with its texts in
 * this language; anything missing stays in English.
 */
import type { Project } from '../projects';

export const STATUS = 'machine-assisted translation' as const;
export const LANG = 'pt' as const;

export const ui = {
  "meta.title": "Found Skills: um projeto por habilidade",
  "meta.titleTemplate": "%s · Found Skills",
  "meta.description": "{count} projetos concluídos, cada um feito para aprender e mostrar uma habilidade: jogos, ferramentas e backends que você pode testar no navegador.",
  "nav.skip": "Pular para o conteúdo",
  "nav.projects": "Projetos",
  "nav.github": "GitHub",
  "nav.language": "Idioma",
  "foot.finished": "{count} de {planned} projetos planejados estão concluídos. Cada um foi visto funcionando antes de entrar nesta lista.",
  "foot.builtWith": "Feito com Next.js como arquivos estáticos.",
  "foot.source": "Código-fonte deste site",
  "home.eyebrow": "Lukas Brkovic Leighton · Um projeto por habilidade",
  "home.title": "É mais fácil acreditar em uma habilidade quando você pode brincar com ela.",
  "home.lead": "Uma lista de {planned} habilidades que as vagas de emprego pedem, e um projeto para cada uma: pequeno, concluído e útil ou divertido. {count} estão prontos. {live} deles rodam aqui mesmo no navegador.",
  "grid.heading": "Projetos",
  "grid.all": "Todos",
  "grid.filterGroup": "Filtrar os projetos",
  "grid.onlyLive": "Só o que roda no navegador",
  "grid.countAll": "Todos os {count} projetos",
  "grid.countSome": "{shown} de {count} projetos",
  "grid.none": "Nada atende aos dois filtros. Remova um.",
  "kind.game": "Jogos",
  "kind.tool": "Ferramentas",
  "kind.library": "Bibliotecas",
  "kind.backend": "Backends",
  "kind.learning": "Aprender jogando",
  "card.live": "Roda no navegador",
  "card.recorded": "Uma execução gravada para assistir",
  "card.noLive": "Roda com um comando",
  "project.eyebrow": "Habilidade {row} do plano: {skill}",
  "project.eyebrowExtra": "Além do plano: {skill}",
  "project.readCode": "Ler o código",
  "project.what": "O que é",
  "project.noAddress": "Sem endereço público.",
  "project.checked": "Como foi verificado",
  "project.stack": "Feito com",
  "project.pictures": "Imagens",
  "project.otherProjects": "Outros projetos",
  "project.before": "Anterior",
  "project.next": "Próximo",
  "project.backTo": "Voltar para",
  "project.allProjects": "todos os projetos",
  "demo.title": "Teste aqui",
  "demo.stop": "Parar",
  "demo.start": "Iniciar {name} nesta página",
  "demo.loadsFrom": "Carrega de",
  "demo.iframeTitle": "{name}, em execução",
  "notFound.title": "Não há nenhuma página neste endereço.",
  "notFound.lead": "O projeto pode ter sido renomeado.",
  "notFound.link": "Todos os projetos estão listados na página inicial.",
  "translation.note": "Tradução assistida por máquina."
} as const;

type Texts = {
  skill: string;
  tagline: string;
  summary: string[];
  checks: string[];
  noLive?: string;
  liveLabel?: string;
  shots?: Record<string, string>;
};

export const texts: Record<string, Texts> = {
  "one-query-world": {
    "skill": "PostgreSQL",
    "tagline": "Um roguelike cuja lógica inteira é SQL.",
    "summary": [
      "O cliente lê uma tecla, envia uma consulta e imprime a resposta. Todo o resto acontece dentro do PostgreSQL: a caverna é gerada, os monstros encontram o caminho com uma consulta recursiva, o campo de visão é calculado, a tela é desenhada, a segurança em nível de linha mantém os outros jogadores de fora e LISTEN/NOTIFY avisa quem estiver assistindo.",
      "Construí-lo revelou quatro bugs de banco de dados que valem ser contados, entre eles um plano de consulta que nunca terminava e dados que dependiam de ids seriais."
    ],
    "checks": [
      "Um bot joga seis cavernas inteiras usando as três funções de jogador e vence cinco.",
      "29 testes contra um PostgreSQL 17 real, também no GitHub Actions."
    ],
    "liveLabel": "Jogar no navegador",
    "shots": {
      "one-query-world-1": "O bot saiu da caverna 1 no navegador: PostgreSQL 17.5 na aba, profundidade 3/3, 17 abates, turno 238.",
      "one-query-world-2": "8 formas de trapacear enviadas como a jogadora ana, cada uma recusada pelo banco com permission denied."
    }
  },
  "arcade-in-a-box": {
    "skill": "Docker",
    "tagline": "Cinco jogos, oito contêineres, um comando. A menor imagem vence.",
    "summary": [
      "Cada jogo vive em seu próprio contêiner, construído de um jeito diferente: um servidor web próprio em C (imagem de 92 kB), Rust, Go, nginx e Python (176 MB). Um lobby é a única porta de entrada; um serviço de pontuação guarda os recordes em um volume; um contêiner que roda uma única vez mede a tabela de tamanhos de imagem.",
      "Todo contêiner tem sistema de arquivos somente leitura, nenhuma capability do Linux e nenhum usuário root, e os jogos ficam em uma rede sem saída. A página aqui é uma cópia estática do mesmo lobby e dos mesmos jogos."
    ],
    "checks": [
      "39 verificações: o Docker é consultado sobre cada contêiner, cada jogo é jogado até o fim no Chrome, as pontuações sobrevivem a desligar e religar.",
      "Os sete contêineres param em cerca de 1 segundo; um contêiner de jogo não consegue acessar a internet nem gravar seus arquivos.",
      "A mesma execução passa no runner Linux do GitHub. A11y Sheriff: 0 infrações."
    ],
    "liveLabel": "Jogar a cópia estática",
    "shots": {
      "arcade-in-a-box-1": "O lobby: cinco jogos com a saúde de seus contêineres, a tabela de tamanhos de imagem e os recordes.",
      "arcade-in-a-box-2": "O quebra-cabeça deslizante jogado dentro do lobby, com a pontuação salva pelo contêiner de pontuação."
    }
  },
  "podpets": {
    "skill": "Kubernetes",
    "tagline": "Um bichinho virtual que é um pod do Kubernetes. Seu estômago é o limite de memória.",
    "summary": [
      "Um recurso personalizado chamado Pet descreve o bichinho, e um operador próprio cuida dele. A cada segundo o bichinho usa mais memória: essa é a sua fome. Alimente-o e a memória é liberada. Esqueça de alimentá-lo e o kernel o interrompe por usar memória demais, e o bichinho desmaia. Apague o pod dele e ele também desmaia, depois acorda em um novo pod após um breve descanso.",
      "kubectl get pets mostra espécie, humor, fome e quantas vezes ele desmaiou, e os eventos contam a história: Born, Awake, Fed, Fainted, Revived."
    ],
    "checks": [
      "13 de 13 verificações em um cluster k3s real (v1.31.4) em Docker no notebook: um pod acordado 1,5 s após o Pet, alimentado em 0,2 s, morto de fome pelo kernel em 5,6 s.",
      "Rodá-lo aqui revelou uma imagem sem o módulo json que derrubava o operador; corrigido."
    ],
    "liveLabel": "Ver a última execução",
    "shots": {
      "podpets-1": "A última execução: quatro tempos, kubectl get pets com uma capivara acordada e um hamster desmaiado, as 13 verificações e o log do operador."
    }
  },
  "boss-bars": {
    "skill": "Observabilidade",
    "tagline": "Serviços em execução como chefes de raide, com barras de vida feitas de seus traces.",
    "summary": [
      "Quatro serviços enviam spans do OpenTelemetry. Um coletor os conta, regras do Prometheus transformam as contagens em vida a cada dois segundos e disparam alertas, o Alertmanager os informa ao painel e o Grafana faz gráficos dos mesmos números. Três botões por chefe o quebram de verdade: lento, erros, derrubado.",
      "O painel indica a origem do problema e suas vítimas: com oracle fora do ar, gate é afetado por forge e forge por oracle. Um chefe que ninguém mais alcança aparece como silencioso, não como culpado. A página publicada reproduz uma gravação de uma execução real."
    ],
    "checks": [
      "31 verificações no notebook e no runner do GitHub Actions: a stack sobe, o Chrome ataca dois chefes, e barras, veredictos, alertas e recuperação são aguardados.",
      "9 testes da lógica de veredicto; o Prometheus informa as 9 regras como saudáveis; os cinco painéis do Grafana têm dados.",
      "Os traces são contados, não armazenados: nenhuma chamada individual pode ser aberta. A11y Sheriff: 0 infrações."
    ],
    "liveLabel": "Assistir à raide gravada",
    "shots": {
      "boss-bars-1": "Oracle derrubado: oracle é apontado como a origem, forge e gate como suas vítimas, vault está bem.",
      "boss-bars-2": "O painel do Grafana: vida, chamadas, falhas e o percentil 95 ao longo do tempo, com os alertas marcados."
    }
  },
  "dungeonmaster-mcp": {
    "skill": "Servidores MCP",
    "tagline": "Um mundo de texto cujas ferramentas deixam qualquer agente de IA ser o mestre do jogo.",
    "summary": [
      "Um servidor Model Context Protocol com 18 ferramentas, 4 recursos e um prompt. O agente conta a história; o servidor guarda os fatos: quem está onde, o que há na bolsa, o que os dados com semente disseram. Uma ferramenta que não consegue fazer o que foi pedido responde com o que funcionaria no lugar.",
      "Uma segunda tela mostra aos jogadores a mesa sem os segredos do mestre do jogo."
    ],
    "checks": [
      "58 testes, a maioria contra o servidor rodando como processo próprio.",
      "Uma sessão real com agente: 17 chamadas de ferramenta, nenhuma recusada. A transcrição está no repositório.",
      "A tela dos jogadores aberta no Chrome: 6 verificações."
    ],
    "liveLabel": "Chamar as ferramentas no navegador",
    "shots": {
      "dungeonmaster-mcp-1": "A tela dos jogadores de uma aventura em andamento.",
      "dungeonmaster-mcp-2": "O servidor e o SDK MCP no navegador: a sessão gravada repetida, 16 de 16 respostas iguais às gravadas."
    }
  },
  "terraworld": {
    "skill": "Terraform",
    "tagline": "Provider Terraform próprio que constrói um mundo de voxels; terraform plan mostra o diff.",
    "summary": [
      "resource \"world_castle\" coloca um castelo de blocos em um arquivo de mundo. Levante uma muralha na configuração e terraform plan lista os blocos que adiciona, com uma vista lateral da mudança. Apague à mão o arquivo de um castelo e o próximo apply o reconstrói.",
      "Um visualizador no navegador desenha o mundo a partir do state: três castelos, 1.314 blocos, girar e dar zoom."
    ],
    "checks": [
      "23 de 23 verificações com o terraform CLI real (v1.14.9): plan, apply, drift e destroy, em Docker no notebook e no GitHub Actions.",
      "O visualizador no Chrome: 3 castelos, 1.314 blocos, girar e dar zoom o redesenham."
    ],
    "liveLabel": "Girar o mundo",
    "shots": {
      "terraworld-1": "O visualizador desenhando três castelos de blocos a partir do state do Terraform."
    }
  },
  "courtroom": {
    "skill": "LangChain e LangGraph",
    "tagline": "Três agentes de IA levam um dilema moral a julgamento, e você é o júri.",
    "summary": [
      "Um promotor e um advogado de defesa argumentam em turnos, um juiz mantém a ordem e instrui o júri, e o grafo do LangGraph pausa com interrupt até você dar o veredicto; então o juiz encerra o caso. O juiz também corta qualquer fala que passe do limite de palavras.",
      "Os agentes rodam em um modelo aberto gratuito no seu próprio computador via Ollama, sem API paga. A demo pública reproduz julgamentos roteirizados e avisa isso."
    ],
    "checks": [
      "Primeira execução com um modelo real no notebook: llama3.2:3b, mediana de 3,39 s por fala, 68 tokens/s; um julgamento inteiro no Chrome, 6 de 6.",
      "30 testes e 6 verificações de página em Docker e no GitHub Actions. O modelo 3B passou do limite de palavras em todas as falas."
    ],
    "liveLabel": "Assistir a um julgamento roteirizado",
    "shots": {
      "courtroom-1": "Um julgamento escrito pelo llama3.2:3b: o promotor e a defesa discutem o caso do carro autônomo."
    }
  },
  "100k": {
    "skill": "Go",
    "tagline": "Um servidor de lobby em Go que segurou 100.000 jogadores WebSocket em um processo.",
    "summary": [
      "Cada jogador é uma conexão WebSocket, sentado em uma sala de 8. O servidor responde aos pings e repassa as linhas de chat aos outros 7. O código WebSocket usa apenas a biblioteca padrão do Go.",
      "Um perfil de heap mostrou que o servidor HTTP padrão mantinha 8 KB de buffers por conexão após o upgrade. Um handshake próprio reduziu a memória com 100.000 jogadores de cerca de 1,7 GB para menos de 0,7 GB."
    ],
    "checks": [
      "100.000 jogadores mantidos por 60 s por um processo no notebook (Docker, 4 CPUs): 0 falhas, 664.035 de 664.035 pings respondidos, 659 a 684 MB, ida e volta p99 de 3,13 ms.",
      "14 verificações: testes de race, duas execuções menores e a página ao vivo no Chrome entrando como jogador e conversando no chat."
    ],
    "liveLabel": "Assistir à execução gravada",
    "shots": {
      "100k-1": "A página de gráficos reproduzindo a execução: as conexões sobem até 100.000, a memória até cerca de 680 MB."
    }
  },
  "chilegraph": {
    "skill": "GraphQL",
    "tagline": "Uma API GraphQL sobre os terremotos, o clima e os feriados do Chile.",
    "summary": [
      "Três feeds públicos por trás de um único schema. Uma única requisição pode perguntar quais terremotos ocorreram perto de uma cidade, como está o clima lá agora e se o dia foi feriado. Uma subscription reproduz as últimas horas e depois envia cada novo terremoto uma vez.",
      "Quinze resolvers de clima viram uma única requisição, um feed com falha deixa em branco apenas os próprios campos, e uma requisição que poderia custar demais é recusada antes de qualquer coisa rodar. O motor roda na aba do navegador e, sem mudanças, por trás de um servidor Node com server-sent events."
    ],
    "checks": [
      "15 testes contra respostas gravadas dos feeds reais, também em um contêiner Node 24.",
      "41 verificações no Chrome: na aba, contra o servidor Node e nos feeds ao vivo. A página publicada é conferida com o mesmo script.",
      "A11y Sheriff: 0 infrações após uma correção."
    ],
    "liveLabel": "Consultar o grafo",
    "shots": {
      "chilegraph-1": "Um mapa do Chile com os terremotos recentes como círculos e quinze cidades com sua temperatura, ao lado de uma caixa com uma requisição GraphQL.",
      "chilegraph-2": "O feed ao vivo sob o mapa: dois terremotos reproduzidos listados com magnitude, local e cidade mais próxima."
    }
  },
  "zoo-keeper": {
    "skill": "MLOps",
    "tagline": "Um modelo pequeno que se retreina toda semana, com alarme de drift, canário e rollbacks.",
    "summary": [
      "O modelo prevê quais jogadores de um jogo online voltam na semana seguinte. Toda semana ele pontua os jogadores ativos, compara o canário da semana anterior com o campeão usando um teste pareado, verifica se há drift e retreina. O MLflow registra cada execução e mantém o campeão e o desafiante como aliases no registro.",
      "Nas 12 semanas simuladas, um patch do jogo dispara o alarme de drift na semana 7, e um bug de exportação que passa no filtro offline é pego pelo seu canário e revertido na semana 11."
    ],
    "checks": [
      "11 de 11 verificações no notebook: 25 execuções no MLflow, 13 versões, 9 promoções, 2 rollbacks; o modelo quebrado nunca atendeu requisições.",
      "A divisão de tráfego enviou 10,2% de 3.000 jogadores ao canário, com 3.000 de 3.000 respostas iguais ao registro."
    ],
    "liveLabel": "Ver as 12 semanas",
    "shots": {
      "zoo-keeper-1": "Acurácia do campeão ao longo de 12 semanas: a queda na semana 7, as colunas do alarme de drift e os rollbacks, com a tabela semana a semana."
    }
  },
  "latam-job-report": {
    "skill": "ETL e pipelines de dados",
    "tagline": "Vagas de 9 países da América Latina, limpas em DuckDB e um relatório semanal.",
    "summary": [
      "Extrair, carregar, transformar, verificar, relatar: cada dia chega como um arquivo, é carregado em uma transação e é limpo com SQL. Nomes de países em três idiomas, salários em moeda local, mínimo e máximo trocados e republicações são todos corrigidos, e dez regras de qualidade de dados barram um dia ruim com código de saída 3.",
      "O relatório roda sobre vagas reais do Get on Board, um site de vagas de tecnologia da América Latina, lidas pela sua API pública: 596 vagas abertas em 2026-12-11, 318 vagas distintas em 12 semanas depois de deixar de lado as vagas fora dos 9 países e as republicações. Uma amostra sintética, bagunçada de propósito, alimenta os testes e as medições de tempo."
    ],
    "checks": [
      "No notebook em Docker: todas as contagens de linhas da amostra de novo (5.571 linhas brutas, 5.213 vagas), o backfill de 84 dias em 5,2 a 5,8 s, check.sh 8 de 8.",
      "O relatório real reconstruído a partir do snapshot commitado é igual ao publicado; 11 verificações no Chrome."
    ],
    "liveLabel": "Abrir o relatório",
    "shots": {
      "latam-job-report-1": "O relatório semanal sobre vagas reais do Get on Board: 32 vagas na semana de 30 de nov., vagas por semana e países."
    }
  },
  "coin-flip-casino": {
    "skill": "Estatística e testes A/B",
    "tagline": "Aprenda testes A/B perdendo neles primeiro.",
    "summary": [
      "Três joguinhos sobre as formas como um experimento engana: olhar o resultado vezes demais, rodá-lo com poucos visitantes e distinguir uma diferença real da sorte. Os jogos rodam experimentos simulados no navegador enquanto você assiste.",
      "Por baixo há uma biblioteca de estatística sem dependências: um teste z, intervalos de confiança, tamanho de amostra e poder estatístico."
    ],
    "checks": [
      "Na página publicada: espiar 20 vezes dá 25,8 % de falsos vencedores, uma única olhada cerca de 5 em 100; tamanho da amostra 3.841; poder 81 %.",
      "10 testes unitários, também no GitHub Actions."
    ],
    "liveLabel": "Jogar",
    "shots": {
      "coin-flip-casino-1": "O primeiro jogo do cassino: a armadilha de espiar.",
      "coin-flip-casino-2": "O segundo jogo do cassino: quantos visitantes bastam."
    }
  },
  "audit-quest": {
    "skill": "Compliance",
    "tagline": "Analisa um repositório e uma conta de nuvem e mapeia as evidências para SOC 2 e ISO 27001.",
    "summary": [
      "32 verificações: segredos nos arquivos e no histórico do git, arquivos de chave, permissões de token de CI, MFA, chaves de acesso antigas, buckets públicos, SSH aberto, bancos de dados sem criptografia e mais. Cada uma é mapeada para 12 controles do SOC 2 e 21 da ISO/IEC 27001:2022, e o resultado é um relatório HTML e um arquivo JSON de evidências.",
      "Só biblioteca padrão, sem API de nuvem: o lado da conta lê uma descrição em JSON. O relatório diz claramente que passar em todas as verificações não torna um sistema conforme."
    ],
    "checks": [
      "9 de 9 no notebook: o script de verificação em Docker, 32 verificações nas evidências, o filtro do relatório no Chrome.",
      "Ele analisa o próprio repositório no GitHub Actions; essa análise fez os workflows fixarem a versão de cada action."
    ],
    "liveLabel": "Ler o relatório de demonstração",
    "shots": {
      "audit-quest-1": "O relatório de demonstração: caixas de resumo para SOC 2, ISO 27001 e as 32 verificações, depois os controles do SOC 2 com suas evidências em falha."
    }
  },
  "will-it-reject-me": {
    "skill": "scikit-learn",
    "tagline": "Um classificador sobre as minhas próprias candidaturas a vagas, avaliado com honestidade.",
    "summary": [
      "Quatro modelos do scikit-learn tentam dizer quais das minhas candidaturas serão rejeitadas em até cinco dias. Em 115 candidaturas respondidas, o melhor deles não é melhor que a sorte, e o relatório mostra isso em vez de esconder.",
      "Validação cruzada agrupada por empresa, um teste de permutação que repete a escolha do melhor modelo, uma verificação com dados inventados em que a verdade é conhecida, e o número de candidaturas necessário para saber mais. Só são publicados totais."
    ],
    "checks": [
      "6 testes, um deles provando que uma empresa nunca fica dos dois lados de uma divisão.",
      "11 verificações no Chrome na página gerada e na página publicada.",
      "A11y Sheriff: 0 infrações."
    ],
    "liveLabel": "Ler o relatório",
    "shots": {
      "will-it-reject-me-1": "O relatório: a resposta, quatro totais, um gráfico de quatro modelos dentro da faixa da sorte, e tabelas.",
      "will-it-reject-me-2": "O gráfico dos quatro modelos no modo escuro."
    }
  },
  "jobsapp-public": {
    "skill": "FastAPI",
    "tagline": "Um servidor FastAPI que roda dentro da aba do seu navegador.",
    "summary": [
      "Uma parte limpa do meu próprio app de busca de emprego, com uma pessoa inventada e vagas inventadas. Cada vaga recebe uma nota de 0 a 100 e uma frase para cada ponto, um currículo sob medida é feito reordenando o conteúdo, e cada currículo é verificado em busca de habilidades e números que o currículo principal não mostra.",
      "A página publicada carrega a aplicação Python real (FastAPI, Pydantic, SQLite) na aba e mostra cada requisição que ela responde. O mesmo código roda sem mudanças como um servidor normal."
    ],
    "checks": [
      "12 testes com o cliente de teste do FastAPI, um deles pela ponte sem socket que a aba usa.",
      "A mesma visita no Chrome duas vezes, dentro da aba e contra o servidor real: 41 de 41. 20 de 20 na página publicada.",
      "A11y Sheriff: 0 infrações na página inicial."
    ],
    "liveLabel": "Usar o app",
    "shots": {
      "jobsapp-public-1": "A lista de vagas, com a melhor nota primeiro, e um painel à direita listando cada requisição que a página enviou à API.",
      "jobsapp-public-2": "A verificação do currículo, em vermelho: encontrou Kubernetes e o número 4.000, que o currículo principal não mostra."
    }
  },
  "a11y-sheriff": {
    "skill": "Playwright",
    "tagline": "Percorre um site e registra o que deixa pessoas de fora.",
    "summary": [
      "Um crawler em Playwright que abre cada página em um navegador real, a testa contra regras de acessibilidade (contraste, armadilhas de teclado, tamanhos de alvo, ordem dos títulos e mais) e escreve um relatório com uma imagem de cada infração, das piores para as menores.",
      "Os outros projetos deste site passaram por ele antes de serem publicados. Este site também."
    ],
    "checks": [
      "Contra seus dois sites de teste publicados: 19 infrações na Bad Bakery, 0 na Good Bakery, 0 no próprio relatório.",
      "13 testes com um navegador real, também no GitHub Actions, que publica os dois relatórios a cada push."
    ],
    "liveLabel": "Ler um relatório",
    "shots": {
      "a11y-sheriff-1": "Um relatório do xerife com suas infrações em ordem.",
      "a11y-sheriff-2": "Um achado como o relatório o mostra: texto com contraste insuficiente."
    }
  },
  "deadlock-zoo": {
    "skill": "MySQL",
    "tagline": "Oito bugs de bloqueio e isolamento atrás do vidro. Aperte o botão e veja-os morder.",
    "summary": [
      "Cada exposição roda duas transações reais contra um MySQL real e mostra, passo a passo, onde elas esperam, falham ou perdem dados: um deadlock, uma atualização perdida, uma leitura suja, write skew, um gap lock e mais três. Um segundo botão roda a mesma história com a correção. Nada é gravado ou simulado."
    ],
    "checks": [
      "As 8 exposições acionadas dos dois jeitos no Chrome: o problema acontece como descrito, e não acontece com a correção.",
      "18 testes contra um MySQL 8.4 real, também no GitHub Actions."
    ],
    "liveLabel": "Ver a execução gravada",
    "shots": {
      "deadlock-zoo-1": "A exposição do deadlock no zoológico, com os comandos das duas sessões.",
      "deadlock-zoo-2": "A exposição do gap lock no zoológico.",
      "deadlock-zoo-3": "A página de reprodução: as 8 exposições executadas das duas formas no MySQL 8.4, com os veredictos."
    }
  },
  "deckless": {
    "skill": "C# e .NET",
    "tagline": "Troque cenas do OBS de dentro de um jogo com atalhos globais, sem Stream Deck.",
    "summary": [
      "Um app de bandeja do Windows em C# que registra atalhos com RegisterHotKey, para que funcionem enquanto um jogo está em foco, e controla o OBS pela sua API WebSocket: ir para uma cena, voltar para a anterior ou avançar para a próxima. Ele mesmo fala o protocolo obs-websocket 5, incluindo o handshake com senha, e se reconecta quando o OBS reinicia.",
      "deckless-cli roda o mesmo código em um terminal no Windows, macOS e Linux."
    ],
    "checks": [
      "Contra um OBS 33 real no notebook: atalhos pressionados com outra janela em foco trocaram a cena 40 de 40 vezes; reconectou depois que o OBS reiniciou. 13 de 13.",
      "40 testes xUnit e 12 verificações de linha de comando contra um servidor OBS falso, também no GitHub Actions."
    ],
    "liveLabel": "Ver a execução gravada",
    "shots": {
      "deckless-1": "A imagem do próprio OBS da saída de programa depois de F22 com o app da bandeja rodando: Starting Soon.",
      "deckless-2": "A página de reprodução: compilação, 40 testes, deckless-cli e os atalhos contra um OBS 33 real, 13 de 13."
    }
  },
  "dbt-job-report": {
    "skill": "dbt",
    "tagline": "Pipeline do relatório de vagas em dbt: 11 modelos, 33 testes de dados e um site de docs.",
    "summary": [
      "A mesma limpeza do LatAm Tech Job Report, escrita como modelos dbt sobre DuckDB: staging, core e quatro marts semanais, com seeds para as tabelas de referência, testes de dados em cada regra e dois testes unitários. Uma vaga com data no futuro ou um id duplicado interrompe o build.",
      "dbt docs generate escreve a documentação como um único arquivo HTML que abre offline, com a linhagem de cada modelo."
    ],
    "checks": [
      "dbt build PASS=53, sem nenhum aviso ou erro, 2,7 a 3,4 s no notebook; check.sh 7 de 7.",
      "Na amostra e nas vagas reais do Get on Board, as 8 tabelas são iguais às do pipeline simples linha por linha (EXCEPT ALL nos dois sentidos); o site de docs verificado no Chrome."
    ],
    "liveLabel": "Abrir o site de docs",
    "shots": {
      "dbt-job-report-1": "O site de docs gerado pelo dbt no modelo de vagas, com suas colunas."
    }
  },
  "arena-de-sal": {
    "skill": "Rust",
    "tagline": "Um mundo de areia caindo em Rust e WebAssembly.",
    "summary": [
      "Dez materiais, entre eles sal, água, salmoura, vapor, lava, óleo e plantas, cada um com algumas regras simples por célula. Juntos eles fazem o que acontece nos salares do Atacama: a salmoura afunda abaixo da água doce, o sol a evapora e fica para trás uma crosta de sal. Pinte com o ponteiro e observe.",
      "Cerca de 500 linhas de Rust sem dependências; o arquivo WebAssembly tem 33 KB."
    ],
    "checks": [
      "Na página publicada: 120 quadros por segundo, nenhum erro no console, pintar com o ponteiro funciona.",
      "7 testes em Rust, também no GitHub Actions."
    ],
    "liveLabel": "Jogar",
    "shots": {
      "arena-de-sal-1": "A cena do vulcão em Arena de Sal.",
      "arena-de-sal-2": "A cena do lago de sal em Arena de Sal."
    }
  },
  "jam-board": {
    "skill": "Django",
    "tagline": "Organiza game jams, com um ranking justo com jogos que têm poucas avaliações.",
    "summary": [
      "Um site em Django com as quatro fases de uma jam: um tema secreto, entrega, uma semana de votação, resultados. Três amigos dando 5 não vencem trinta desconhecidos dando 4,6: cada média é puxada em direção à média da jam, com força quando há poucas avaliações e quase nada quando há muitas.",
      "As regras que nunca podem ser quebradas são restrições do banco de dados, e a demo ao vivo é um snapshot que o site escreve de si mesmo."
    ],
    "checks": [
      "51 testes, um deles um percurso completo em um navegador real.",
      "A imagem Docker foi construída e executada.",
      "A11y Sheriff: 0 infrações em 24 páginas."
    ],
    "liveLabel": "Abrir o snapshot",
    "shots": {
      "jam-board-1": "Os resultados de uma jam encerrada: colocações, notas ajustadas e o melhor jogo por critério.",
      "jam-board-2": "Avaliando um jogo de 1 a 5 nos critérios da jam."
    }
  },
  "raft-royale": {
    "skill": "Sistemas distribuídos",
    "tagline": "Um cluster Raft que você está convidado a quebrar.",
    "summary": [
      "Cinco nós chegam a um acordo sobre um log com uma implementação própria do algoritmo Raft. Mate o líder, corte a rede em duas, solte um chaos monkey: a página mostra o que cada servidor acredita, e um árbitro verifica as quatro regras de segurança do artigo do Raft a cada passo."
    ],
    "checks": [
      "Na página publicada: eleição, escritas, um líder morto, uma divisão com dois líderes, recuperação até cinco logs iguais.",
      "14 testes, entre eles 300 guerras aleatórias com 0 regras quebradas.",
      "Três quebras propositais do algoritmo foram todas pegas pelos testes."
    ],
    "liveLabel": "Quebrar",
    "shots": {
      "raft-royale-1": "Uma rede cortada em duas: o líder antigo no lado menor, um novo líder eleito no lado maior.",
      "raft-royale-2": "Raft Royale com o chaos monkey solto."
    }
  },
  "chat-plays": {
    "skill": "Kafka",
    "tagline": "Uma multidão guia um rover pelo campo com votos, e cada voto é contado exatamente uma vez.",
    "summary": [
      "Cinco mil espectadores simulados votam a cada dois segundos; cada voto passa pelo Kafka. Dois contadores os somam e gravam as novas contagens e a sua posição de leitura em uma única transação. Eles podem ser derrubados no meio de uma escrita e ainda assim contar cada voto uma vez.",
      "Medido com os contadores se derrubando em pontos aleatórios: 360.757 votos enviados, 360.757 contados ao longo de 232 quedas. O mesmo teste sem a transação contou 51.028 votos duas vezes. A página publicada reproduz uma gravação de uma execução real."
    ],
    "checks": [
      "29 verificações no notebook e no runner do GitHub Actions: uma prova nos dois modos, o jogo ao vivo no Chrome com os dois contadores derrubados pela página.",
      "16 testes unitários do juiz, das regras do jogo, da multidão e do painel.",
      "Um broker com fator de replicação 1: exatamente uma vez apesar das quedas dos contadores, não apesar da perda do broker. A11y Sheriff: 0 infrações."
    ],
    "liveLabel": "Assistir à execução gravada",
    "shots": {
      "chat-plays-1": "O jogo ao vivo: o campo, os votos da última rodada e enviados contra contados em cada rodada.",
      "chat-plays-2": "A página da gravação com seus controles de reprodução e a comparação medida das duas formas de escrita."
    }
  },
  "one-ms-leaderboard": {
    "skill": "Redis",
    "tagline": "Um milhão de jogadores, e a sua posição em menos de um milissegundo.",
    "summary": [
      "As três coisas que quase todo jogo online precisa do Redis, construídas e medidas: um ranking em um sorted set, um limitador de taxa imune a condições de corrida e uma fila de matchmaking que nunca coloca um jogador em duas partidas, as duas últimas com um script Lua cada. A página mostra o tempo de cada chamada."
    ],
    "checks": [
      "Com 1.000.000 de jogadores no placar: uma consulta de posição leva 0,37 ms na mediana. 200 requisições no mesmo instante contra um limite de 10: exatamente 10 passam.",
      "11 testes contra um Redis real, também no GitHub Actions."
    ],
    "liveLabel": "Ver a execução gravada",
    "shots": {
      "one-ms-leaderboard-1": "A página do ranking com o tempo de cada chamada ao Redis.",
      "one-ms-leaderboard-2": "20 pedidos de uma vez: o limitador deixa passar exatamente 5, numa execução gravada.",
      "one-ms-leaderboard-3": "A página de reprodução: um milhão de jogadores no Redis, o registro do servidor e as chamadas de posição medidas."
    }
  },
  "excel-dungeon": {
    "skill": "Excel (avançado)",
    "tagline": "Um dungeon crawler que roda em fórmulas de planilha, com LAMBDA, Power Query e macros.",
    "summary": [
      "Digite movimentos em uma célula e cerca de 8.700 fórmulas calculam as lutas, chaves, portas, ouro e a névoa de guerra. O mesmo jogo também é uma única fórmula: funções LAMBDA nomeadas aplicadas aos movimentos com REDUCE, o mapa desenhado com MAKEARRAY e uma célula que diz se os dois motores concordam.",
      "O Power Query carrega novos níveis a partir de arquivos de texto. A pasta de trabalho com macros adiciona botões de movimento, setas do teclado na planilha do jogo, Desfazer e um carregador de níveis; a pasta de trabalho simples não tem nenhuma macro."
    ],
    "checks": [
      "410 partidas de teste batem com uma cópia das regras em Python no LibreOffice e no Excel real, célula por célula; o Excel real revelou um limite de 255 caracteres no CHOOSE, corrigido com HSTACK.",
      "Power Query 5 de 5 e todas as macros 12 de 12 em um Excel oculto no notebook."
    ],
    "liveLabel": "Jogar a planilha no navegador",
    "shots": {
      "excel-dungeon-1": "A planilha Dungeon depois de 40 movimentos: o mapa com névoa, HP, ouro, chaves e o último evento.",
      "excel-dungeon-2": "As fórmulas da planilha recalculadas no navegador após a solução guardada: You escaped! Score: 80."
    }
  },
  "death-heatmap": {
    "skill": "Game design e design de níveis",
    "tagline": "Cinco fases de plataforma, documento de design e telemetria de onde os jogadores morrem.",
    "summary": [
      "Bots de playtest com três níveis de habilidade jogaram cada versão de cada fase, 5.600 tentativas no total, e cada morte foi guardada com seu local e sua causa. Os mapas de calor mostraram o que mudar: um espinho dois blocos depois de um buraco, um teto que não deixava espaço para pular. O documento de design explica por que cada fase mudou e o que os números fizeram.",
      "Os playtesters são bots, um modelo do erro humano e não uma medição dele. O jogo registra as mortes de quem o joga no mesmo formato."
    ],
    "checks": [
      "O playtest com semente fixa, rodado de novo no notebook, gerou os 14 arquivos de telemetria, o resumo, os mapas de calor e as duas tabelas de resultados idênticos byte a byte.",
      "Jogado no Chrome com teclas reais: andar, morrer no primeiro espinho, a morte salva, o mapa de calor exibido, pular."
    ],
    "liveLabel": "Jogar",
    "shots": {
      "death-heatmap-1": "A primeira fase depois de uma morte, com o mapa de calor brilhando em volta do primeiro espinho.",
      "death-heatmap-2": "O relatório de playtest com taxas de conclusão por versão e o mapa de calor de cada versão."
    }
  },
  "shader-aquarium": {
    "skill": "Shaders e renderização",
    "tagline": "Doze shaders escritos à mão, nadando no seu navegador.",
    "summary": [
      "Cáusticas na água, a névoa camanchaca do norte do Chile, um planeta toon, lava, uma aurora e mais sete: cada um é um fragment shader, sem imagens carregadas, sem engine. Clique em um para vê-lo grande, ao lado do código e de uma nota sobre como funciona."
    ],
    "checks": [
      "No Chrome headless: os 12 shaders compilam e cada bloco mostra uma imagem."
    ],
    "liveLabel": "Olhar por dentro",
    "shots": {
      "shader-aquarium-1": "A galeria de doze shaders em execução.",
      "shader-aquarium-2": "Um shader na visão ampliada."
    }
  },
  "proof-of-score": {
    "skill": "Blockchain e Solidity",
    "tagline": "Um placar em uma chain de teste que repete cada partida antes de guardar a pontuação.",
    "summary": [
      "Um contrato Solidity guarda uma semente para cada nova partida de snake. O jogador envia os movimentos, dois bits por tick, e o contrato joga a partida inteira de novo; ele guarda só a pontuação que a sua própria repetição dá, e recusa uma pontuação errada, uma partida enviada duas vezes ou movimentos depois que a cobra morreu.",
      "A página joga a mesma partida em JavaScript, e os testes verificam que os dois concordam em 300 partidas aleatórias. Nenhuma rede real e nenhum dinheiro: tudo roda em uma chain Hardhat local. Repetir custa gas proporcional à partida: 762.677 a 2.266.880 para partidas de 497 a 1.582 ticks."
    ],
    "checks": [
      "20 testes e 21 verificações no notebook em Docker; no Chrome, uma partida de bot e uma partida jogada foram aceitas e uma pontuação errada foi recusada.",
      "A página publicada repete 12 de 12 partidas gravadas até a pontuação do contrato. Ela prova uma partida válida, não que uma pessoa a jogou."
    ],
    "liveLabel": "Ver partidas gravadas sendo repetidas",
    "shots": {
      "proof-of-score-1": "A página ao vivo: o tabuleiro do snake, o top 10 mantido pelo contrato e a última resposta.",
      "proof-of-score-2": "A página da gravação repetindo uma partida e mostrando que as duas pontuações batem."
    }
  },
  "beat-grid": {
    "skill": "Vue",
    "tagline": "Uma bateria eletrônica cujas músicas são links.",
    "summary": [
      "Oito tambores por dezesseis passos, cada som gerado por código no momento em que toca. A música inteira fica guardada no endereço, então mandar uma batida para alguém é mandar um link. Também pode ser salva como arquivo WAV."
    ],
    "checks": [
      "Na página publicada, com o som mudo: clique, arrastar, cursor de reprodução, link, recarregar a partir do link, um download WAV que não é silencioso.",
      "10 testes unitários, também no GitHub Actions."
    ],
    "liveLabel": "Criar uma batida",
    "shots": {
      "beat-grid-1": "O padrão house na grade de oito tambores e dezesseis passos.",
      "beat-grid-2": "A grade enquanto toca."
    }
  },
  "login-lab": {
    "skill": "OAuth / OIDC",
    "tagline": "Acompanhe um login mensagem por mensagem e depois quebre-o de sete jeitos.",
    "summary": [
      "Um provedor OpenID Connect e um app que confia nele, escritos a partir das especificações em TypeScript sem biblioteca de autenticação. Na página, os dois rodam em uma rede simulada junto com o navegador de uma vítima e um atacante, para que cada redirecionamento e cada token possam ser mostrados.",
      "Sete ataques rodam contra nove chaves de defesa conforme você as configura. O mesmo código também roda como dois servidores reais."
    ],
    "checks": [
      "15 testes: cada ataque funciona com as defesas desligadas e é barrado pela sua própria defesa; as regras do protocolo; um login por sockets reais.",
      "19 verificações no Chrome no playground e nos servidores reais; as verificações do playground também rodam na página publicada.",
      "A11y Sheriff: 0 infrações na página como ela abre."
    ],
    "liveLabel": "Abrir o laboratório",
    "shots": {
      "login-lab-1": "Uma tabela de sete ataques contra nove defesas, com as células que barram um ataque marcadas.",
      "login-lab-2": "Um cartão de ataque: barrado, com as mensagens da execução listadas."
    }
  },
  "gig-board": {
    "skill": "Ruby on Rails",
    "tagline": "Bandas e casas de show do norte do Chile se agendam; o banco impede reserva dupla.",
    "summary": [
      "As casas de show publicam as noites que têm livres, de Arica a La Serena. As bandas pedem uma data, as casas aceitam ou recusam, e as casas também podem convidar uma banda de que gostam. Vinte pessoas apertando Aceitar no mesmo instante ainda reservam um único show: a regra está no banco de dados, não só no código.",
      "Rails 8.1 puro com SQLite, páginas renderizadas no servidor e login próprio. A verificação de concorrência envia 20 aceites ao mesmo tempo para uma data, e 20 para uma banda em uma data, e encontra 1 aceito e 19 recusados em cada caso."
    ],
    "checks": [
      "23 testes (74 asserções), a verificação de concorrência e o Brakeman com 0 avisos em Docker; rodá-lo aqui fez a versão fixada do Ruby subir para 3.3.14 por causa de um CVE apontado.",
      "11 verificações no Chrome contra o build de produção: uma banda pede uma data, a casa aceita, a data aparece como reservada. Não hospedado: precisa de um servidor."
    ],
    "liveLabel": "Ver a execução gravada",
    "shots": {
      "gig-board-1": "As datas livres no norte do Chile com o filtro de cidade.",
      "gig-board-2": "O painel da casa de show depois de aceitar o pedido de uma banda.",
      "gig-board-3": "A página de reprodução: os testes, a verificação de concorrência com 20 processos e o app no Chrome, passo a passo."
    }
  },
  "webhook-theater": {
    "skill": "Flask",
    "tagline": "Captura webhooks e os reproduz de novo em um palco.",
    "summary": [
      "Aponte um serviço para ele e cada webhook aparece ao vivo em uma linha do tempo: headers, corpo, se a assinatura é válida. Qualquer um deles pode ser reenviado ao seu próprio servidor, quantas vezes o bug exigir."
    ],
    "checks": [
      "Contra o app em execução no Chrome: quatro webhooks chegam ao vivo, detalhes, verificação de assinatura, reenvio a um servidor receptor.",
      "24 testes, também no GitHub Actions. A imagem Docker foi construída e executada."
    ],
    "liveLabel": "Ver a execução gravada",
    "shots": {
      "webhook-theater-1": "Um palco do Webhook Theater com webhooks capturados na linha do tempo.",
      "webhook-theater-2": "Quatro webhooks chegaram à linha do tempo ao vivo de um palco, numa execução gravada.",
      "webhook-theater-3": "A página de reprodução: o registro e as imagens da execução gravada, passo a passo."
    }
  },
  "party-finder": {
    "skill": "NestJS",
    "tagline": "Lobbies com vagas por função, ready check e uma lista sempre ao vivo.",
    "summary": [
      "Um backend NestJS para formar grupos de jogo. REST para ações, WebSockets para tudo que muda enquanto você olha. As regras ficam em uma classe sem framework; o tempo é um provider injetado, então os testes fazem passar 30 segundos em uma linha."
    ],
    "checks": [
      "11 testes das regras e 20 testes de ponta a ponta sobre HTTP real e sockets reais.",
      "Três janelas do Chrome formam um grupo no servidor gerado: 16 verificações.",
      "A imagem Docker foi construída e executada. A11y Sheriff: 0 infrações."
    ],
    "liveLabel": "Ver a execução gravada",
    "shots": {
      "party-finder-1": "Três jogadores em um ready check, com vagas, contagem regressiva e chat.",
      "party-finder-2": "A lista de lobbies, filtrada por jogo e função.",
      "party-finder-3": "A página de reprodução: o registro do servidor e as 16 verificações de três navegadores formando um grupo."
    }
  },
  "pixel-ui": {
    "skill": "Tailwind CSS",
    "tagline": "Cinquenta componentes de jogo retrô como plugin do Tailwind.",
    "summary": [
      "Barras de vida, caixas de diálogo, espaços de inventário, menus e botões, desenhados só com CSS: sem imagens. Quatro temas, cada um verificado quanto ao contraste, e uma unidade que muda a escala de todo o visual.",
      "O Jam Board deste site é feito com ele."
    ],
    "checks": [
      "11 testes no CSS compilado e 24 verificações de navegador na página publicada.",
      "Instalado a partir do GitHub em um projeto vazio.",
      "A11y Sheriff: 0 infrações nos quatro temas."
    ],
    "liveLabel": "Ver os componentes",
    "shots": {
      "pixel-ui-1": "Os componentes no tema dusk.",
      "pixel-ui-2": "Os mesmos componentes no tema arcade."
    }
  },
  "boleteria": {
    "skill": "PHP e Laravel",
    "tagline": "Ingressos com QR codes assinados e uma portaria que os lê com a câmera do celular.",
    "summary": [
      "Os compradores recebem um QR code por ingresso; a equipe da portaria aponta um celular para ele e recebe um grande \"Let in\" verde ou um motivo em vermelho. Vender e registrar a entrada são cada um uma única atualização condicional no banco de dados, então 40 compradores disputando 50 lugares recebem exatamente 50 ingressos, e 20 leituras de um ingresso deixam entrar uma pessoa.",
      "O texto do QR é assinado, então um código alterado é recusado antes de o banco ser lido. Rodá-lo no notebook revelou que o código impresso sob cada QR code não podia ser digitado na portaria; agora pode."
    ],
    "checks": [
      "20 testes, as duas verificações de concorrência e os QR codes decodificados e lidos via HTTP, em Docker; composer audit limpo.",
      "13 verificações no Chrome: dois ingressos comprados, e a câmera falsa do Chrome mostrando o QR code de um ingresso à página de portaria: Let in, depois Already used. Uma câmera de celular real não foi testada."
    ],
    "liveLabel": "Ver a execução gravada",
    "shots": {
      "boleteria-1": "A página de portaria depois que a câmera leu um ingresso: Let in, e a contagem de pessoas dentro.",
      "boleteria-2": "A página do ingresso com dois QR codes e o código impresso sob cada um.",
      "boleteria-3": "A página de reprodução: 2 ingressos comprados no Chrome e liberados na entrada pela câmera falsa do Chrome."
    }
  },
  "ledger-kata": {
    "skill": "Spring Boot",
    "tagline": "O mesmo pedido de pagamento uma, duas ou trinta vezes de uma vez move o dinheiro uma vez.",
    "summary": [
      "Um livro-razão de pagamentos em Spring Boot sobre PostgreSQL. Cada transferência leva uma chave; o livro-razão reivindica a chave, bloqueia as duas contas e grava dois lançamentos em uma transação. Um pedido repetido recebe a resposta guardada e não move nada. Uma auditoria compara saldos, lançamentos e o dinheiro em todas as contas.",
      "Medido com 48 threads: 10.376 requisições para 6.000 transferências em 5,4 segundos, e os livros batem. A mesma enxurrada sem a chave pagou 1.864 chaves duas vezes. Os testes encontraram dois bugs na primeira versão: um deadlock entre locks de linha e locks de chave estrangeira, e um valor de 10,5 que virava 10."
    ],
    "checks": [
      "987 execuções de testes TestNG contra um PostgreSQL real, via HTTP: 16 requisições inválidas de um data provider, e enxurradas de 60, 300 e 600 requisições a partir de pools de threads.",
      "No notebook e a cada push no GitHub Actions: os testes, uma prova nos dois modos, a página ao vivo no Chrome com 30 requisições no mesmo instante (1 executada, 29 repetições).",
      "Uma cópia do serviço em um computador; sem login; as chaves são guardadas para sempre. A11y Sheriff: 0 infrações."
    ],
    "liveLabel": "Assistir à execução gravada",
    "shots": {
      "ledger-kata-1": "A página ao vivo: os blocos da auditoria, oito contas, as últimas transferências e o formulário com seus três botões que repetem um pedido.",
      "ledger-kata-2": "A página da gravação no fim de uma execução: 1.503 transferências e o dinheiro em todas as contas sem mudança."
    }
  },
  "bullet-stream": {
    "skill": "gRPC",
    "tagline": "O mesmo tráfego de jogo via gRPC, WebSocket e REST, contado no fio.",
    "summary": [
      "Um servidor de jogo envia seus projéteis 30 vezes por segundo, de quatro formas: gRPC, WebSocket com protobuf, WebSocket com JSON e REST com JSON. Um relay entre cliente e servidor conta cada byte, incluindo headers e enquadramento.",
      "O resultado: quem decide é a codificação, não o transporte. JSON precisa do dobro de bytes do protobuf; gRPC e um WebSocket com protobuf ficam a menos de 1 % um do outro; REST paga pelos seus headers quando as mensagens são pequenas. Rodando localmente, o gráfico se move ao vivo."
    ],
    "checks": [
      "11 testes: cada transporte entrega o mesmo mundo tick a tick; o relay conta os bytes com exatidão.",
      "35 verificações no Chrome no gráfico ao vivo e na página gravada; gráficos e tabela precisam concordar.",
      "Uma máquina via loopback: nenhuma rede real foi medida. A11y Sheriff: 0 infrações."
    ],
    "liveLabel": "Ver as medições",
    "shots": {
      "bullet-stream-1": "Quatro linhas de bytes por segundo, a tabela do último segundo e barras por transporte.",
      "bullet-stream-2": "A página gravada: barras para as duas direções, o mundo, as conclusões e todas as medições."
    }
  },
  "150-in-150": {
    "skill": "Prática para entrevistas de programação",
    "tagline": "150 problemas de entrevista, cada um resolvido duas vezes e desenhado passo a passo.",
    "summary": [
      "Cada problema tem uma solução rápida e uma força bruta lenta, e os testes rodam as duas em entradas aleatórias com semente, 200 por problema na maioria, e nos exemplos escritos. Problemas com mais de uma resposta certa usam um verificador em vez de igualdade simples.",
      "A página do visualizador não precisa de servidor: escolha um problema, digite sua própria entrada em JSON e avance passo a passo por arrays, grades, listas, árvores e grafos. \"Compare with brute force\" roda as duas soluções na sua entrada e diz se elas concordam."
    ],
    "checks": [
      "11 verificações no notebook: os testes, uma entrada digitada, uma entrada inválida recusada, a busca e a força bruta concordando no Chrome.",
      "A página publicada passou nas mesmas 9 verificações no Chrome. As entradas aleatórias são pequenas para que as forças brutas terminem."
    ],
    "liveLabel": "Abrir o visualizador",
    "shots": {
      "150-in-150-1": "O visualizador avançando passo a passo por uma solução, com seu array e suas variáveis desenhados."
    }
  },
  "ant-colony": {
    "skill": "Scala",
    "tagline": "Cada formiga é um ator: uma colônia Pekko que continua quando 50 formigas caem.",
    "summary": [
      "A cada tick, o ator da colônia diz a cada formiga o que ela vê e espera todas as respostas, depois as aplica na ordem das formigas, então uma semente sempre gera a mesma colônia. As formigas podem ser forçadas a lançar exceções; o supervisor delas as reinicia e a página conta os reinícios.",
      "Medido no notebook em Docker com 4 CPUs: cerca de 3 milhões de mensagens por segundo de 1.000 a 100.000 formigas, e um milhão de formigas mantidas em 1,2 GB. Com 500 formigas e semente 1, a colônia leva para casa 787 de comida em 1.500 ticks."
    ],
    "checks": [
      "19 testes ScalaTest e 28 verificações em Docker; no Chrome, um clique soltou 300 de comida e \"Make 50 ants sick\" gerou 50 reinícios enquanto a colônia seguia rodando.",
      "A página publicada reproduz a gravação até as mesmas 787 de comida."
    ],
    "liveLabel": "Assistir à colônia gravada",
    "shots": {
      "ant-colony-1": "A colônia ao vivo: formigas, trilhas de cheiro, comida e os contadores ao lado do mapa."
    }
  },
  "10000-cursors": {
    "skill": "Elixir",
    "tagline": "O cursor de cada visitante ao vivo em uma única tela, em Elixir e OTP puros.",
    "summary": [
      "Um pequeno servidor escrito só com OTP: seu próprio código HTTP e WebSocket, um quadro de posições e shards de fan-out que escrevem cada lote direto em milhares de sockets em paralelo. Um cliente lento demais para ler é desconectado e se reconecta a partir de um snapshot novo, em vez de atrasar todo mundo.",
      "Rodá-lo aqui revelou que toda conexão fechava no OTP 26 e 27, enquanto a máquina de build tinha OTP 25: o driver de socket agora espera um header em cada escrita. Corrigido e testado nas três versões. No notebook ele segurou 19.000 cursores com 0 falhas."
    ],
    "checks": [
      "16 testes no OTP 25, 26 e 27; a matriz de testes de carga duas vezes no notebook, até 19.000 cursores, p50 de 66 ms.",
      "8 verificações com duas janelas do Chrome: mover o mouse em uma desenha o cursor na outra. Não hospedado: precisa de um servidor."
    ],
    "liveLabel": "Ver a execução gravada",
    "shots": {
      "10000-cursors-1": "A janela B mostrando o cursor da janela A na tela compartilhada.",
      "10000-cursors-2": "A janela A de uma execução gravada: 2 online e o próprio cursor na tela compartilhada.",
      "10000-cursors-3": "A página de reprodução: as verificações e duas janelas do Chrome compartilhando cursores, passo a passo."
    }
  },
  "airflow-job-report": {
    "skill": "Airflow",
    "tagline": "Relatório de vagas no Airflow 3: execução diária, retries, backfill e gates de qualidade.",
    "summary": [
      "Uma execução por dia: extração, um gate de volume que barra um dia com bem menos vagas que o normal, carga, transformação, um gate de qualidade com dez regras de dados e o relatório semanal aos domingos. Falhas passageiras são tentadas de novo; um gate reprovado barra o dia na hora, antes de chegar ao relatório.",
      "As verificações rodam o Airflow de verdade: uma fonte que falha duas vezes, uma que nunca responde, uma vaga com data no futuro, uma segunda-feira quase vazia e backfills pelo scheduler."
    ],
    "checks": [
      "O backfill inteiro de 84 dias no notebook: 84 de 84 execuções, 588 tarefas, 0 retries, cada tabela igual a uma execução direta.",
      "Rodá-lo revelou uma condição de corrida \"database is locked\" do SQLite na ordem do backfill; corrigida. check.sh 8 de 8; a interface verificada no Chrome."
    ],
    "liveLabel": "Ver a execução gravada",
    "shots": {
      "airflow-job-report-1": "A DAG na interface do Airflow depois do backfill de 84 dias: todas as tarefas verdes, 0 execuções com falha.",
      "airflow-job-report-2": "Uma página de relatório semanal escrita pelo DAG numa execução gravada, com as vagas de exemplo: semana de 30 de novembro de 2026.",
      "airflow-job-report-3": "A página de reprodução: as verificações e os backfills de 88 e 84 dias pelo agendador, passo a passo."
    }
  },
  "damn-vulnerable-guild": {
    "skill": "Testes de invasão",
    "tagline": "Um site de guilda com dez falhas de segurança propositais, write-ups e regras Semgrep.",
    "summary": [
      "SQL injection, MD5 sem salt, XSS armazenado, injeção de template, path traversal, injeção de comandos, arquivos de save em pickle, uma chave de sessão fixa no código, um open redirect e a falta de uma verificação de dono. Cada uma tem um write-up (o que é, como explorar, o impacto, a correção) e uma regra Semgrep com seu próprio teste.",
      "Um script de exploração ataca os dois builds. Ele roda só em 127.0.0.1 e recusa qualquer outro endereço."
    ],
    "checks": [
      "No notebook: 10 de 10 explorações funcionaram no build vulnerável e 0 de 10 no corrigido.",
      "O Semgrep apontou 11 de 11 linhas marcadas e nada no build corrigido; 8 testes unitários."
    ],
    "liveLabel": "Ver os resultados",
    "shots": {
      "damn-vulnerable-guild-1": "A tabela de resultados: cada falha, o resultado da exploração no build vulnerável em vermelho, a mesma exploração falhando no build corrigido em verde, e a regra Semgrep."
    }
  },
  "chilean-localization": {
    "skill": "Ferramentas de tradução",
    "tagline": "Um jogo open source traduzido para o espanhol chileno com glossário, memória e OmegaT.",
    "summary": [
      "Um usuário chileno do GNOME Mines recebe hoje a tradução em espanhol da Espanha, com usted e palavras usadas só na Espanha. Esta tradução es_CL usa tú e as palavras que os chilenos usam, feita do jeito que uma equipe de localização trabalha: um glossário de 21 termos, memórias de tradução, um projeto OmegaT e um guia de estilo.",
      "Verificações automáticas garantem o glossário em todo o arquivo e procuram formas usadas só na Espanha; o OmegaT reconstrói a tradução só a partir da memória."
    ],
    "checks": [
      "80 entradas, todas traduzidas, 52 de 81 segmentos diferentes do espanhol da Espanha; glossário usado 71 vezes com 0 erros.",
      "No notebook, o OmegaT preencheu 80 de 80 entradas a partir da memória em 1,4 s; as capturas de tela foram feitas de novo a partir do jogo real."
    ],
    "liveLabel": "Ver antes e depois",
    "shots": {
      "chilean-localization-1": "O GNOME Mines perguntando em espanhol chileno se deve começar um novo jogo.",
      "chilean-localization-2": "A página de antes e depois: a tela de tamanho do tabuleiro em espanhol da Espanha e nesta tradução."
    }
  },
  "stream-schedule": {
    "skill": "WordPress",
    "tagline": "Um bloco WordPress que mostra quando um streamer está ao vivo, no fuso do visitante.",
    "summary": [
      "Um bloco dinâmico: o servidor desenha a semana, uma linha \"Live now\" ou a próxima live com uma contagem regressiva, e a página funciona sem JavaScript. Um script de 3 KB mantém a linha atualizada e mostra cada live no horário do visitante. Lives que passam da meia-noite e mudanças de horário de verão são tratadas.",
      "As regras de horário são escritas duas vezes, em PHP e em JavaScript, e as duas dão a mesma resposta em 3.000 casos aleatórios, 40 % deles perto de uma mudança de horário. O bloco adiciona menos de 1 ms a uma página."
    ],
    "checks": [
      "Padrões de código do WordPress, 9 testes em PHP e 8 em JavaScript, a verificação cruzada e 18 verificações dentro do WordPress 7.2, em Docker.",
      "10 verificações no editor real no Chrome: o bloco adicionado pelo inseridor, duas lives digitadas, Visualizar, publicar e um visitante em Manila vendo os horários de Manila."
    ],
    "liveLabel": "Abrir o WordPress com o bloco",
    "shots": {
      "stream-schedule-1": "O bloco no editor do WordPress com duas lives e sua barra lateral.",
      "stream-schedule-2": "A página publicada para um visitante em Manila: Live now, e cada live no horário de Manila.",
      "stream-schedule-3": "O WordPress rodando na aba do navegador com o plugin: a agenda de demonstração diz Live now.",
      "stream-schedule-4": "A página de demonstração no editor de blocos do WordPress na aba, com as quatro transmissões do bloco."
    }
  },
  "docs-site": {
    "skill": "Redação técnica",
    "tagline": "Documentação de 26 destes projetos, com um tutorial em que toda saída é real.",
    "summary": [
      "Uma página por projeto feita a partir do seu README, um tutorial completo que pega um modelo quebrado antes que os jogadores o vejam, e referência de API para uma API HTTP, uma API Python a partir de docstrings e um recurso do Kubernetes a partir do seu CRD.",
      "Cada comando do tutorial e da referência HTTP é executado enquanto o site é gerado, e sua saída real é escrita na página; um comando que falha interrompe o build. MkDocs em modo strict, nada carregado de outros sites."
    ],
    "checks": [
      "Regerado no notebook a partir dos projetos como estão agora: check.py 11 de 11, 14 comandos do tutorial e 9 HTTP executados de verdade.",
      "5 de 5 no Chrome no site publicado: todos os projetos listados, o tutorial, a busca, nada de outros sites."
    ],
    "liveLabel": "Ler a documentação",
    "shots": {
      "docs-site-1": "A página inicial do site de documentação com sua tabela de projetos."
    }
  },
  "preguntale-al-codigo": {
    "skill": "LlamaIndex",
    "tagline": "Pergunte ao código do trabalho chileno em espanhol cotidiano; receba o artigo literal.",
    "summary": [
      "O Código del Trabajo é baixado do LeyChile, dividido em seus 737 artigos e indexado com LlamaIndex e BM25 com um stemmer de espanhol. Uma tabela de cerca de 40 palavras do dia a dia acrescenta a palavra do próprio código, então vacaciones também encontra feriado.",
      "A resposta é sempre o próprio texto da lei com o número do artigo, nunca uma paráfrase, e nada precisa de modelo de linguagem, GPU ou API paga."
    ],
    "checks": [
      "No notebook: a lei baixada naquele dia (737 artigos), o artigo certo em primeiro lugar em 19 de 43 perguntas, entre os três primeiros em 28.",
      "Rodá-lo revelou notas de margem dentro do texto citado; corrigido. 9 verificações no Chrome: a pergunta sobre férias recebe o Art. 67."
    ],
    "liveLabel": "Perguntar no navegador",
    "shots": {
      "preguntale-al-codigo-1": "A pergunta sobre férias respondida com o Artigo 67 do código do trabalho.",
      "preguntale-al-codigo-2": "O motor rodando no navegador com Pyodide responde à pergunta sobre férias com o Art. 67."
    }
  },
  "air-drums": {
    "skill": "Visão computacional",
    "tagline": "Uma bateria que você toca no ar na frente da sua webcam.",
    "summary": [
      "Seis pads ficam sobre a imagem da câmera. A página encontra suas mãos em movimento, acompanha até duas delas e toca um pad quando uma mão o atinge, mais alto quanto mais rápido. A parte de visão é escrita do zero: sem biblioteca de visão e sem modelo treinado, e a imagem nunca sai da página.",
      "Um baterista gerado toca uma batida conhecida, então os testes conseguem contar cada batida perdida e cada batida extra. Ele também toca para visitantes sem câmera."
    ],
    "checks": [
      "13 testes: 30 batidas ouvidas de 20 a 90 quadros por segundo com ruído, nenhuma perdida, nenhuma extra.",
      "15 verificações no Chrome na página publicada; o caminho da câmera é alimentado por um clipe gerado, não por uma câmera.",
      "Ainda não testado com uma câmera real e mãos reais. A11y Sheriff: 0 infrações."
    ],
    "liveLabel": "Tocar a bateria",
    "shots": {
      "air-drums-1": "O que o computador vê: pixels alterados em amarelo, caixas em volta deles e as duas mãos acompanhadas.",
      "air-drums-2": "O caminho da câmera com dois pads atingidos e a lista das últimas batidas."
    }
  },
  "taqueria": {
    "skill": "Microsserviços",
    "tagline": "Um pedido de tacos por seis serviços: concluído ou desfeito, nunca pela metade.",
    "summary": [
      "Um serviço executa cada pedido como uma saga de cinco passos entre despensa, pagamentos, cozinha e entrega. Qualquer um deles pode dizer não, perder a resposta depois de fazer o trabalho, ou o serviço que executa o pedido pode ser derrubado no meio. Cada serviço tem seu próprio banco de dados, e uma auditoria compara os livros de todos eles.",
      "Medido com 15 % das respostas perdidas e o serviço de pedidos se derrubando em 1 % dos seus passos: 1.000 pedidos, 936 chamadas repetidas, 104 quedas, e o dinheiro e o estoque batem exatamente. A mesma execução sem chaves de requisição cobrou 125 pedidos duas vezes. Seus traces aparecem no Boss Bars."
    ],
    "checks": [
      "34 verificações no notebook e no runner do GitHub Actions: uma prova nos dois modos, a página ao vivo no Chrome com uma queda e respostas perdidas, e os seis serviços aparecendo no Boss Bars.",
      "15 testes unitários da saga e da auditoria, incluindo uma saga interrompida e lida de volta após cada passo.",
      "Todos os serviços rodam em um computador; pagamentos é um substituto que grava uma linha. A11y Sheriff: 0 infrações."
    ],
    "liveLabel": "Assistir à execução gravada",
    "shots": {
      "taqueria-1": "A página ao vivo: os blocos da auditoria, os últimos pedidos com seus cinco passos e os controles que quebram coisas.",
      "taqueria-2": "A página da gravação no fim de uma execução com duas quedas: dinheiro e estoque batem."
    }
  },
  "packet-zoo": {
    "skill": "Redes",
    "tagline": "Um servidor DNS escrito do zero, um traceroute com mapa-múndi e um laboratório WireGuard.",
    "summary": [
      "zoodns é um servidor autoritativo e um resolvedor recursivo: ele mesmo lê e escreve mensagens DNS, segue referências a partir da raiz, encontra servidores de nomes que vêm sem glue e atende via UDP e TCP, marcando uma resposta grande demais para UDP para que o cliente pergunte de novo via TCP. hops é um traceroute que não precisa de direitos de administrador no Linux nem no Windows, e o mapa posiciona cada roteador com um banco de dados de IP gratuito e marca os lugares que o tempo de ida e volta descarta.",
      "O write-up do WireGuard percorre um túnel capturado campo por campo, e uma leitura própria do handshake Noise recupera a chave e o timestamp a partir dos bytes capturados."
    ],
    "checks": [
      "Na internet real, o resolvedor, começando pelos servidores raiz, deu as mesmas respostas que o 1.1.1.1 para 6 de 6 nomes; hops no Windows bateu com o tracert.",
      "29 de 29 verificações do laboratório em Docker e o mapa no Chrome; rodá-lo aqui revelou e corrigiu uma faixa desenhada atravessando a Ásia e uma verificação instável."
    ],
    "liveLabel": "Abrir o mapa de rotas",
    "shots": {
      "packet-zoo-1": "O mapa de rotas com uma rota de teste atravessando o Pacífico, um salto marcado em vermelho e a tabela de saltos."
    }
  },
  "one-command-lab": {
    "skill": "Ansible",
    "tagline": "Um comando Ansible faz de três servidores Ubuntu novos um jogo, monitoramento e backups.",
    "summary": [
      "Um pequeno jogo de dados sob systemd com seu próprio usuário, o Prometheus coletando métricas de cada servidor com cinco regras de alerta, e backups diários com restic para um servidor de backup que só permite transferência de arquivos. Uma segunda execução não muda nada, e restore.yml traz os dados de volta.",
      "Ele é testado contra três contêineres que fazem papel de servidores novos: os playbooks rodam via SSH, depois 18 verificações, entre elas que o alerta GameServerDown dispara quando o jogo para e se resolve quando ele volta."
    ],
    "checks": [
      "18 de 18 nas últimas 6 execuções seguidas no notebook; primeira configuração de 91 a 104 s, alerta em 17 a 19 s.",
      "Em aberto: 2 de 9 execuções no notebook pararam quando o jogo não respondeu à primeira requisição após a segunda configuração; a causa ainda não foi encontrada."
    ],
    "liveLabel": "Ver a execução gravada",
    "shots": {
      "one-command-lab-1": "O Prometheus do laboratório responde que GameServerDown disparou depois que o servidor do jogo parou.",
      "one-command-lab-2": "A página de reprodução: três servidores configurados pelo Ansible e as 18 verificações, passo a passo."
    }
  },
  "break-fix-dojo": {
    "skill": "Administração Linux",
    "tagline": "Vinte máquinas Linux quebradas. Você recebe um shell root e uma história.",
    "summary": [
      "Cada desafio é um contêiner com uma coisa errada: um disco cheio que ninguém consegue ver, um arquivo apagado que ainda ocupa espaço, um arquivo pid velho, um erro de digitação no sudoers. O comando check avisa quando a máquina está consertada, e depois por que ela quebrou.",
      "Cada desafio é comprovado por um teste: quebrado no início, consertado pela sua solução. Dez também recusam uma correção errada tentadora, como chmod 777 ou rodar o serviço como root. As soluções não estão na imagem."
    ],
    "checks": [
      "20 de 20 desafios comprovados no notebook e no runner do GitHub Actions; 10 correções erradas recusadas.",
      "18 verificações: um desafio jogado pelo shell, depois a página do catálogo no Chrome.",
      "Um contêiner não é uma máquina inteira: sem systemd, configurações do kernel ou discos reais. A11y Sheriff: 0 infrações."
    ],
    "liveLabel": "Ler os desafios",
    "shots": {
      "break-fix-dojo-1": "A página do catálogo com um desafio, suas dicas e sua linha de prova.",
      "break-fix-dojo-2": "Desafio 07, The database moved, com uma dica e a explicação abertas."
    }
  },
  "terremoto": {
    "skill": "AWS serverless",
    "tagline": "Um alertador serverless de terremotos no Chile, com uma página de mapa.",
    "summary": [
      "A cada poucos minutos, um agendamento do EventBridge roda uma função Lambda que lê o feed do USGS, escreve um alerta com um breve resumo em espanhol para cada novo terremoto no Chile e lembra o que já enviou. A página do mapa é servida pelo S3 e desenha os terremotos num simples contorno SVG do Chile, coloridos pela profundidade.",
      "Tudo é Terraform e rodou no LocalStack em Docker, não na AWS real, sobre uma amostra gravada do feed do USGS (30 dias, 22 terremotos, 12 no Chile). A etapa de resumo pode usar um texto-modelo fixo ou um modelo local gratuito; o Qwen2.5 3B acrescentou a todo resumo afirmações que os dados não sustentam, numa CPU e na GPU do notebook, então o texto-modelo fixo continua sendo o padrão."
    ],
    "checks": [
      "11 de 11 verificações no LocalStack a partir do zero, no Linux e num notebook Windows: apply em 14,0 s no Linux (26,1 s no notebook), 12 alertas para os 12 terremotos no Chile, nenhum repetido na segunda execução, e o agendamento reescreveu sozinho os dados do mapa 55 s depois de apagados (40 s no notebook).",
      "14 testes offline. Uma vez contra o feed ao vivo do USGS no notebook: a função leu 1 terremoto na região, na Argentina, então escreveu 0 alertas, o mesmo que uma consulta direta.",
      "O Qwen2.5 3B no Ollama escreveu 12 resumos: 44,1 s cada numa CPU na nuvem, 1,3 s cada na GPU do notebook (34 vezes mais rápido), e 12 de 12 ainda diziam que não houve danos. Não rodado contra a AWS real; o Bedrock está escrito mas nunca foi chamado; o CloudFront está escrito mas não foi aplicado."
    ],
    "liveLabel": "Abrir o mapa gravado",
    "shots": {
      "terremoto-1": "A página do mapa servida pelo site S3 do LocalStack: terremotos no norte e no centro do Chile com seus resumos em espanhol.",
      "terremoto-2": "Todos os terremotos do mês na região, inclusive os da Argentina e da Bolívia."
    }
  },
  "jobatlas": {
    "skill": "Bancos de dados vetoriais",
    "tagline": "Vagas de tecnologia como um mapa que você busca pelo significado.",
    "summary": [
      "Cada uma das 596 vagas reais do Get on Board vira um vetor de 256 números na CPU, com um modelo que vem dentro de um pacote Python. A ferramenta de linha de comando as guarda no Qdrant e busca pelo significado, com filtros de país, tipo de remoto, nível e salário.",
      "Pergunte “protect the company from hackers” e as vagas de segurança vêm primeiro, embora nenhuma diga “hackers”. Em 12 perguntas com palavras simples, a busca vetorial tem precisão em 10 de 0,66 e a busca por palavras-chave BM25 0,34; um modelo MiniLM multilíngue tem 0,76. A página estática faz a mesma busca no navegador: uma versão do tokenizer e do embedder, conferida com o Python. As perguntas foram escritas para este projeto, não são um benchmark público."
    ],
    "checks": [
      "see_it_run.py: Qdrant no Docker, buscas filtradas, a avaliação e a página no Chromium; 11 de 11 verificações. A página e o Qdrant deram listas top-10 idênticas para 8 de 12 perguntas; as outras 4 diferem só por trocas de vagas cujos scores ficam a menos de 0,001 de distância.",
      "14 testes em Python com o Qdrant em modo local; o tokenizer do navegador bate com o do Python em 618 de 618 textos. Uma busca no Qdrant leva 2,60 ms na mediana numa máquina de build Linux e 14,71 ms no notebook Windows. Não rodado no macOS."
    ],
    "liveLabel": "Buscar no mapa",
    "shots": {
      "jobatlas-1": "O mapa das 596 vagas em 12 regiões, nomeadas pelas suas tags de habilidade mais típicas.",
      "jobatlas-2": "A busca “games plus security”: as vagas mais próximas são de segurança, numeradas no mapa.",
      "jobatlas-3": "A busca “build iPhone and Android apps” só com trabalho remoto."
    }
  },
  "eval-arena": {
    "skill": "Avaliação de LLMs",
    "tagline": "As mesmas tarefas para vários modelos: corrigidas, cronometradas e votadas às cegas.",
    "summary": [
      "Uma pequena interface envia uma tarefa pelo SDK da Anthropic ou pelo SDK da OpenAI e registra a resposta, seus tokens, seu tempo e o tempo até o primeiro token. Quarenta tarefas escritas para o projeto são corrigidas por código: matemática, rótulos, campos JSON, funções Python executadas contra testes num processo separado, e regras de formato.",
      "A execução gravada enviou as 40 tarefas a quatro modelos gratuitos no Ollama numa CPU na nuvem: qwen3-0.6b fez 0,71, smollm2-360m 0,35, sem nenhuma chamada com falha. As mesmas 40 tarefas rodaram depois na GPU do notebook pelos dois SDKs: as 160 respostas receberam a mesma nota por cada um, e a resposta mediana levou de 0,11 a 0,12 s contra 0,80 a 2,08 s na CPU. Nenhuma API paga foi chamada. A página reproduz a execução na CPU como uma votação às cegas entre duas respostas, com os nomes mostrados só depois do voto e uma classificação Elo a partir dos votos."
    ],
    "checks": [
      "19 testes em Python, incluindo as 40 tarefas pelos dois SDKs contra um servidor substituto, com toda nota 1,0.",
      "see_it_run.py no Chromium: 15 de 15 verificações no notebook com os quatro modelos ao vivo no Ollama; 11 de 11 sem Ollama.",
      "As classificações do voto às cegas ainda não foram feitas: precisam de uma pessoa votando. Não rodado: macOS, qualquer API paga."
    ],
    "liveLabel": "Votar nas respostas",
    "shots": {
      "eval-arena-1": "Um par às cegas numa tarefa de código: duas respostas lado a lado, sem nomes de modelo, e os botões de voto.",
      "eval-arena-3": "O placar: nota por tipo de tarefa, tempo mediano, tempo até o primeiro token, tokens por segundo e custo de quatro modelos locais.",
      "eval-arena-4": "Respostas à tarefa de código merge-ranges com suas notas e resultados dos testes."
    }
  },
  "github-archaeology": {
    "skill": "BigQuery",
    "tagline": "SQL do BigQuery que escava os eventos do GitHub.",
    "summary": [
      "Sete consultas em BigQuery Standard SQL sobre a tabela de eventos do GH Archive: atividade de bots, quando as pessoas fazem push de código, os repositórios com mais estrelas, quanto tempo os pull requests mesclados esperaram, repositórios que ficaram em silêncio por semanas e voltaram, palavras das mensagens de commit e o tempo até fechar issues.",
      "O relatório mostra dois dias reais do GH Archive (10 e 11 de setembro de 2024, 48 arquivos por hora, 9.925.745 eventos), não um mês. O SQL do BigQuery, sem mudanças, rodou no DuckDB via sqlglot num notebook, não no BigQuery nem no seu emulador. Em dois dias, a consulta “desenterrados” não tem nada para achar."
    ],
    "checks": [
      "11 de 11 verificações em 112.159 eventos inventados: colunas do carregador, as 7 consultas traduzidas, resultados iguais ao gerador, a página do relatório preenchida.",
      "529.139 eventos inventados: 8 de 8 resultados iguais, 12 de 12 repositórios silenciosos plantados encontrados, as 7 consultas em 0,77 s no total.",
      "Dois dias reais (5,05 GB em gzip): 6 de 6 grupos de resultados iguais a uma recontagem sem SQL; execução inteira em 460,7 s. Não rodado no BigQuery nem no emulador do BigQuery, e nenhum mês inteiro foi lido."
    ],
    "liveLabel": "Abrir o relatório (dois dias reais)",
    "shots": {
      "github-archaeology-1": "Os 20 repositórios que mais receberam estrelas no GitHub em 10 e 11 de setembro de 2024, a partir de arquivos reais do GH Archive."
    }
  },
  "every-chess-move": {
    "skill": "Apache Spark",
    "tagline": "Cada lance de um mês de xadrez online, contado pelo Spark.",
    "summary": [
      "O Spark lê um arquivo mensal de partidas no formato do banco aberto do Lichess, divide-o em partidas inteiras em paralelo, limpa os comentários de relógio e de engine e conta cada lance: as casas para onde as peças vão, quantas vezes o jogador de rating maior vence comparado com o que a fórmula Elo espera, aberturas, finais e qual peça dá o mate.",
      "O relatório mostra todas as partidas standard ranqueadas jogadas no lichess.org em janeiro de 2013: 121.332 partidas e 8.155.187 lances, contados pelo Spark em 11,7 s em 16 núcleos num contêiner Linux. Os 9 grupos de contagens foram conferidos com o python-chess, que reproduziu as partidas separadamente. Só este mês foi processado."
    ],
    "checks": [
      "13 de 13 verificações em 2.000 partidas inventadas: descompactação, contagem de partidas e lances, 8 grupos de contagens iguais ao python-chess, a página do relatório preenchida.",
      "20.000 partidas inventadas: 8 de 8 grupos de contagens iguais ao python-chess. Arquivo real de janeiro de 2013: 9 de 9 grupos iguais.",
      "Não rodado: nenhum mês depois de janeiro de 2013, nem o Spark direto no Windows (as execuções no notebook foram num contêiner Linux)."
    ],
    "liveLabel": "Abrir o relatório de janeiro de 2013",
    "shots": {
      "every-chess-move-1": "Mapa de calor da casa de destino de cada lance jogado em partidas ranqueadas do Lichess em janeiro de 2013."
    }
  },
  "lakehouse-of-loot": {
    "skill": "Databricks",
    "tagline": "Entram logs de jogo sujos, saem tabelas Delta limpas e uma lista de bots.",
    "summary": [
      "Os logs inventados de um pequeno jogo online (3.204.868 linhas, com cópias, linhas quebradas, dois formatos de hora e chegadas atrasadas) passam por tabelas Delta Lake bronze, silver e gold. A silver guarda exatamente uma linha por evento real, as linhas quebradas ficam de lado com um motivo, e rodar a ingestão de novo não acrescenta nada.",
      "Um modelo Spark MLlib então procura os 100 bots plantados. Só com atributos de tempo, ele acha 31 dos 34 bots separados para teste e marca 5 pessoas por engano, contra 18 achados por uma regra escrita à mão; o ouro que os jogadores marcados enviaram leva às 6 contas laranja plantadas. O modelo com os 12 atributos acerta tudo, o que só diz que os bots inventados são fáceis de distinguir. Rodou no Delta Lake com Spark local num contêiner Linux; o Databricks em si não foi usado."
    ],
    "checks": [
      "14 de 14 verificações: cada camada recontada em Python puro a partir dos arquivos brutos, rodar de novo não acrescenta nada, time travel, contas laranja plantadas encontradas. 6 testes.",
      "Execução em tamanho real: 3.204.868 linhas de entrada, 3.166.873 eventos únicos de saída, 6.438 rejeitados, 76,4 s para o pipeline inteiro em 16 núcleos Spark (notebook, contêiner Linux).",
      "Não rodado: Databricks, Auto Loader, Unity Catalog, Delta Live Tables, mais de uma máquina ou mais de 1.000 jogadores."
    ],
    "liveLabel": "Abrir o relatório da execução",
    "shots": {
      "lakehouse-of-loot-1": "Precisão e recall de três formas de achar os bots plantados: todos os atributos, só os de tempo, e uma regra manual."
    }
  },
  "patch-notes-search": {
    "skill": "Elasticsearch",
    "tagline": "Vinte e dois anos de notas de patch de jogos, achadas mesmo com erro de digitação.",
    "summary": [
      "Os registros de mudanças de cinco jogos de código aberto (OpenTTD, Warzone 2100, FreeOrion, OpenRCT2, OpenLoco), escritos de quatro jeitos diferentes, viram 16.691 entradas pesquisáveis de 2004 a 2026. Cada palavra de uma busca pode ter uma ou duas letras erradas; palavras exatas e frases inteiras continuam em primeiro, e o mecanismo oferece “did you mean”.",
      "Os resultados se filtram por jogo, tipo de mudança e ano, com a contagem de cada um. O mesmo código roda no Elasticsearch 9.5.7 e no OpenSearch 2.19.1 pelos endpoints REST que os dois têm em comum; a página publicada reproduz uma gravação de buscas reais feitas no Elasticsearch."
    ],
    "checks": [
      "see_it_run.py no notebook: 18 de 18 verificações com o OpenSearch e 17 de 17 com o Elasticsearch. As 16.691 entradas são indexadas em cerca de 1 s.",
      "Benchmark de erros de digitação: a palavra certa no top 10 em 23 de 24 erros, 1 de 24 sem tolerância a erros; o “did you mean” acertou 21 de 24. Igual nas três execuções de máquina e mecanismo.",
      "13 testes, 7 deles contra um mecanismo real. A busca levou 6 ms na mediana dentro do OpenSearch numa máquina de build Linux. Não rodado: um serviço Elasticsearch ou OpenSearch hospedado."
    ],
    "liveLabel": "Ver as buscas gravadas",
    "shots": {
      "patch-notes-search-1": "Uma busca com o erro “multipalyer desync”: doze entradas encontradas e “did you mean multiplayer desync”."
    }
  },
  "honeypot-chile": {
    "skill": "Operações de segurança",
    "tagline": "Um honeypot SSH, Telnet e web com regras Sigma mapeadas para o MITRE ATT&CK.",
    "summary": [
      "Três portas que só escutam: um servidor SSH com um shell falso, um login Telnet de roteador e uma página de login web de roteador. Nada que um visitante digita é executado, e cada tentativa é uma linha JSON.",
      "18 regras Sigma, 3 delas contando eventos por endereço ao longo do tempo, transformam essas linhas em alertas marcados com técnicas ATT&CK. Uma página de mapa reproduz a execução gravada: de onde veio cada atacante, o que digitou e qual regra disparou.",
      "Todo atacante foi simulado: nove contêineres numa rede sem rota para a internet, com lugares inventados no mapa. Não rodou num servidor real aberto para a internet."
    ],
    "checks": [
      "27 de 27 verificações no see_it_run.py no Linux e num notebook Windows: 9 de 9 atacantes simulados disparam exatamente as regras esperadas, 24 alertas de 16 de 16 regras de alerta, 0 alertas de outros endereços. 35 testes unitários; a página conferida no Chromium.",
      "O pySigma 2.4.0 leu as 18 regras com 0 erros. As consultas que ele gerou, rodadas no Elasticsearch 9.5.7 sobre os 161 eventos gravados, acharam os mesmos endereços de atacantes que o avaliador em Python: 16 de 16 regras ES|QL, 13 de 13 regras Lucene de evento único.",
      "Não rodado: um servidor real aberto para a internet, lugares tirados do arquivo DB-IP real, as consultas num Elasticsearch cheio de outros logs."
    ],
    "liveLabel": "Reproduzir a execução gravada",
    "shots": {
      "honeypot-chile-1": "O mapa a um terço da execução: arcos dos lugares inventados dos atacantes até o honeypot, com seus alertas e comandos listados ao lado.",
      "honeypot-chile-2": "Cada atacante simulado com as regras Sigma que disparou, e as técnicas ATT&CK que as regras cobrem."
    }
  },
  "iam-escape-room": {
    "skill": "Segurança na nuvem (IAM)",
    "tagline": "Seis níveis de AWS IAM quebrados de propósito: escape de cada um e depois conserte.",
    "summary": [
      "Cada nível é um erro real de IAM escrito em Terraform: um Allow com NotAction, PutUserPolicy em todos os usuários, um papel que confia em qualquer um e mais três. Para cada um há um exploit que alcança uma flag que não deveria, uma correção no mesmo Terraform e uma regra de scanner que acha o erro antes.",
      "Roda no moto com a aplicação de IAM ligada, não na AWS real; o LocalStack community foi tentado primeiro e não aplica IAM. A página reproduz uma execução gravada nível por nível."
    ],
    "checks": [
      "30 de 30 verificações com um comando no Linux (21,7 s) e num notebook Windows (25,2 s): 6 de 6 níveis escapados enquanto quebrados, 6 de 6 barrados depois da correção, achados do scanner 6 e depois 0.",
      "8 testes offline do scanner. A primeira execução no Windows levou 506,5 s porque os clientes tentavam primeiro o localhost em IPv6; apontá-los para 127.0.0.1 resolveu.",
      "Não rodado contra a AWS real (nada foi criado em nenhuma conta) e nem no macOS."
    ],
    "liveLabel": "Ver a fuga gravada",
    "shots": {
      "iam-escape-room-1": "O nível 1 na reprodução: a permissão NotAction, a transcrição do exploit e a flag que ele leu.",
      "iam-escape-room-2": "Nível 4: um papel cuja política de confiança deixa qualquer um assumi-lo."
    }
  },
  "tiny-corp": {
    "skill": "Windows Server e Active Directory",
    "tagline": "Um pequeno domínio Active Directory em PowerShell, com um ataque em quatro passos.",
    "summary": [
      "Scripts PowerShell foram escritos para montar uma floresta isolada: 22 pessoas em cinco departamentos, grupos ligados no modelo AGDLP, o tier 0 separado e uma senha aleatória para cada conta. A lógica do diretório fica numa camada de plano que roda e é testada sem controlador de domínio.",
      "Quatro erros comuns são colocados de propósito (uma conta de serviço Kerberoastable, um usuário sem pré-autenticação Kerberos, uma senha numa descrição e direitos de redefinição do helpdesk sobre os admins). O relato os encadeia de uma conta comum até Domain Admin e dá a correção de cada um.",
      "Em 2026-12-15 o laboratório foi construído de verdade em duas VMs Hyper-V: Windows Server 2025 como controlador de domínio e uma estação Windows 11 ingressada no domínio, com as 27 contas e as quatro fraquezas conferidas com o plano. Os ataques não foram executados."
    ],
    "checks": [
      "15 de 15 testes do plano passam no PowerShell 7, no Windows PowerShell 5.1 e no Pester 6.3.0; os dois segredos fracos de propósito caem na lista gerada de 112 palavras.",
      "A página estática desenha as 22 pessoas, 9 grupos, 4 fraquezas e o caminho de ataque em 4 passos, conferida 7 de 7 no Chromium.",
      "Construção real: a floresta promovida em 157 s, a estação ingressada em 77 s, 13 OUs, 9 grupos e 27 contas como planejado; encontrou 3 bugs que os testes não pegaram, cada um corrigido com um teste. Não executado: os ataques."
    ],
    "liveLabel": "Ver o domínio e o caminho de ataque",
    "shots": {
      "tiny-corp-1": "O domínio num relance: contagens de pessoas, contas de admin, grupos, OUs, contas de serviço e entradas da lista de palavras.",
      "tiny-corp-2": "As quatro fraquezas propositais, cada uma com sua técnica ATT&CK e sua correção."
    }
  },
  "tinydreamer": {
    "skill": "Modelos de difusão",
    "tagline": "Um modelo de difusão escrito do zero que desenha monstros de 32x32 pixels.",
    "summary": [
      "O cronograma de ruído, a U-Net com atenção, o laço de treino, a média móvel dos pesos e o amostrador são todos escritos no projeto, em PyTorch. Ele parte de ruído puro e o remove passo a passo até sobrar um monstro.",
      "Os monstros de treino são desenhados por código: quatro famílias de corpo, olhos, dentes, chifres e asas, sempre com simetria de espelho. Assim os dados são originais, e as regras que eles seguem podem ser medidas no que o modelo desenha."
    ],
    "checks": [
      "Um treino na GPU de um notebook RTX 5090: 6.472.195 parâmetros, 60.000 passos de 256 imagens em 5.605 s.",
      "64 monstros novos tiveram 1,000 de simetria de espelho contra 0,006 do ruído, 0,974 de fundo limpo, 7 cores contra 6 dos monstros feitos por código, e nenhum era cópia dos 50.000 monstros de treino.",
      "15 de 15 verificações em tools/see_it_run.py, 11 testes. Um treino em CPU do modelo pequeno (628.299 parâmetros) chegou a 0,822 de simetria."
    ],
    "liveLabel": "Ver um desenho gravado",
    "shots": {
      "tinydreamer-1": "64 monstros desenhados pelo modelo a partir do ruído, ao lado de monstros feitos por código.",
      "tinydreamer-2": "Oito monstros surgindo do ruído ao longo de 1.000 passos de remoção de ruído.",
      "tinydreamer-3": "A perda de treino caindo e a tabela de medidas contra monstros feitos por código e ruído."
    }
  },
  "chileno-lm": {
    "skill": "Fine-tuning com LoRA",
    "tagline": "¿Tienes novio? vira ¿Tenís pololo? Um adaptador LoRA para o espanhol do Chile.",
    "summary": [
      "Um adaptador LoRA treinado com PEFT sobre um Qwen2.5-1.5B-Instruct congelado transforma espanhol neutro em espanhol chileno informal: voseo, po, cachai, pololo, pega, carrete, la micro, una luca.",
      "O conjunto de dados paralelo foi escrito para o projeto e é CC0. Dezesseis dos seus setenta modelos de frase ficam de fora, e o teste avalia separadamente palavras chilenas, gramática chilena e nomes mantidos, contra uma lista de palavras que não consegue mudar a gramática."
    ],
    "checks": [
      "Na GPU de um notebook RTX 5090 a LoRA treina 18.464.768 dos 1.543.714.304 parâmetros em 307,1 s. Em 83 frases deixadas de fora o chrF vai de 45,1 com o modelo base sozinho para 83,7, e os acertos exatos de 0 para 44,6 %.",
      "A lista de palavras tem um chrF um pouco maior (84,5), mas não escreve nenhuma gramática chilena; a LoRA escreve 23 % dela e mantém todos os nomes.",
      "13 de 13 verificações em tools/see_it_run.py, 8 testes. Ainda não revisado por um falante nativo chileno."
    ],
    "liveLabel": "Ler cada frase de teste",
    "shots": {
      "chileno-lm-1": "Medidas no conjunto de teste deixado de fora para as duas referências, o modelo base sozinho e o modelo base com LoRA.",
      "chileno-lm-2": "Frases de teste com sua referência e a saída do modelo.",
      "chileno-lm-3": "A perda de treino da LoRA na GPU."
    }
  },
  "galaxy": {
    "skill": "CUDA",
    "tagline": "Duas galáxias colidem, cada estrela puxando todas as outras.",
    "summary": [
      "Gravidade entre todos os pares com dois kernels CUDA escritos no projeto: um ingênuo e um em blocos que compartilha 256 estrelas por vez pela memória compartilhada. A mesma função de força roda na CPU, e cada backend tem de coincidir com a referência de CPU de uma thread dentro de 0,1 %.",
      "Um passo leapfrog conserva a energia do sistema: uma colisão gravada de 8.192 estrelas ao longo de 7.000 passos nunca variou mais de 0,024 %. A página reproduz essa gravação e mostra os tempos de CPU contra GPU."
    ],
    "checks": [
      "Na GPU de um notebook RTX 5090 o kernel em blocos leva 1.218,992 ms por passo com 1.048.576 estrelas (ingênuo 1.643,200 ms). Com 16.384 estrelas leva 0,288 ms, contra 189,204 ms em uma thread de CPU e 57,058 ms em 24.",
      "Os dois kernels de GPU coincidem com a referência de CPU (pior diferença relativa 8.121e-06); 13 de 13 verificações em tools/see_it_run.py no notebook.",
      "Ainda não há gravação com 1 milhão de estrelas: a página reproduz a de 8.192 estrelas."
    ],
    "liveLabel": "Reproduzir a colisão gravada",
    "shots": {
      "galaxy-1": "Duas galáxias de disco antes de se encontrarem, uma azul e outra laranja.",
      "galaxy-2": "A primeira passagem próxima: caudas de maré puxadas dos dois discos.",
      "galaxy-3": "O remanescente fundido, com estrelas lançadas ao redor.",
      "galaxy-5": "Tempo por passo conforme o número de estrelas: uma thread de CPU, 24 threads, o kernel de GPU ingênuo e o em blocos."
    }
  },
  "latam-salary-paper": {
    "skill": "Artigo de pesquisa reproduzível",
    "tagline": "Um artigo curto sobre vagas reais, refeito a partir dos dados brutos com um comando.",
    "summary": [
      "A pergunta: depois de conhecer o nível de uma vaga e onde ela fica, as tags de habilidade dizem algo a mais sobre o salário anunciado? Os dados são 596 vagas reais do Get on Board, do projeto JobAtlas anterior, 216 delas com salário. Nível e local explicam 0,395 da variância do logaritmo do salário; 12 tags de habilidade acrescentam 0,033 e não são significativas em conjunto (Wald p = 0,787), e listas reais de habilidades não se saem melhor que listas embaralhadas (teste de permutação p = 0,483).",
      "python reproduce.py roda a análise e escreve o artigo em HTML e PDF. Nenhum número do texto é digitado à mão, uma segunda execução escreve arquivos idênticos byte a byte, e as verificações também confirmam que as afirmações que o texto faz em palavras ainda batem com os números."
    ],
    "checks": [
      "see_it_run.py: duas reconstruções completas comparadas arquivo por arquivo, 9 testes unitários, 9 afirmações do texto conferidas com os números e a página HTML no Chromium; 24 de 24 verificações.",
      "prove.py: os 15 números do README são iguais aos de uma nova execução da análise."
    ],
    "liveLabel": "Ler o artigo",
    "shots": {
      "paper-1-title": "O artigo em HTML: título, autor e resumo com os números principais.",
      "paper-3-skill-table": "Tabela 3: efeito bruto e ajustado, intervalo, valor p e valor p de Holm para cada uma das 12 habilidades.",
      "paper-4-pdf-pages": "Duas páginas da versão em PDF, a página de título e os resultados da reamostragem."
    }
  },
  "truco": {
    "skill": "React Native ou Flutter",
    "tagline": "O jogo de cartas chileno em Flutter, online de navegador a navegador, sem servidor.",
    "summary": [
      "Truco chileno para dois jogadores com truco, envido, flor e as opções dos três 4 jogadas no sul do Chile. Joga-se contra o computador, passando um aparelho entre duas pessoas, ou online: o anfitrião envia um código de convite, o convidado devolve um código de resposta, e os dois navegadores conversam direto por um canal de dados WebRTC.",
      "O motor de regras é Dart puro, sem imports do Flutter, então o mesmo código roda nos testes, no navegador e num celular. O anfitrião guarda a única cópia do jogo e manda ao convidado só a visão dele, de modo que o convidado nunca recebe as cartas do anfitrião."
    ],
    "checks": [
      "44 testes automatizados: 33 para as regras, 6 para a simulação e o protocolo online, 5 para as telas.",
      "3.000 partidas do computador (50.039 mãos, 345.221 jogadas) com 0 erros de contabilidade das regras em 3,65 s; o jogador computador ganhou 991 de 1.000 partidas contra jogadas legais aleatórias.",
      "Versão web de release servida como arquivos estáticos e verificada por tools/see_it_run.py (16 de 16). Ainda não executado: uma conexão real entre dois navegadores, a página num navegador real, o APK Android (o download do SDK do Android está bloqueado no espaço de build) e a versão para iPhone (precisa de um Mac e de uma conta Apple paga)."
    ],
    "liveLabel": "Jogar no navegador",
    "shots": {
      "truco-1": "A tela inicial com as três formas de jogar e as opções de regras.",
      "truco-2": "Uma mão contra o computador: a primeira vaza, o registro do jogo e o resultado do envido.",
      "truco-3": "O rival canta truco e o jogador pode responder quiero, no quiero ou retruco.",
      "truco-4": "Dois jogadores em um aparelho: as cartas ficam cobertas até o próximo jogador estar pronto.",
      "truco-5": "O fim de uma mão com as cartas do computador à mostra."
    }
  },
  "open-source-patches": {
    "skill": "Contribuições open source",
    "tagline": "Dez correções para issues abertas do Playwright e do Godot, com teste ou checagem de doc.",
    "summary": [
      "Quatro correções de bugs do Playwright: paths do tsconfig para arquivos de teste .mts e .cts, chaves paths exatas antes de chaves com curinga, toHaveJSProperty que tenta de novo quando um pai é null, e o atributo [active] em toMatchAriaSnapshot. Cada uma vem com um teste que falhava sem a mudança; os arquivos de spec alterados passam no Chromium.",
      "Seis correções da referência de classes do Godot, escritas a partir do código-fonte do motor, todas aprovadas pelo verificador de referência de classes do Godot; a de RegEx acrescenta um teste unitário, que passa num build do Godot, e uma sonda em C do PCRE2 incluído. A página lista cada issue, suas verificações e seu estado: preparada, ainda não aberta."
    ],
    "checks": [
      "see_it_run.py --browser: arquivos de patch, autores, números das issues, dados da página reconstruídos a partir dos logs, a página no Chromium; 18 de 18 verificações. A aplicação de cada patch ao seu commit base do upstream foi verificada na construção, não neste notebook.",
      "prove.py: cada número do README relido dos logs de teste salvos."
    ],
    "liveLabel": "Ver o rastreador",
    "shots": {
      "open-source-patches-1": "O rastreador: 10 patches preparados, 0 pull requests abertos, como as issues foram escolhidas e as primeiras issues com seu estado.",
      "open-source-patches-2": "A correção de toHaveJSProperty aberta: as verificações rodadas, com os novos testes falhando sem a mudança e 66 testes passando com ela.",
      "open-source-patches-3": "O visualizador de patch mostrando a mudança em injectedScript.ts e o novo teste."
    }
  },
  "fan-crm": {
    "skill": "HubSpot",
    "tagline": "Sincroniza os seguidores de um canal com o CRM gratuito do HubSpot e cria tarefas.",
    "summary": [
      "Um app Python de linha de comando sobre o SDK oficial do HubSpot: ele cria suas próprias propriedades de contato, insere ou atualiza seguidores em lotes por um identificador único, os separa em quatro estágios de fãs e escreve tarefas e notas a partir de suas próprias regras de acompanhamento, já que os workflows do HubSpot exigem um plano pago.",
      "Todos os seguidores são inventados. A página web reproduz uma execução gravada contra um substituto local da API do HubSpot, identificada como gravação; uma execução contra uma conta real do HubSpot ainda não foi feita."
    ],
    "checks": [
      "8 de 8 verificações em um comando: 31 de 31 testes, a gravação confere com uma nova execução chamada por chamada, dados dos seguidores marcados como inventados.",
      "Sincronização da semana 2: 256 contatos enviados, 42 tarefas e 50 notas em 97 chamadas de API; uma sincronização repetida faz 0 chamadas. Conta real do HubSpot e teste no navegador ainda não feitos."
    ],
    "liveLabel": "Ver a execução gravada",
    "shots": {
      "fan-crm-1": "Saída do terminal da sincronização da semana 2, com as regras de acompanhamento que dispararam.",
      "fan-crm-2": "Um quadro de contatos em quatro colunas de estágio de fã: New follower, Regular, Superfan, Lapsed."
    }
  },
  "jira-quest": {
    "skill": "Jira",
    "tagline": "Um app Forge para o Jira que transforma tickets em missões de RPG, com XP e ranking.",
    "summary": [
      "Cada ticket recebe um valor de XP e um rank a partir do tipo, da prioridade e dos pontos de história. Fechar um ticket paga o responsável; reabri-lo tira o XP de volta. Uma página de projeto mostra as missões abertas e o grupo com níveis, classes e conquistas, e um painel da issue mostra um ticket como um cartão de missão.",
      "O app está completo, mas ainda não foi implantado: implantar exige um login do Forge e um site Jira. Os testes e a reprodução rodam o código do app contra uma API Jira simulada, com tickets e pessoas inventados, e a página do navegador usa o mesmo arquivo de regras do app."
    ],
    "checks": [
      "22 testes automatizados: regras do jogo, o gatilho e os resolvers contra uma API Jira simulada, a cópia das regras no site e a reprodução.",
      "Execução de teste gravada em 2026-12-16 (Jira simulado, dados inventados): 18 eventos, 56 chamadas de API, 15 gravações de armazenamento, 1.256 XP pagos e 90 devolvidos; um evento duplicado não gravou nada.",
      "Ainda não executado: forge lint, implantação e instalação, um site Jira real, as telas dentro do Jira."
    ],
    "liveLabel": "Reproduzir a execução de teste ou experimentar as regras",
    "shots": {
      "jira-quest-1": "O quadro de missões no início do sprint de teste gravado: 14 tickets abertos (13 missões e um épico) com ranks e XP, e um grupo vazio.",
      "jira-quest-2": "Bram fecha um bug de rank S, ganha 220 XP, chega ao nível 2 e recebe a conquista Dragon Slayer.",
      "jira-quest-3": "Um ticket fechado é reaberto e seus 90 XP são tirados de Ana.",
      "jira-quest-4": "O fim do sprint: só o épico ainda está aberto, e quatro heróis estão no ranking.",
      "jira-quest-5": "A aba de experimentar depois de fechar três tickets inventados no navegador."
    }
  },
  "chile-job-market-powerbi": {
    "skill": "Power BI",
    "tagline": "Um relatório Power BI de vagas de tecnologia no Chile, com DAX e segurança por linha.",
    "summary": [
      "596 vagas reais abertas no Get on Board em 11 de dezembro de 2026 viram um esquema estrela com uma tabela ponte para as habilidades. 22 medidas DAX cobrem contagens, percentis de salário, ranking de habilidades, prêmios salariais e inteligência de tempo; três funções de segurança em nível de linha, uma delas dinâmica em USERPRINCIPALNAME(), decidem quais vagas cada usuário vê.",
      "Cada medida também está escrita em Python, que lista o valor que o Power BI deveria mostrar em 10 contextos de filtro. A página estática reconstrói o painel em JavaScript simples e acerta todos os 762 desses valores; a página diz quais partes são Power BI e quais são a cópia do navegador."
    ],
    "checks": [
      "see_it_run.py: modelo reconstruído a partir do instantâneo bruto, 9 testes em Python, as medidas do navegador iguais à referência em Python em 762 de 762 valores, e a página no Chromium para cinco funções e filtros; 16 de 16 verificações.",
      "Build no Power BI Desktop: ainda não executado (só Windows); o BUILD_STEPS.md o compara com os mesmos valores esperados."
    ],
    "liveLabel": "Abrir o painel",
    "shots": {
      "dashboard-1": "O painel sem função: seis cartões, as 15 habilidades mais pedidas e o salário mensal por nível.",
      "dashboard-3": "O mesmo painel visto como o Country Manager do Peru, da Colômbia e do Equador: 24 vagas.",
      "dashboard-4": "A tabela do prêmio salarial por habilidade e a lista de quais partes são Power BI e quais são a cópia do navegador."
    }
  },
  "gravity-courier": {
    "skill": "Unity",
    "tagline": "Um jogo de plataforma: inverta a gravidade para levar pacotes por cima de espinhos.",
    "summary": [
      "Um projeto Unity 6 escrito à mão: as regras vivem em um assembly sem motor, em matemática de números inteiros, e o jogo, o script de build do editor e os testes ficam cada um em seu assembly. Sprites e sons são feitos em código.",
      "Um buscador de rotas percorre o código real das regras e prova que os seis níveis podem ser terminados. A página web reproduz uma execução gravada dessas rotas, identificada como gravação; o build WebGL do Unity ainda não foi executado."
    ],
    "checks": [
      "9 de 9 verificações em um comando: 28 de 28 testes de regras, os 6 níveis resolvidos com 0 mortes, a gravação confere com uma nova execução passo a passo.",
      "Buscador de rotas: 231.003 estados em 436 ms para os seis níveis. Build do Unity e teste no navegador ainda não feitos."
    ],
    "liveLabel": "Ver a execução gravada",
    "shots": {
      "gravity-courier-1": "O entregador leva um pacote por uma sala com espinhos no chão e no teto.",
      "gravity-courier-2": "O entregador fica de cabeça para baixo sob uma saliência no nível Service Shaft."
    }
  },
  "one-button-fishing": {
    "skill": "Godot",
    "tagline": "Um jogo de ritmo com um único botão: aperte no tempo certo para pegar o peixe.",
    "summary": [
      "Feito no Godot 4.3 para uma game jam solo com o tema “só um botão”. Anéis se fecham sobre a boia no ritmo da música; um aperto a até 50 ms é Perfect, a até 110 ms é Good. Três músicas originais são sintetizadas em Python, e o mesmo arquivo de música gera o mapa das mordidas.",
      "Ele roda na aba como uma exportação WebAssembly de thread único, então o GitHub Pages pode hospedá-lo sem cabeçalhos especiais. As regras são testadas sem tela, e um bot joga o jogo real sem tela na CI."
    ],
    "checks": [
      "10 de 10 verificações em um comando: 10 testes GDScript, o bot pega todos os peixes nas 3 músicas, a exportação web é de thread único e está completa.",
      "Bot a até 30 ms: 168 de 168 peixes em 9 execuções; até 250 ms de erro: 50 de 168. Ainda não aberto em um navegador."
    ],
    "liveLabel": "Jogar no navegador",
    "shots": {
      "one-button-fishing-1": "O menu com as três músicas, o barco e a boia ao entardecer.",
      "one-button-fishing-2": "Um peixe fisgado pula para fora da água enquanto anéis de mordida se fecham sobre a boia."
    }
  },
  "roadie": {
    "skill": "Salesforce (Lightning e Apex)",
    "tagline": "Um gerenciador de turnês para bandas no Salesforce: turnês, shows, contratos e dinheiro.",
    "summary": [
      "O Roadie é um projeto Salesforce DX para a Developer Edition gratuita. Turnês, locais, shows e despesas são objetos personalizados; o Apex acerta cada show (o maior valor entre o cachê garantido e a divisão da bilheteria sobre a receita de ingressos) e um gatilho recusa reservas duplicadas, datas fora da turnê e locais com ingressos demais. Um quadro de turnê em Lightning mostra receita, pagamento, despesas, líquido e ocupação por turnê.",
      "A página de demonstração roda os componentes web Lightning reais, compilados com o LWC de código aberto, contra uma cópia em JavaScript da lógica do Apex, sobre dados inventados. Não é uma gravação de uma org: os testes Apex e a implantação numa org Developer Edition ainda não foram executados."
    ],
    "checks": [
      "see_it_run.py: análise do Apex de 12 arquivos, conversão de metadados pela CLI sf (50 arquivos), 14 testes Jest, 5 testes da cópia, uma reconstrução da página idêntica byte a byte, e a página no Chromium; 21 de 21 verificações.",
      "prove.py: os 13 números do README são iguais aos de uma nova execução.",
      "Ainda não executado: os 21 métodos de teste Apex e a cobertura, que exigem uma org."
    ],
    "liveLabel": "Abrir o quadro da turnê",
    "shots": {
      "roadie-1-tour-board": "O quadro da turnê: três turnês à esquerda, a Salt and Static Tour com seus blocos de dinheiro e seis shows à direita.",
      "roadie-2-double-booking-refused": "Adicionar um segundo show em 2 de março é recusado com a mensagem: “This tour already has a show on that date.” (mensagem do app, em inglês).",
      "roadie-3-show-added": "Um show adicionado em 7 de março; os blocos de pagamento e de líquido mudaram.",
      "roadie-4-over-budget": "A Winter Coast Run, mostrada acima do orçamento em US$ 600."
    }
  },
  "showcase-analytics": {
    "skill": "PostHog",
    "tagline": "PostHog para este site, sem dados pessoais, com um relatório de funil e retenção.",
    "summary": [
      "O posthog-js só roda quando o build recebe uma chave de projeto: visualizações de página mais dois eventos, “Teste aqui” apertado e um filtro usado. Sem cookies, sem perfis de pessoas, sem gravação de sessão, e todo endereço é enviado sem a sua query string.",
      "A página do relatório mostra um funil e a retenção semanal a partir de uma exportação em CSV. Seus números são simulados: 120 visitantes roteirizados enviaram seus eventos pelo código real a um substituto local do PostHog, e a página diz isso."
    ],
    "checks": [
      "see_it_run.py: os patches se aplicam e passam, eventos pelo substituto, sem cookies nem query strings, nada enviado com Do Not Track ou sem chave, relatório reconstruído, página no Chromium, autores dos commits; 30 de 30 verificações.",
      "prove.py: cada número do README medido de novo, incluindo uma nova execução dos 120 visitantes roteirizados."
    ],
    "liveLabel": "Ver o relatório (dados simulados)",
    "shots": {
      "showcase-analytics-1": "O relatório, marcado como dados simulados: 120 visitantes, 84,2 % abriram uma página de projeto, 59,2 % apertaram “Teste aqui”, e a tabela de retenção semanal.",
      "showcase-analytics-2": "Visualizações de página por semana, as demos mais iniciadas e os filtros usados.",
      "showcase-analytics-3": "O relatório no modo escuro: visualizações de página por idioma e a lista do que o site envia."
    }
  },
  "merch-drop": {
    "skill": "Shopify",
    "tagline": "Um tema e app Shopify para um drop de merch com hora marcada: contagem e botão travado.",
    "summary": [
      "O tema faz a contagem regressiva até a hora do drop e mantém o botão Add to cart travado até lá, destravando-o sem recarregar. O app guarda a hora do drop num metacampo da loja, agenda os produtos do drop na Online Store e acrescenta um bloco de contagem regressiva para qualquer tema Online Store 2.0.",
      "A banda e seus seis produtos são inventados. A prévia renderiza os próprios arquivos Liquid do tema com LiquidJS e diz isso em todas as páginas; a execução numa loja de desenvolvimento Shopify ainda não foi feita."
    ],
    "checks": [
      "see_it_run.py: Theme Check no tema e no bloco do app, pacote do tema, build do app, 19 testes do app, 15 páginas de prévia, 14 verificações no navegador, autores dos commits; 13 de 13 verificações.",
      "prove.py: cada número do README medido de novo."
    ],
    "liveLabel": "Experimentar a prévia da loja (não é a loja Shopify)",
    "shots": {
      "merch-drop-1": "Página inicial da prévia: Tour merch 2027 com uma contagem de 1 dia 2 horas até o drop e os quatro produtos do drop.",
      "merch-drop-2": "A Comet Tail Tee antes do drop: a contagem regressiva e um botão cinza travado que diz Not yet.",
      "merch-drop-3": "A Comet Tail Tee na hora do drop: The drop is live, tamanho M adicionado e o carrinho em 1.",
      "merch-drop-4": "O bloco Drop countdown do app renderizado com suas configurações padrão."
    }
  },
  "maze-voice": {
    "skill": "Robótica (ROS)",
    "tagline": "Conduza um robô de labirinto por voz, offline, no ROS 2 e no navegador.",
    "summary": [
      "Diga “forward two”, “turn right” ou “go home” e o robô percorre o labirinto. A fala é transformada em texto offline pelo PocketSphinx, limitada às frases que o robô entende, e um pequeno controlador transforma cada comando em velocidades de roda, para antes das paredes e planeja o caminho de volta.",
      "Os nós do ROS 2 e o mundo do Gazebo estão escritos, mas ainda não foram executados, porque o ROS 2 não pôde ser instalado onde o projeto foi construído. O mesmo núcleo em Python conduz um simulador 2D que já foi executado, e a página do navegador roda uma cópia em JavaScript dele que um teste mantém idêntica."
    ],
    "checks": [
      "57 testes automatizados: analisador, controlador, paridade entre o navegador e o Python, mundo e arquivos do pacote, fala e uma reprodução do log gravado.",
      "Fala offline: 128 de 156 comandos sintetizados certos (82,1 %), 75 de 78 para a voz do inglês dos EUA, mediana de 30,4 ms por frase.",
      "Execução gravada do simulador 2D em 2026-12-16: 19 de 19 comandos falados certos, objetivo alcançado, 0 batidas em paredes. Ainda não executado: os nós do ROS 2, o Gazebo, o Vosk, um microfone real."
    ],
    "liveLabel": "Conduzir o simulador 2D ou ver a gravação",
    "shots": {
      "maze-voice-1": "O labirinto no início, com o robô na célula START e uma lista vazia de comandos ouvidos.",
      "maze-voice-2": "Depois de seis comandos digitados, o robô percorreu parte da rota; seu caminho está desenhado em azul.",
      "maze-voice-3": "O comando “forward five” bate numa parede e o robô para diante dela.",
      "maze-voice-4": "A execução gravada na metade, com os comandos transcritos listados e o rótulo de gravação.",
      "maze-voice-5": "A execução gravada no fim: o robô na célula GOAL."
    }
  },
  "cielo": {
    "skill": "Google Cloud",
    "tagline": "Uma previsão para observar estrelas no Atacama em Cloud Run, Firestore e Pub/Sub.",
    "summary": [
      "Toda manhã, um trabalho agendado chama um serviço no Cloud Run que prevê a cobertura de nuvens das próximas sete noites em cinco lugares do norte do Chile com um pequeno modelo scikit-learn, calcula as horas escuras e o luar com fórmulas de astronomia e guarda no Firestore uma nota de 0 a 100 por noite. Um push do Pub/Sub devolve o resultado ao serviço, que grava um alerta para cada noite que vale a saída.",
      "Rodou nos emuladores oficiais do Firestore e do Pub/Sub sem conta Google; um temporizador local faz o papel do Cloud Scheduler. Os dados de tempo são simulados porque a máquina de build não alcançava o Open-Meteo; um script busca o histórico real para um novo treino."
    ],
    "checks": [
      "17 de 17 verificações nos emuladores: 35 previsões no Firestore, o push do Pub/Sub gravou 9 alertas, a segunda execução agendada atualizou os mesmos documentos.",
      "25 testes. Sol e Lua com diferença de 0,01 e 0,4 grau em relação à biblioteca ephem. Não executado no Google Cloud real nem com dados reais de tempo."
    ],
    "liveLabel": "Abrir a previsão gravada",
    "shots": {
      "cielo-1": "A grade de previsão de sete noites para cinco lugares do norte do Chile, colorida pela nota, da execução gravada.",
      "cielo-2": "A calculadora na aba mostrando uma noite de lua nova em San Pedro de Atacama com 7,67 horas de escuridão sem lua."
    }
  },
  "voz": {
    "skill": "Azure",
    "tagline": "Um intérprete de fala espanhol-inglês feito com Azure Functions em filas.",
    "summary": [
      "Envie um arquivo WAV em espanhol ou inglês e receba a tradução falada. Uma função HTTP guarda o áudio como blob e coloca um trabalho na fila; três funções acionadas pela fila então o ouvem com o Whisper small, o traduzem com o Qwen3 1.7B e o falam com uma voz Piper, gravando cada resultado no registro do trabalho.",
      "Rodou no runtime do Azure Functions com o Azurite e sem conta Azure. Azure Speech e Azure OpenAI foram substituídos por modelos gratuitos na mesma máquina. A entrada em espanhol é fala sintética; as duas gravações humanas são em inglês."
    ],
    "checks": [
      "35 de 35 verificações no runtime do Functions com o Azurite: 8 pedidos pelas três etapas em fila, mediana de 6,3 s cada, filas vazias depois.",
      "1 erro de palavra em 85 palavras nas amostras; chrF 73,2 (espanhol para inglês) e 80,2 (inglês para espanhol) em 12 pares de frases. 16 testes. Não executado no próprio Azure."
    ],
    "liveLabel": "Ver a execução gravada",
    "shots": {
      "voz-1": "Três trabalhos gravados: fala em espanhol na entrada, a transcrição, a tradução em inglês e a saída falada em inglês com as formas de onda.",
      "voz-2": "A reprodução da fila mostrando transcrever, traduzir e falar para oito pedidos, acima da lista de verificações aprovadas."
    }
  },
  "pocketseismo": {
    "skill": "Swift",
    "tagline": "Um sismógrafo de bolso: detectar o tremor, cronometrar as ondas, estimar a magnitude.",
    "summary": [
      "Um pacote Swift faz o que uma agência sismológica faz com uma estação: filtra o movimento com um passa-banda, dispara num salto da razão entre a energia de curto e de longo prazo (STA/LTA), marca as chegadas P e S, tira a distância do tempo entre elas e estima a magnitude local com um sismógrafo Wood-Anderson simulado. A página reproduz uma execução gravada desse código Swift numa gravação real de sismógrafo e em sismos simulados, e diz isso no topo.",
      "O mesmo pacote é testado no Linux e usado sem mudanças por um aplicativo de iPhone com SwiftUI e CoreMotion. O GitHub Actions compila o aplicativo de iPhone no macOS sem assinatura, mas ele não rodou num telefone. A página é uma reprodução porque o SDK Swift WebAssembly não pôde ser baixado onde ela foi feita."
    ],
    "checks": [
      "Numa gravação real de sismógrafo de três eixos (estação RJOB, Baviera, dados de exemplo do ObsPy), o passa-banda em Swift bate com o SciPy e o STA/LTA em Swift com o ObsPy com diferença menor que 1e-11, com tempos de disparo idênticos (tools/prove.py).",
      "500 sismos simulados de magnitude 4 a 6 a 10 a 120 km: 284 dispararam, erro de magnitude médio de 0,02 e pior de 0,19, erro de distância médio de 0,8 km (tools/prove.py).",
      "14 de 14 testes Swift no Linux e 11 de 11 verificações da página de reprodução no Chromium sem janela. SwiftWasm, o aplicativo de iPhone num telefone e um telefone real num sismo real ainda não foram testados."
    ],
    "liveLabel": "Reproduzir a gravação",
    "shots": {
      "pocketseismo-1": "A gravação real RJOB com a razão de disparo subindo quando o sismo chega.",
      "pocketseismo-2": "Um sismo simulado de magnitude 5 a 40 km, com as chegadas, a distância e a magnitude encontradas.",
      "pocketseismo-3": "Um sismo de magnitude 5,8 a 95 km, com as chegadas P e S marcadas."
    }
  },
  "snow-day": {
    "skill": "Snowflake",
    "tagline": "Neve e geada em Seattle e Nova York (dados da NOAA), com Snowpark e Streamlit.",
    "summary": [
      "Um pipeline em Snowpark for Python transforma 2.922 dias de tempo da NOAA em resumos mensais e de inverno, sequências de dias de geada (uma janela ROW_NUMBER) e uma regra de neve de uma linha escolhida em 2012-2014 e avaliada em 2015.",
      "Toda transformação roda no modo de teste local do Snowpark e é conferida com pandas puro, sem conta Snowflake. O aplicativo Streamlit roda na página com stlite; o SQL do Snowflake (stages, papéis, uma política de acesso por linha para cada cidade) está escrito, não executado."
    ],
    "checks": [
      "5 de 5 verificações em um comando: 30 de 30 testes (2 bugs do teste local fixados como xfail), uma nova execução gera os mesmos 7 arquivos, o streamlit run responde à checagem de saúde.",
      "Regra de neve em 2015, um ano nunca visto: 17 de 20 dias de neve, precisão 0,61, revocação 0,85. Não executado numa conta Snowflake."
    ],
    "liveLabel": "Abrir o aplicativo",
    "shots": {
      "snow-day-1": "O aplicativo no navegador: dias de neve, dias de geada e a maior sequência de geada em Nova York e Seattle.",
      "snow-day-2": "Dias de neve por mês e o controle “vai nevar”, que responde 82 % para uma máxima de 3 C com chuva ou neve.",
      "snow-day-3": "Precisão, revocação e F1 da regra de neve por temperatura, acima da tabela das maiores sequências de geada."
    }
  },
  "hud-kit": {
    "skill": "Figma",
    "tagline": "Um sistema de design de HUD de jogo: tokens, 8 componentes, plugins Figma e Penpot.",
    "summary": [
      "Tokens de design no formato W3C (um conjunto base e dois temas, Cyan e Amber) e 8 componentes de HUD com 32 variantes, guardados como dados. Um plugin do Figma e um do Penpot leem os mesmos dados e constroem variáveis ou conjuntos de tokens, temas, estilos de texto ou tipografias e os componentes, com cada camada ligada aos seus tokens.",
      "O plugin do Penpot rodou no Penpot 2.20.0, hospedado localmente no Docker sem conta nenhuma; essa execução foi gravada e é reproduzida numa segunda página, penpot-run/. O plugin do Figma é testado contra um substituto do Figma e ainda não rodou no Figma, porque o Figma exige login."
    ],
    "checks": [
      "50 testes: 27 do plugin do Figma contra um substituto do Figma (sem mudanças) e 23 do plugin do Penpot contra um substituto do Penpot, com checagem estrita de tipos contra as tipagens de plugin dos dois aplicativos.",
      "Execução gravada no Penpot 2.20.0 em 2026-12-18: 13 de 13 verificações; 74 tokens, 9 tipografias, 8 componentes com 32 variantes e 380 ligações de tokens; a troca de tema recolore a tela; a exportação devolve todos os 73 tokens.",
      "Ainda não executado: o plugin do Figma no Figma (exige login), a execução do Penpot no Windows 11."
    ],
    "liveLabel": "Abrir os tokens e componentes",
    "shots": {
      "hud-kit-1": "A página HUD Kit no Penpot local depois do plugin: 8 componentes com suas variantes e um quadro de prévia, tema Cyan.",
      "hud-kit-2": "O componente Health Bar no Penpot, 4 variantes, depois que o plugin trocou o tema de tokens para Amber.",
      "hud-kit-3": "O painel Tokens do Penpot com o tema HUD / Amber ativo e os tokens de cor criados pelo plugin."
    }
  },
  "desert-compass": {
    "skill": "Kotlin",
    "tagline": "O caminho do Sol e as estrelas mais brilhantes em qualquer lugar e hora.",
    "summary": [
      "Escolha um lugar e um horário e a página desenha o caminho do Sol ao longo do dia e as 1.630 estrelas mais brilhantes do Yale Bright Star Catalogue como estão sobre aquele lugar; arraste o céu para olhar em volta. A astronomia é escrita em Kotlin a partir de Meeus, Astronomical Algorithms, e compilada para WebAssembly, então roda na aba sem servidor.",
      "O mesmo módulo Kotlin roda na JVM para os testes e é compartilhado com um aplicativo Android cuja bússola e sensores de inclinação giram a vista. O GitHub Actions compila o aplicativo Android e a versão web em Compose; o aplicativo ainda não rodou num telefone."
    ],
    "checks": [
      "A direção do Sol comparada com o Skyfield e a efeméride JPL DE421, a cada hora de 2025 a 2030 sobre Iquique: pior diferença de 0,010 grau em 52.584 momentos (tools/prove.py).",
      "15 de 15 testes unitários, incluindo os exemplos resolvidos de Meeus e o nascer e o pôr do Sol a menos de 30 s da efeméride em 5 datas.",
      "8 de 8 verificações da página construída no Chromium sem janela: altura do Sol a 0,001 grau da referência, 837 estrelas acima do horizonte, arrastar gira a vista no ângulo esperado. O GitHub Actions compila o APK e a versão web em Compose; os sensores do telefone ainda não foram testados."
    ],
    "liveLabel": "Abrir o céu",
    "shots": {
      "desert-compass-1": "Noite sobre Iquique olhando para o sul, com as estrelas austrais e seus nomes.",
      "desert-compass-2": "O Sol se pondo a oeste de Iquique, com o seu caminho e as horas marcadas.",
      "desert-compass-3": "O caminho inteiro do Sol no solstício de dezembro, passando quase a pino ao meio-dia."
    }
  },
  "on-air-light": {
    "skill": "Embarcados / IoT (ESP32)",
    "tagline": "Firmware ESP32 de uma luminária vermelha na transmissão, em ESP32 emulado.",
    "summary": [
      "Um anel de 16 LEDs: três quartos ficam vermelhos e “respiram” enquanto a transmissão está no ar, e o último quarto mostra o resultado mais recente do GitHub Actions (âmbar rodando, verde aprovado, roxo com falha). Um PC ou um job de CI avisa a luminária por uma pequena API web com um token.",
      "O firmware rodou no QEMU da Espressif, um emulador gratuito do ESP32, com Ethernet emulada no lugar do Wi-Fi; as cores dos LEDs que ele calculou foram impressas na porta serial e são reproduzidas na página. Ele ainda não rodou numa placa nem num anel de LED reais."
    ],
    "checks": [
      "330 verificações no computador sob AddressSanitizer e UndefinedBehaviorSanitizer, 200.000 requisições HTTP com fuzzing e 30.000 respostas danificadas do GitHub sem travar, 19 verificações no simulador.",
      "Execução gravada no QEMU da Espressif em 2026-12-17: 9 de 9 requisições web respondidas, 12 de 12 verificações de estado dos LEDs, 25 quadros por segundo, maior corrente estimada de 387 mA.",
      "O build para a placa (Wi-Fi, mDNS, driver de LED) compila com ESP-IDF 6.1 e Arduino-ESP32 4.0.0. Ainda não executado: um ESP32 real, LEDs reais, Wi-Fi, consulta ao GitHub."
    ],
    "liveLabel": "Ver a execução gravada no QEMU",
    "shots": {
      "on-air-light-1": "Transmissão no ar: doze LEDs vermelhos, depois que o firmware respondeu 200 ao pedido de transmissão.",
      "on-air-light-2": "CI rodando: um LED âmbar gira no último quarto enquanto a transmissão continua vermelha.",
      "on-air-light-3": "O fim da execução: transmissão desligada, CI verde e as 12 verificações aprovadas nesta execução."
    }
  },
  "job-market-model": {
    "skill": "Looker",
    "tagline": "Um modelo semântico em Malloy de vagas tech reais da América Latina no navegador.",
    "summary": [
      "O modelo fica sobre o armazém DuckDB que o LatAm Tech Job Report constrói a partir de 318 vagas reais do Get on Board: fontes unidas a países e habilidades, dimensões, medidas, visões aninhadas e um painel. As contagens de vagas e as médias salariais continuam certas através da junção um-para-muitos das habilidades.",
      "Na página ao vivo, o Malloy compila o modelo para SQL na aba e o DuckDB-WASM o executa, com o SQL mostrado em cada consulta e uma caixa para escrever novas. 698 valores são conferidos com SQL puro, e o mesmo modelo está escrito em LookML, não executado porque o Looker é pago."
    ],
    "checks": [
      "8 de 8 verificações em um comando: armazém reconstruído com o pipeline da linha 17, 698 valores do Malloy iguais ao SQL puro, 11 de 11 consultas idênticas no DuckDB-WASM e no arquivo DuckDB.",
      "Página verificada no Chromium no Windows 11; Looker não executado (pago)."
    ],
    "liveLabel": "Abrir o painel",
    "shots": {
      "job-market-model-1": "Painel desenhado a partir de uma execução real do DuckDB-WASM: 318 vagas, 90 empresas, vagas por semana e as principais habilidades, SQL na frente.",
      "job-market-model-2": "Perfis por país: cada país com suas cinco principais habilidades e seus modos de trabalho, a partir de duas visões Malloy aninhadas.",
      "job-market-model-3": "Uma consulta digitada na página e executada na aba: número de vagas e salário médio por faixa salarial."
    }
  },
  "draft-desk": {
    "skill": "Aplicativos de help desk",
    "tagline": "Rascunha respostas a chamados a partir de artigos de ajuda, dentro do Zammad.",
    "summary": [
      "Quando um cliente abre um chamado no Zammad (código aberto, em Docker), um gatilho chama um webhook assinado. O Draft Desk pesquisa a base de conhecimento com BM25 e acrescenta ao chamado um rascunho de resposta como nota interna, ou diz que nenhum artigo serve e deixa o chamado para uma pessoa.",
      "A página ao vivo reproduz uma execução real gravada com o Zammad 7.3.1 e permite testar o mesmo redator no navegador; um teste de paridade mantém a versão do navegador igual à versão Python."
    ],
    "checks": [
      "6 de 6 verificações em um comando: 29 de 29 testes unitários, no conjunto de teste o artigo certo em primeiro 24 de 24 vezes com 0 rascunhos errados, um chamado real do Zammad recebe uma nota rascunhada.",
      "O Zammad não tem barra lateral de extensões, então a barra lateral é uma página separada, não incorporada à visão do chamado. Nenhum chamado de cliente real usado."
    ],
    "liveLabel": "Abrir a reprodução e a demo",
    "shots": {
      "draft-desk-1": "Um chamado na interface web real do Zammad com a resposta rascunhada como nota interna e o artigo consultado.",
      "draft-desk-2": "A página de reprodução: 8 chamados abertos, 8 notas postadas, 4 respostas rascunhadas, 4 enviados a uma pessoa, mediana de 4,7 segundos.",
      "draft-desk-3": "A página lateral com a pergunta do cliente, a resposta sugerida e os artigos consultados."
    }
  },
  "bodega": {
    "skill": "SAP",
    "tagline": "Um estoque de dois armazéns em SAP CAP, com UI Fiori elements sem servidor.",
    "summary": [
      "Um serviço CAP OData V4 sobre SQLite guarda produtos, estoque por armazém e um registro de movimentos. O estoque só muda pelas ações de entrada, saída e transferência, que se recusam a retirar mais do que um armazém tem.",
      "A lista e a página de objeto do Fiori elements vêm só de anotações. Na página ao vivo, um service worker faz o papel do serviço OData com um simulador, e 50 testes conferem que o simulador responde às mesmas requisições exatamente como o servidor CAP real."
    ],
    "checks": [
      "7 de 7 verificações em um comando: 67 de 67 testes (17 testes do serviço, 50 comparações simulador contra CAP), linter UI5 sem apontamentos, entrada de estoque por HTTP com cds-serve.",
      "A página ao vivo foi aberta no Chrome: a lista e a página de um produto aparecem com o simulador. SAP BTP ainda não executado."
    ],
    "liveLabel": "Abrir o aplicativo",
    "shots": {
      "bodega-1": "A lista do Fiori elements com 16 produtos, estoque, mínimo e um status de estoque colorido.",
      "bodega-2": "A página de um produto, LED bulb 9 W: os detalhes, o estoque por armazém e o histórico de movimentos."
    }
  },
  "grokking-lab": {
    "skill": "Pesquisa em aprendizado de máquina",
    "tagline": "Um pequeno transformer generaliza tarde: quando, e o que ele aprendeu.",
    "summary": [
      "Um transformer de uma camada, escrito à mão em PyTorch, é treinado em (a + b) mod 97 com parte de todos os pares de números. Ele aprende cedo os pares de treino e ainda erra nos pares nunca vistos; milhares de passos depois, a precisão neles dá um salto. Esse efeito se chama grokking.",
      "Ablações com controles de frequências aleatórias testam o que o modelo treinado calcula: sua representação usa poucas frequências de seno e cosseno. Isso reproduz e estende trabalhos publicados; não é uma descoberta nova."
    ],
    "checks": [
      "Execução principal: precisão de treino de 99 % alcançada no passo 150, precisão fora do treino no passo 8.250; precisão final em 6.586 pares nunca treinados: 100,0 %.",
      "3 de 48 frequências guardam 98,1 % da energia da representação. Mantendo só elas, a precisão fora do treino é de 100,0 %; removendo-as, 1,0 %; removendo a mesma quantidade de aleatórias, 100,0 % (média de 5).",
      "Uma fórmula de cossenos com essas frequências explica 98,5 % da variância das notas de saída; com frequências aleatórias, 0,0 %."
    ],
    "liveLabel": "Ler o relatório",
    "shots": {
      "grokking-lab-1": "Precisão e perda ao longo de 20.000 passos de treino: os pares de treino são aprendidos logo, os pares nunca vistos bem depois.",
      "grokking-lab-2": "Energia da representação treinada por frequência de Fourier: quase tudo em k = 1, 10 e 45.",
      "grokking-lab-3": "Grade da mediana de passos até 99 % de precisão por weight decay e parcela de pares usada no treino."
    }
  }
};

/** The project with every reader-facing text in this language; anything missing stays in English. */
export function localize(project: Project): Project {
  const t = texts[project.slug];
  if (!t) return project;
  return {
    ...project,
    skill: t.skill,
    tagline: t.tagline,
    summary: t.summary,
    checks: t.checks,
    noLive: project.noLive ? (t.noLive ?? project.noLive) : undefined,
    live: project.live ? { ...project.live, label: t.liveLabel ?? project.live.label } : undefined,
    shots: project.shots.map((shot) => ({ ...shot, alt: t.shots?.[shot.file] ?? shot.alt })),
  };
}

/** Puts values into a ui text: fill(ui['grid.countAll'], { count: 61 }). */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
