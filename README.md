# MovMundo • Nova Aurora

**0 de 43 seções concluídas · 43 restantes · 28 parciais · 15 não iniciadas**

Protótipo jogável para computador. Abra [index.html](index.html) em um navegador com WebGL. A biblioteca Three.js r160 e sua licença estão incluídas. A execução dispensa instalação e internet.

- Arraste para navegar, use a roda para aproximar e o botão direito para girar e inclinar. A casa restaura a câmera. Clique em uma construção para inspecionar.
- Escolha um dos sete terrenos e construa a garagem por $ 3 milhões. Ao retomar a partida, o jogo abre a garagem 3D e pausa o relógio. Volte pelo marcador da sede ou pelo botão Garagem.
- Compre um micro-ônibus, convencional ou articulado. No Showroom, use as setas para trocar de modelo e Personalizar para criar um modelo. Assim, personalize nome, pintura e lugares. Contrate motoristas por $ 2 mil e salário diário de $ 180 cada. Construir a sala aumenta o limite de 2 para 20.
- Planeje uma linha com pelo menos dois cruzamentos. Cada parada custa $ 10 mil. O primeiro ônibus apto do pátio sai da garagem e vai à origem. Para trens, selecione pontos na via elevada e compre a composição junto com a linha.
- Recolha o veículo pelo escritório e volte ao mapa para o tempo avançar. Após o desembarque ele retorna pela rede viária. Instale a oficina por $ 180 mil e o posto por $ 120 mil nos espaços da garagem. Abasteça e revise selecionando o ônibus no pátio. Abaixo de 20% de combustível ou 30% de condição, o recolhimento é automático. Para despachar novamente, são necessários pelo menos 25% de combustível e 30% de condição.
- No Pátio, construa rodoviárias nos demais terrenos disponíveis por $ 5 milhões cada. Clique no marcador para iniciar uma linha ali.
- Em Conexões, ative os corredores predefinidos de metrô elevado, bonde elétrico e balsa. Clique nos nomes dos terminais para aproximar a câmera. Para inspecionar um bairro, clique num edifício e escolha Conhecer bairro.
- Em Linhas, acompanhe filas, ocupação e receita. Adicione veículos para atender mais passageiros. Em Demanda, consulte estimativas por parada e localize bairros.
- Pause ou acelere até 20×. O jogo grava uma partida no navegador a cada dez segundos, ao sair e ao clicar em Salvar. Reabra no mesmo navegador, perfil e caminho. O Git preserva o projeto. A partida fica no armazenamento local e pode ser perdida ao limpar os dados.

## Progresso por seção

A contagem inclui o objetivo, os dois roteiros e as instruções finais. Uma seção parcial continua entre as restantes. O [guia de implantação](GUIA_IMPLANTACAO.md) audita individualmente as 43 seções e detalha as pendências da cidade e do realismo visual. O [documento mestre](DESIGN.md) preserva o escopo e os critérios de aceite. Veja também o [plano técnico](PROJETO.md).

| Nº | Seções parciais | O que já funciona |
|---|---|---|
| 1, 2 | Objetivo e pilares | Planejamento, operação e economia ligados |
| 3 | Direção visual | Cidade 3D, relevo, vegetação, câmera e veículos |
| 4, 6 | Menu e mapas | Retomada automática e um cenário procedural com rio |
| 7 | Crescimento | Duas áreas de expansão em quatro etapas cada |
| 8 | Geradores de demanda | Estimativa por bairro e horário |
| 11, 12, 13 | Modos, infraestrutura e rotas | Ônibus, trem, paradas e cálculo sobre a rede |
| 15 | Pessoal | Contratação e disponibilidade de motoristas, sem turnos |
| 16, 17 | Veículos e paradas | Movimento, embarque, desembarque, filas e limite de carga |
| 18, 19 | Integração e trânsito | Transferência simplificada e carros nas avenidas e ruas, pedestres nas calçadas |
| 20, 21 | Finanças e frota | Garagem, compra, combustível, revisão, salários e tarifas |
| 24 | Indicadores | Embarques, filas, ocupação e receita |
| 29, 30, 31 | Interface, telas e tempo | Menus ilustrados, painéis, relógio e velocidades |
| 36 | Nova Aurora | 85 mil habitantes, oito bairros, 35 milhões, duas pontes e ferrovia |
| 37, 38, 39 | Arquitetura, dados e persistência | Grafo, estado central, simulação em passos fixos e gravação local v1 |
| 40, 42, 43 | Roteiro v1, aceite e desenvolvimento | Fundação e primeira operação em teste |

**Não iniciadas** — 5 configuração de partida, 9 matriz de viagens, 10 inteligência dos passageiros, 14 dimensionamento, 22 eventos, 23 central de alertas, 25 camadas, 26 anotações, 27 cenários de planejamento, 28 assistente, 32 modos de jogo, 33 tecnologias, 34 satisfação, 35 sustentabilidade, 41 cidades reais.

## Limites e próximas etapas

A população das duas novas áreas cresce a cada seis horas simuladas. A cada 800 moradores abre uma etapa com ruas e até 24 edifícios. Lotes que não comportam o recuo são descartados. Uma parada no bairro ou a menos de 125 unidades do acesso dobra o ritmo. O limite atual é de 3.200 habitantes por área. O crescimento é programado, sem migração ou mercado imobiliário.

Aurora Central e Rodoviária Central recebem 60 passageiros a cada hora quando há serviço local. O trem e o ônibus regionais representam chegadas externas, sem outras cidades simuladas. Um quarto dos desembarques, arredondado para baixo, entra na fila da primeira linha de outro modo no mesmo ponto. A baldeação ainda cobra nova tarifa. Pedestres nas ruas e carros são visuais. Pessoas nos abrigos representam as filas reais, com limite visual de 24 por parada. Ainda não há congestionamento operacional. A garagem de carros é cenográfica. A garagem de ônibus é operacional, com câmera em terceira pessoa, showroom com modelos 3D, pátio clicável, oficina e posto construíveis, motoristas visíveis e serviços instantâneos. A ferrovia, o metrô, os trilhos do bonde e os cais já existem no cenário.

A cidade usa uma semente fixa e uma malha deformada. As dimensões das construções são reduzidas até respeitar o afastamento da via. A verificação conservadora diminuiu a densidade da cidade. Infraestruturas elevadas cruzam as ruas intencionalmente. Os edifícios são modelos geométricos simples. Faltam equipamentos como hospitais, universidades e estádio. A ferrovia é preexistente. Linhas são de ida e volta e ainda não podem ser editadas. Podem ser excluídas, recolhendo ônibus e transferindo filas para outras linhas na mesma parada. Sem outra linha, o total é registrado como não atendido. Veículos de outras modalidades ficam em reserva sem revenda. Cada linha gera sua própria fila por parada, inclusive onde há sobreposição. O desembarque intermediário é de 40%. A pausa no terminal não garante frequência regular. Os preços são provisórios.

Próxima etapa prevista — compartilhar a demanda entre linhas, definir destinos, medir espera, escalonar partidas e testar integração. Depois, seguir as etapas da seção 40.

A Rodoviária Central existe desde o início no terreno 7, é pública e pode ser localizada em Conexões. Partidas antigas que tinham garagem nesse terreno são migradas para um lote disponível. Mantidos os $ 35 milhões iniciais. Os modelos de ônibus têm peças e carroceria detalhadas, mas ainda não atingem ultrarrealismo. Faltam texturas de alta resolução, animação de portas e acabamento do ambiente interno.

## Verificação

Execute `node test.cjs` para conferir população, conectividade, travessias, trilhos, orçamento e carga. Com 800 passageiros/h por terminal, a fila total passou de 1.200 após uma hora para 173 uma hora depois da compra de dez ônibus adicionais. O teste compara embarques, receitas e custos com a mesma partida sem reforço. Ainda faltam espera, satisfação, congestionamentos, falhas e integrações do ensaio da seção 42.

Nesta revisão, no Chrome foram testados entrada no ambiente 3D, troca de modelos no showroom, clique no ônibus em movimento, exclusão de linha com retorno à garagem, filas e recarga da expansão. Os 1.070 registros de lotes da cidade expandida respeitaram o afastamento das vias. Também foram testados construção de garagem e rodoviária, contratação, recolhimento, reabastecimento e revisão. Também foram exercitados criação de duas linhas pelo mapa, avanço da simulação e recarga com saldo e embarques preservados.
