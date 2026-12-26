# MovMundo — guia de implantação e auditoria

Auditoria do código da revisão 66dd2b3, aprovada e publicada. O documento mestre continua sendo [DESIGN.md](DESIGN.md). Este guia relaciona a visão do produto à implementação presente e organiza as próximas entregas. As prioridades abaixo são uma proposta de execução, não representam novas funcionalidades já concluídas.

**43 seções auditadas. 0 concluídas integralmente, 28 parcialmente implementadas e 15 não iniciadas. Todas as 43 ainda têm pendências.**

Uma função disponível no protótipo não encerra a seção inteira. A contagem é por seção do documento, incluindo objetivo, arquitetura e roteiros. Ela não é uma porcentagem do esforço total ou do progresso do jogo.

## O que a cidade já contém

- Nova Aurora com oito bairros iniciais, 85 mil habitantes declarados e duas áreas de expansão, Jardim da Serra e Vila das Flores.
- Rede conectada de ruas com três faixas de largura, rio, duas pontes principais, relevo, vegetação e avenidas de saída.
- Casas, comércio, padarias, condomínios, torres e galpões representados por modelos procedurais simples.
- Verificação de afastamento entre edifícios e vias. Edifícios são encolhidos ou descartados quando não cabem.
- Garagem de ônibus construível, ambiente interno navegável em terceira pessoa, showroom, compra e personalização de três carrocerias, motoristas, oficina e posto instaláveis.
- Rodoviária Central pública desde o início, terminais adicionais construíveis, ferrovia e corredores predefinidos de metrô elevado, bonde elétrico e balsa.
- Linhas de ônibus sobre a malha viária, veículos em operação, filas, embarques, desembarques, tarifas, custos, recolhimento e exclusão de linhas.
- Carros e pedestres de cenário. Pessoas nos pontos representam a fila, até 24 figuras por parada.
- Pausa, aceleração e salvamento local de uma partida.

## O que falta implantar na cidade

| Área | Pendência concreta | Relação com o documento |
|---|---|---|
| Equipamentos de Nova Aurora | Duas universidades, três hospitais, shopping e estádio reconhecíveis, com localização e funcionamento próprios. O centro comercial e o distrito industrial ainda são categorias de edifícios, sem a operação institucional prevista. | 8 e 36 |
| Educação, saúde e serviços | Escolas, serviços locais e instituições com capacidade, horário e demanda. | 3, 7 e 8 |
| Geografia | Lagos, praias e variedade de terrenos e cenários. O rio atual é um corredor procedural simples. | 3 e 6 |
| Conexões regionais | Aeroporto, porto e municípios externos com serviços e demanda própria. Ônibus e trem regionais atuais representam chegadas periódicas, sem cidades externas simuladas. | 7, 8 e 36 |
| Ruas e bairros | Traçados mais orgânicos, ruas curvas e diagonais, interseções detalhadas, lotes poligonais e frentes de imóveis orientadas para o acesso. A malha atual é uma grade deformada. | 3, 6 e 7 e correções do usuário |
| Crescimento | Novos bairros e empreendimentos gerados segundo população, transporte e economia. Hoje existem apenas duas expansões predefinidas com teto de 3.200 moradores cada. | 7 e 36 |
| Passageiros | Viagens com origem e destino, escolha de itinerário, caminhada, espera medida e perfis de passageiros. Filas atuais são geradas independentemente por linha. | 8, 9 e 10 |
| Integração | Rede multimodal com escolha de conexões, caminhada entre plataformas e tarifa integrada. Hoje 25% dos desembarques vão à primeira linha de outro modo no mesmo ponto. | 18 |
| Trânsito | Semáforos, prioridade, filas de automóveis, acidentes, interdições e congestionamento afetando os ônibus. Os carros atuais são cenográficos. | 19 |
| Transporte construível | Desenhar trilhos, estações, túneis, pontes e corredores. Hoje metrô, bonde e balsa ativam trajetos predefinidos. | 11, 12 e 13 |
| Estações e terminais | Plataformas ampliáveis, acessibilidade, capacidade, partidas previstas e conexões a pé. | 17 e 18 |
| Construção de obras | Previsão de custo, prazo, interferências, capacidade e evolução visual da obra. A construção atual é instantânea. | 12 |
| Operação | Edição de linhas, frequência regular, escalas por horário, dimensionamento e reserva. A pausa no terminal atual não equivale a uma programação de partidas. | 13, 14 e 15 |
| Frota e garagem | Identidade e escala por motorista, capacidade física do pátio, serviços com duração, idade dos veículos, peças, avarias, compra e venda e transferências entre garagens. | 15 e 21 |
| Turismo | Zonas turísticas, atrações, demanda sazonal e eventos. Mantido para depois das correções prioritárias, conforme pedido do usuário. | 6, 8 e 22 |
| Vida urbana | Ciclo dia/noite, iluminação pública, clima, estações do ano, eventos e crescimento comercial. | 3, 7 e 22 |

## Caminho visual para maior realismo

O cenário atual é 3D estilizado. A cidade usa principalmente caixas, cones, fachadas por shader e cores sem texturas de superfície. Os ônibus já têm carroceria chanfrada e peças adicionais, mas ainda são modelos procedurais simplificados. A garagem também precisa de acabamento arquitetônico.

Não é necessário decidir agora por uma troca de motor. Primeiro precisamos demonstrar um padrão visual em um trecho pequeno e medir seu custo de renderização.

| Frente visual | Entrega proposta | Como avaliar |
|---|---|---|
| Escala e desenho urbano | Definir uma escala consistente para largura das pistas, calçadas, portas, pessoas, ônibus, vagas e construções. Criar lotes que acompanhem as ruas sem diminuir casas até perderem proporção. | Inspeção próxima de esquinas, fachadas, acessos e passagem de ônibus. |
| Biblioteca arquitetônica | Criar modelos próprios de casas, apartamentos, lojas, padarias, indústrias e equipamentos públicos com telhados, esquadrias, portas, interiores sugeridos e variações por bairro. | Um quarteirão residencial e um comercial reconhecíveis em aproximação. |
| Materiais físicos | Materiais com cor, rugosidade, normais e relevo aparente para concreto, asfalto, vidro, telhas, metal, borracha e vegetação. Usar recursos próprios ou devidamente licenciados. | Superfícies distinguíveis sob diferentes ângulos de luz, com escala de textura coerente. |
| Luz e sombras | Melhorar iluminação ambiente, sombras de contato, exposição, reflexos e luzes noturnas. Hoje a sombra principal é atualizada em momentos específicos e não acompanha continuamente todo objeto móvel. | Prédios e ônibus assentados no chão, sem aparência de flutuação. Comparar dia, sombra e noite. |
| Ruas e mobiliário | Meio-fio, calçadas contínuas, rampas, drenagem, sinalização, postes, bancos, lixeiras e abrigos. | Percurso a pé contínuo e pontos de ônibus fora das faixas de circulação. |
| Veículos | Refinar curvaturas, pneus, vidros, interior, painel, bancos e articulação. Animar rodas, direção, portas e embarque. | Mesmo modelo coerente no showroom e na cidade, com detalhe próximo e versão simplificada à distância. |
| Pessoas | Modelos com proporções, roupas e animações de caminhada, espera e embarque. | Fila cresce e diminui sem figuras atravessando o ônibus ou a construção. |
| Natureza e água | Vegetação variada, margens menos uniformes, materiais de terreno misturados e água com movimento e reflexo. | Paisagem contínua além dos bairros, sem corte aparente de tabuleiro. |
| Garagem | Fachadas e interiores detalhados, áreas equipadas, circulação, sinalização discreta, iluminação e serviços animados. Relacionar o ambiente interno à sede no mapa. | Entrar, localizar o ônibus, comprar, despachar e recolher mantendo orientação espacial. |
| Desempenho | Níveis de detalhe, reutilização de geometrias e materiais, agrupamento de renderização e descarte por visibilidade. Definir orçamento após medir os computadores de referência. | Registrar tempo de quadro e uso de memória em visão regional e aproximada, com cidade e frota maiores. |

O primeiro marco visual sugerido é um quarteirão completo, um ônibus e uma área de garagem com esse tratamento. Expandir o padrão após validação evita multiplicar o acabamento atual por toda a cidade.

## Auditoria das 43 seções

| Nº | Seção | Estado | Principal pendência |
|---|---|---|---|
| 1 | Objetivo | Parcial | Completar o jogo integrado e persistente descrito no documento. |
| 2 | Pilares | Parcial | Cidade autônoma, consequências sociais e econômicas e decisões estratégicas completas. |
| 3 | Direção visual | Parcial | Realismo, biblioteca de modelos, equipamentos, dia/noite, clima e animações. |
| 4 | Menu principal | Parcial | Menu de partidas, carregar, configurações, créditos e múltiplas campanhas. Hoje abre direto na cidade ou garagem. |
| 5 | Nova partida | Não iniciada | Configuração de cidade, operadora, mapa, população, dificuldade, ano e semente. |
| 6 | Tipos de mapas | Parcial | Demais geografias e seleção de mapas. Hoje há um cenário. |
| 7 | Crescimento urbano | Parcial | Migração, verticalização, novos empreendimentos, expansão dinâmica e anúncios antecipados. |
| 8 | Geradores de demanda | Parcial | Demanda por instituição, capacidade, horário, origem e destino. |
| 9 | Origem e destino | Não iniciada | Matriz dinâmica e fluxos de viagens pela cidade. |
| 10 | Inteligência dos passageiros | Não iniciada | Escolha de modo e itinerário, perfis, custo de viagem e desistência. |
| 11 | Modalidades | Parcial | Catálogo e parâmetros de todos os modos. Os cinco modos disponíveis têm regras simplificadas. |
| 12 | Infraestrutura | Parcial | Demais obras, posicionamento livre validado, orçamento prévio e cronograma. |
| 13 | Rotas | Parcial | Edição de trajetos, tipos de linha, sentidos e programação. |
| 14 | Dimensionamento | Não iniciada | Cálculo de frequência, ciclo, capacidade e frota por faixa horária. |
| 15 | Horários e escalas | Parcial | Motoristas individuais, turnos, descansos, recarga e partidas programadas. |
| 16 | Veículos em movimento | Parcial | Aceleração e frenagem, falhas, atrasos, consumo e animações mais completos. |
| 17 | Paradas e estações | Parcial | Capacidade, expansão, acessibilidade, previsão de partidas e espera medida. |
| 18 | Integração multimodal | Parcial | Itinerários pela rede inteira, plataformas, tempos e integração tarifária. |
| 19 | Trânsito | Parcial | Simulação viária real. Só a circulação visual está presente. |
| 20 | Finanças | Parcial | Livro de transações, subsídios, empréstimos, contratos, depreciação e relatórios. |
| 21 | Frota | Parcial | Venda, aluguel, reserva completa, múltiplas garagens, idade, avarias e manutenção programada. |
| 22 | Eventos | Não iniciada | Eventos urbanos, operacionais, econômicos, climáticos e de infraestrutura. |
| 23 | Central de alertas | Não iniciada | Central classificada com localização, histórico e ações. Há avisos locais simples. |
| 24 | Indicadores | Parcial | Espera, viagem, cobertura, pontualidade, séries históricas e filtros. |
| 25 | Camadas e mapas de calor | Não iniciada | Camadas analíticas sobre o mapa. A lista de demanda atual não é uma camada. |
| 26 | Anotações | Não iniciada | Marcações persistentes de planejamento e projetos. |
| 27 | Simulação de cenários | Não iniciada | Comparação de alternativas e projeções separadas dos resultados. |
| 28 | Assistente operacional | Não iniciada | Recomendações com regras sobre dados da simulação. |
| 29 | Interface principal | Parcial | Busca, minimapa, camadas e restantes indicadores e ferramentas. |
| 30 | Telas complementares | Parcial | Centrais financeiras, de obras, eventos, pessoal, planejamento, tutorial e configurações. |
| 31 | Controle do tempo | Parcial | Avançar até horário, evento ou conclusão de obra e validar equivalência entre velocidades. |
| 32 | Modos de jogo | Não iniciada | Carreira, sandbox configurável, desafios, crise, histórico e editor. |
| 33 | Tecnologias | Não iniciada | Desbloqueios, objetivos, conquistas e marcos. |
| 34 | Satisfação | Não iniciada | Avaliação por bairro, linha, modo e perfil, com reclamações. |
| 35 | Sustentabilidade | Não iniciada | Emissões, energia, inclusão e indicadores sociais. |
| 36 | Nova Aurora | Parcial | Universidades, hospitais, shopping, estádio, objetivos e evolução da campanha. |
| 37 | Arquitetura | Parcial | Separar módulos e comandos, índices espaciais, processamento em segundo plano e otimização. |
| 38 | Dados | Parcial | Entidades, relacionamentos e históricos faltantes. |
| 39 | Salvamento | Parcial | Slots, exportação/importação, validação, migrações e recuperação de campanhas. Git preserva o projeto, não o armazenamento da partida do navegador. |
| 40 | Roteiro v1 | Parcial | Concluir as sete etapas sem considerar a fundação como produto final. |
| 41 | Cidades reais | Não iniciada | Importação geográfica e GTFS, validação de licenças e cenários reais. |
| 42 | Aceitação | Parcial | Completar os vinte critérios e o teste integrado com espera, satisfação, trânsito, falhas e integrações. |
| 43 | Organização | Parcial | Manter design, backlog, testes, decisões e documentação acompanhando cada entrega. |

## Ordem proposta para as próximas entregas

1. **Marco visual e urbanismo.** Trabalhar um quarteirão, uma área da garagem e um ônibus. Padronizar escala, lotes e materiais, medir desempenho e validar o resultado visual.
2. **Equipamentos e viagens.** Implantar os equipamentos de Nova Aurora e ligar população, emprego, estudo, saúde e chegadas regionais a uma matriz de origem e destino. Compartilhar a demanda entre linhas.
3. **Operação confiável.** Implementar edição de linhas, escalas, dimensionamento, espera, previsão de chegada e integração tarifária.
4. **Cidade viva.** Evoluir trânsito, crescimento, verticalização e novos bairros, introduzindo dia/noite, clima e eventos.
5. **Gestão e expansão multimodal.** Completar finanças, pessoal, frota, obras e construção de corredores. Expandir os modelos visuais já validados.
6. **Inteligência e produto completo.** Implementar camadas, indicadores, satisfação, sustentabilidade, planejamento, assistente, objetivos, modos e editor. Concluir salvamento e balanceamento.
7. **Cidades reais.** Seguir a segunda versão do documento após consolidar a cidade fictícia. Turismo entra após as correções prioritárias e junto à demanda e aos eventos.

A exportação de partidas deve ser antecipada se houver mudanças que afetem o formato dos salvamentos. As entregas devem preservar partidas existentes sempre que possível.

## Evidências e limites da auditoria

- Geração urbana e afastamento de vias em [city.js](city.js), [geometry.js](geometry.js), [world.js](world.js) e [region.js](region.js).
- Crescimento e conexões em [network.js](network.js). Demanda, movimento e economia em [sim.js](sim.js).
- Garagem e modelos em [depot.js](depot.js), [garage3d.js](garage3d.js) e [vehicles.js](vehicles.js).
- Filas, exclusão e seleção em [interactions.js](interactions.js). Controles e persistência em [app.js](app.js).
- [test.cjs](test.cjs) verifica conectividade, carga, orçamento, reforço de frota, recolhimento, exclusão e expansão. Os ensaios no Chrome da revisão aprovada cobriram garagem 3D, compra, contratação, serviços, seleção, recuperação e lotes.

Esta auditoria é de escopo e implementação. Não substitui testes de desempenho em diferentes computadores, revisão visual de todos os bairros ou o aceite final de cada seção.
