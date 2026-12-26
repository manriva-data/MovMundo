# MovMundo • Nova Aurora

**0 de 43 seções concluídas · 43 restantes · 27 parciais · 16 não iniciadas**

Protótipo jogável para computador. Abra [index.html](index.html) em um navegador com WebGL. A biblioteca Three.js r160 e sua licença estão incluídas. A execução dispensa instalação e internet.

- Arraste para navegar, use a roda para aproximar e o botão direito para girar e inclinar. A casa restaura a câmera. Clique em uma construção para inspecionar.
- Em Ônibus, marque dois ou mais cruzamentos. Em Trem, siga os pontos da via elevada na margem oeste. Ajuste tarifa e pausa no terminal de origem. Criar linha compra um veículo e instala as paradas.
- Em Conexões, ative os corredores predefinidos de metrô elevado, bonde elétrico e balsa. Clique nos nomes dos terminais para aproximar a câmera. Para inspecionar um bairro, clique num edifício e escolha Conhecer bairro.
- Em Linhas, acompanhe filas, ocupação e receita. Adicione veículos para atender mais passageiros. Em Demanda, consulte estimativas por parada e localize bairros.
- Pause ou acelere até 20×. O jogo grava uma partida no navegador a cada dez segundos, ao sair e ao clicar em Salvar. Reabra no mesmo navegador, perfil e caminho. O Git preserva o projeto. A partida fica no armazenamento local e pode ser perdida ao limpar os dados.

## Progresso por seção

A contagem inclui o objetivo, os dois roteiros e as instruções finais. Uma seção parcial continua entre as restantes. O [documento mestre](DESIGN.md) detalha o backlog e os critérios de aceite. Veja também o [plano técnico](PROJETO.md).

| Nº | Seções parciais | O que já funciona |
|---|---|---|
| 1, 2 | Objetivo e pilares | Planejamento, operação e economia ligados |
| 3 | Direção visual | Cidade 3D, relevo, vegetação, câmera e veículos |
| 4, 6 | Menu e mapas | Retomada automática e um cenário procedural com rio |
| 7 | Crescimento | Duas áreas de expansão em quatro etapas cada |
| 8 | Geradores de demanda | Estimativa por bairro e horário |
| 11, 12, 13 | Modos, infraestrutura e rotas | Ônibus, trem, paradas e cálculo sobre a rede |
| 16, 17 | Veículos e paradas | Movimento, embarque, desembarque, filas e limite de carga |
| 18, 19 | Integração e trânsito | Transferência simplificada e carros de cenário nas avenidas |
| 20, 21 | Finanças e frota | Compra, tarifas e custo de percurso |
| 24 | Indicadores | Embarques, filas, ocupação e receita |
| 29, 30, 31 | Interface, telas e tempo | Menus ilustrados, painéis, relógio e velocidades |
| 36 | Nova Aurora | 85 mil habitantes, oito bairros, 35 milhões, duas pontes e ferrovia |
| 37, 38, 39 | Arquitetura, dados e persistência | Grafo, estado central, simulação em passos fixos e gravação local v1 |
| 40, 42, 43 | Roteiro v1, aceite e desenvolvimento | Fundação e primeira operação em teste |

**Não iniciadas** — 5 configuração de partida, 9 matriz de viagens, 10 inteligência dos passageiros, 14 dimensionamento, 15 escalas, 22 eventos, 23 central de alertas, 25 camadas, 26 anotações, 27 cenários de planejamento, 28 assistente, 32 modos de jogo, 33 tecnologias, 34 satisfação, 35 sustentabilidade, 41 cidades reais.

## Limites e próximas etapas

A população das duas novas áreas cresce a cada seis horas simuladas. A cada 800 moradores abre uma etapa com ruas e 24 edifícios. Uma parada no bairro ou a menos de 125 unidades do acesso dobra o ritmo. O limite atual é de 3.200 habitantes por área. O crescimento é programado, sem migração ou mercado imobiliário.

Aurora Central e Rodoviária Leste recebem 60 passageiros a cada hora quando há serviço local. O trem e o ônibus regionais representam chegadas externas, sem outras cidades simuladas. Um quarto dos desembarques, arredondado para baixo, entra na fila da primeira linha de outro modo no mesmo ponto. A baldeação ainda cobra nova tarifa. Carros e garagem são visuais e não interferem no trânsito. A ferrovia, o metrô, os trilhos do bonde e os cais já existem no cenário.

A cidade usa uma semente fixa e uma malha deformada. Os terrenos são aproximados e podem ocorrer sobreposições nas curvas. Os edifícios são modelos geométricos simples. Faltam equipamentos como hospitais, universidades e estádio. A ferrovia é preexistente. Linhas são de ida e volta e ainda não podem ser editadas ou removidas. Cada linha gera sua própria fila por parada, inclusive onde há sobreposição. O desembarque intermediário é de 40%. A pausa no terminal não garante frequência regular. Os preços são provisórios.

Próxima etapa prevista — compartilhar a demanda entre linhas, definir destinos, medir espera, escalonar partidas e testar integração. Depois, seguir as etapas da seção 40.

## Verificação

Execute `node test.cjs` para conferir população, conectividade, travessias, trilhos, orçamento e carga. Com 800 passageiros/h por terminal, a fila total passou de 1.200 após uma hora para 287 uma hora depois da compra de dez ônibus adicionais. O teste compara embarques, receitas e custos com a mesma partida sem reforço. Ainda faltam espera, satisfação, congestionamentos, falhas e integrações do ensaio da seção 42.

No Chrome foram exercitados criação de duas linhas pelo mapa, avanço da simulação e recarga com saldo e embarques preservados.
