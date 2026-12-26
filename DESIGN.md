# TRANSIT WORLD
## Urban Mobility Simulator
### Documento Mestre de Desenvolvimento do Jogo

## 1. OBJETIVO DO PROJETO

Desenvolver um jogo completo de estratégia, gestão, planejamento urbano e simulação de transportes chamado provisoriamente **Transit World – Urban Mobility Simulator**.

O jogador será responsável pela mobilidade de uma cidade ou região metropolitana que cresce, se transforma e apresenta novas necessidades de deslocamento ao longo do tempo.

O objetivo não é construir a cidade diretamente, mas planejar, construir, administrar e evoluir sua infraestrutura de transportes.

O jogo deverá combinar:

- Simulação urbana;
- Planejamento estratégico;
- Gestão financeira;
- Gestão operacional;
- Construção de infraestrutura;
- Logística;
- Dimensionamento de capacidade;
- Inteligência de dados;
- Simulação econômica;
- Eventos dinâmicos;
- Visualização geográfica interativa.

O jogo deve transmitir a sensação de administrar uma cidade viva, em que cada decisão gera consequências.

Não desenvolver apenas um dashboard, uma interface demonstrativa ou uma coleção de telas estáticas. Desenvolver um jogo efetivamente funcional, interativo, persistente e com mecânicas de simulação conectadas.

---

# 2. PILARES DO JOGO

O desenvolvimento deverá respeitar seis pilares fundamentais.

### 2.1. Cidade viva

A cidade deverá crescer independentemente das ações diretas do jogador.

Novos bairros, empresas, indústrias, escolas, universidades, hospitais, centros comerciais e regiões turísticas deverão surgir conforme a evolução da simulação.

### 2.2. Realismo operacional

Os veículos deverão circular efetivamente pelo mapa, realizar paradas, embarcar e desembarcar passageiros, apresentar atrasos e reagir às condições da cidade.

### 2.3. Inteligência de dados

O jogador deverá possuir informações suficientes para tomar decisões fundamentadas sobre demanda, capacidade, custos, eficiência e qualidade do transporte.

### 2.4. Liberdade estratégica

Não deverá existir apenas uma solução correta para cada problema.

O jogador poderá construir uma rede baseada em ônibus, metrô, trem, VLT, balsas ou uma combinação dessas modalidades.

### 2.5. Consequências reais

Cada decisão deverá impactar outros componentes da simulação, como economia, população, satisfação, congestionamento, crescimento urbano e demanda.

### 2.6. Evolução contínua

Uma solução eficiente para uma cidade de 50 mil habitantes poderá se tornar insuficiente quando essa cidade atingir 500 mil habitantes.

O jogador deverá revisar continuamente suas estratégias.

---

# 3. DIREÇÃO VISUAL E EXPERIÊNCIA DO JOGADOR

O jogo deverá apresentar uma identidade visual moderna, profissional e imersiva.

Utilizar como referência conceitual a combinação de:

- Cities: Skylines — visualização urbana e crescimento das cidades;
- Transport Fever 2 — redes e movimentação dos transportes;
- Mini Metro — clareza das conexões e linhas;
- Cities in Motion 2 — gestão do transporte coletivo;
- Workers & Resources — profundidade econômica e operacional;
- OpenTTD — planejamento de redes e liberdade estratégica.

Essas referências são conceituais. Não copiar interfaces, códigos, personagens, modelos ou outros elementos protegidos.

### Estilo visual

Priorizar uma visão aérea com representação 2D avançada, 2.5D ou 3D isométrica, dependendo da viabilidade técnica.

O mapa deverá possuir:

- Ruas e avenidas;
- Edificações;
- Casas e condomínios;
- Prédios comerciais;
- Arranha-céus;
- Indústrias;
- Hospitais;
- Escolas;
- Universidades;
- Aeroportos;
- Portos;
- Parques;
- Praças;
- Árvores e vegetação;
- Rios e lagos;
- Praias;
- Pontes;
- Túneis;
- Trilhos ferroviários;
- Estações;
- Terminais;
- Garagens;
- Veículos em movimento.

Não utilizar apenas círculos, quadrados e linhas abstratas como representação definitiva da cidade.

O jogador deverá conseguir reconhecer visualmente os diferentes ambientes urbanos.

### Níveis de zoom

O mapa deverá permitir diferentes níveis de aproximação.

1. Visão regional: identificação de bairros, municípios e principais corredores.
2. Visão urbana: identificação de ruas, edificações, estações e linhas.
3. Visão operacional: acompanhamento dos veículos e pontos de parada.
4. Visão detalhada: acompanhamento de embarques, filas e movimentações próximas.

### Ciclo visual

Implementar:

- Dia e noite;
- Iluminação urbana;
- Iluminação dos veículos;
- Alterações climáticas;
- Chuva;
- Variações sazonais;
- Movimentação variável conforme o horário.

---

# 4. MENU PRINCIPAL

Criar uma tela inicial com identidade visual de jogo de estratégia e simulação.

O menu deverá conter:

- Novo jogo;
- Continuar jogo;
- Carregar jogo;
- Seleção de mapas;
- Modo carreira;
- Modo sandbox;
- Cenários e desafios;
- Editor de mapas;
- Tutorial;
- Configurações;
- Créditos.

O fundo do menu poderá apresentar uma cidade em funcionamento, com ônibus, trens e outros veículos circulando.

Implementar salvamento automático, salvamento manual e múltiplas campanhas.

---

# 5. CRIAÇÃO DE UMA NOVA PARTIDA

Permitir que o jogador configure sua experiência inicial.

### Configurações disponíveis

- Nome da cidade;
- Nome da operadora de transporte;
- País ou região fictícia;
- Moeda;
- Tipo de mapa;
- Tamanho do mapa;
- População inicial;
- Orçamento inicial;
- Dificuldade;
- Velocidade de crescimento urbano;
- Intensidade do trânsito;
- Frequência de eventos inesperados;
- Condições climáticas;
- Ano inicial;
- Tecnologias de transporte disponíveis;
- Existência ou não de infraestrutura inicial;
- Objetivos da campanha.

Permitir utilização de uma semente de geração de mapa para que diferentes jogadores possam experimentar o mesmo cenário.

### Escalas populacionais

Disponibilizar mapas com diferentes níveis de complexidade:

- Vila: 5 mil habitantes;
- Cidade pequena: 20 mil habitantes;
- Cidade média: 50 mil habitantes;
- Cidade grande: 150 mil habitantes;
- Capital regional: 500 mil habitantes;
- Metrópole: 1 milhão de habitantes;
- Megalópole: acima de 5 milhões de habitantes.

A simulação deverá ser otimizada para lidar com grandes populações através de agrupamento de passageiros e processamento por regiões.

---

# 6. TIPOS DE MAPAS

Desenvolver mapas fictícios com características geográficas e econômicas distintas.

| Mapa | Características e desafios |
|---|---|
| Cidade pequena | Orçamento limitado e crescimento progressivo |
| Cidade planejada | Avenidas largas e possibilidade de planejamento preventivo |
| Cidade litorânea | Turismo, praias e concentração costeira |
| Cidade insular | Dependência de pontes, balsas e transporte marítimo |
| Cidade montanhosa | Relevo complexo, túneis e teleféricos |
| Cidade industrial | Elevada demanda durante trocas de turno |
| Cidade histórica | Ruas estreitas e restrições de construção |
| Cidade turística | Forte sazonalidade de passageiros |
| Cidade universitária | Concentração de demanda por horários acadêmicos |
| Cidade dividida por rio | Gargalos nas travessias |
| Arquipélago | Integração hidroviária |
| Região metropolitana | Deslocamentos entre diferentes municípios |
| Megalópole | Elevada densidade e redes complexas |

Os mapas poderão ser pré-construídos ou gerados proceduralmente.

A geração procedural deverá criar cidades coerentes, evitando ruas desconectadas, edificações sobre rios ou outras inconsistências.

---

# 7. MOTOR DE CRESCIMENTO URBANO

A cidade deverá possuir um motor próprio de desenvolvimento.

O jogador não será responsável diretamente pela construção de residências ou empresas. Essas construções deverão surgir de acordo com a evolução urbana.

Simular:

- Crescimento populacional;
- Migração;
- Expansão de bairros;
- Verticalização;
- Construção de condomínios;
- Surgimento de novos centros comerciais;
- Expansão industrial;
- Novas universidades;
- Novos hospitais;
- Novos aeroportos;
- Novos centros turísticos;
- Valorização imobiliária;
- Expansão para cidades vizinhas.

A qualidade do transporte deverá influenciar o crescimento.

Uma região bem atendida poderá receber mais investimentos, enquanto uma região com mobilidade precária poderá apresentar menor desenvolvimento.

O jogo deverá comunicar antecipadamente projetos urbanos relevantes.

Exemplo:

**Comunicado da Prefeitura**

Uma nova universidade será inaugurada no bairro Nova Esperança em seis meses.

- Capacidade: 8.000 estudantes;
- Funcionários: 600;
- Previsão de demanda: 4.200 passageiros por dia;
- Maior concentração: 06h30 às 08h00 e 17h30 às 19h00;
- Situação atual: região sem cobertura de transporte adequada.

O jogador poderá preparar sua rede antes da inauguração.

---

# 8. PONTOS GERADORES DE DEMANDA

Cada edificação ou região deverá possuir características próprias de geração e recebimento de passageiros.

| Local | Exemplo de demanda | Comportamento |
|---|---:|---|
| Bairro residencial | 4.500 pessoas | Saídas pela manhã e retornos à noite |
| Universidade | 8.000 pessoas | Picos por turno |
| Hospital | 1.200 pessoas | Demanda durante todo o dia |
| Shopping | 3.500 pessoas | Tardes e finais de semana |
| Distrito industrial | 12.000 pessoas | Trocas de turno |
| Estádio | 45.000 pessoas | Eventos específicos |
| Aeroporto | 6.000 pessoas | Demanda variável |
| Centro comercial | 25.000 pessoas | Horário comercial |
| Escola | 800 pessoas | Entrada e saída |
| Praia | 9.000 pessoas | Férias e finais de semana |
| Centro de convenções | 15.000 pessoas | Congressos e eventos |
| Rodoviária | 5.000 pessoas | Integrações regionais |
| Porto | 3.000 pessoas | Atividades econômicas e turísticas |

Esses números são referências iniciais de balanceamento, não valores obrigatórios.

Cada ponto deverá informar:

- População vinculada;
- Demanda diária;
- Demanda por hora;
- Demanda prevista;
- Origem dos passageiros;
- Destino dos passageiros;
- Horários de pico;
- Demanda atendida;
- Demanda reprimida;
- Meios de transporte disponíveis;
- Distância até a parada mais próxima;
- Tempo médio de deslocamento;
- Necessidade de novas conexões.

A demanda deverá ser distribuída ao longo do dia, e não aplicada de forma constante.

---

# 9. SISTEMA DE ORIGEM E DESTINO

Implementar uma matriz dinâmica de origem e destino.

Os passageiros deverão possuir necessidades reais de deslocamento.

Exemplo:

| Origem | Destino | Passageiros por dia |
|---|---|---:|
| Bairro Norte | Centro | 4.500 |
| Bairro Norte | Universidade | 1.800 |
| Bairro Sul | Distrito Industrial | 3.200 |
| Centro | Aeroporto | 1.100 |
| Bairro Oeste | Hospital | 800 |

A demanda deverá variar conforme:

- Horário;
- Dia da semana;
- Feriados;
- Eventos;
- Condições climáticas;
- Crescimento urbano;
- Atividades comerciais;
- Horários de funcionamento das instituições;
- Disponibilidade de transporte.

O jogador deverá conseguir visualizar os principais fluxos de deslocamento através de linhas direcionais, mapas de calor e relatórios.

Essa mecânica será fundamental para o planejamento.

Não basta construir uma linha em uma região populosa. A linha deverá atender os destinos desejados pela população.

---

# 10. INTELIGÊNCIA DOS PASSAGEIROS

Os passageiros deverão escolher seus meios de transporte considerando o custo generalizado da viagem.

Considerar:

- Tempo de caminhada;
- Tempo de espera;
- Tempo embarcado;
- Tarifa;
- Número de integrações;
- Conforto;
- Lotação;
- Pontualidade;
- Segurança;
- Acessibilidade;
- Confiabilidade;
- Distância;
- Disponibilidade de automóvel;
- Disponibilidade de bicicleta.

Criar diferentes perfis de passageiros:

- Estudantes;
- Trabalhadores;
- Turistas;
- Idosos;
- Pessoas com mobilidade reduzida;
- Trabalhadores industriais;
- Passageiros de aeroporto;
- Moradores de regiões periféricas;
- Pessoas de diferentes faixas de renda.

Cada perfil deverá possuir preferências diferentes.

Exemplo de alternativas:

| Alternativa | Tempo | Custo | Integrações |
|---|---:|---:|---:|
| Ônibus direto | 55 min | $ 4 | 0 |
| Ônibus + metrô | 32 min | $ 5 | 1 |
| Carro particular | 40 min | $ 18 | 0 |
| Bicicleta | 65 min | $ 1 | 0 |

Os passageiros poderão:

- Caminhar até uma parada;
- Aguardar um veículo;
- Embarcar;
- Desembarcar;
- Realizar integrações;
- Alterar sua rota;
- Desistir de utilizar o transporte público;
- Optar por automóveis, bicicletas ou caminhada.

O aumento da qualidade do transporte deverá incentivar a migração de passageiros do transporte individual para o transporte coletivo.

---

# 11. MODALIDADES DE TRANSPORTE

Implementar um sistema modular capaz de suportar diversas modalidades.

| Modalidade | Investimento | Capacidade | Característica |
|---|---|---|---|
| Micro-ônibus | Muito baixo | Baixa | Bairros e regiões pouco densas |
| Ônibus convencional | Baixo | Média | Transporte urbano |
| Ônibus elétrico | Médio | Média | Menor emissão local |
| Ônibus articulado | Médio | Alta | Corredores movimentados |
| Ônibus biarticulado | Médio/alto | Muito alta | Grandes corredores |
| BRT | Médio/alto | Alta | Corredores exclusivos |
| Trólebus | Médio | Média | Operação elétrica |
| Bonde | Médio | Média | Centros históricos e urbanos |
| VLT | Alto | Alta | Corredores urbanos |
| Metrô subterrâneo | Muito alto | Muito alta | Regiões densas |
| Metrô elevado | Alto | Muito alta | Grandes corredores |
| Metrô de superfície | Alto | Muito alta | Áreas com espaço disponível |
| Trem urbano | Alto | Muito alta | Grandes deslocamentos |
| Trem regional | Alto | Muito alta | Integração entre cidades |
| Trem de alta velocidade | Muito alto | Alta | Longas distâncias |
| Monotrilho | Alto | Alta | Áreas urbanas densas |
| Balsa | Variável | Média/alta | Travessias aquáticas |
| Catamarã | Médio | Média/alta | Transporte hidroviário |
| Teleférico | Médio/alto | Média | Regiões montanhosas |
| Funicular | Médio/alto | Média | Grandes inclinações |
| Bicicletas compartilhadas | Baixo | Individual | Último trecho da viagem |

Cada modalidade deverá possuir parâmetros próprios.

- Preço de aquisição;
- Capacidade;
- Velocidade máxima;
- Velocidade operacional;
- Aceleração;
- Frenagem;
- Tempo de embarque;
- Consumo energético;
- Custo por quilômetro;
- Custo de manutenção;
- Vida útil;
- Disponibilidade;
- Necessidade de infraestrutura;
- Quantidade de funcionários;
- Emissões;
- Nível de conforto;
- Acessibilidade.

Os parâmetros deverão ser configuráveis e balanceáveis sem necessidade de reescrever o motor do jogo.

---

# 12. CONSTRUÇÃO DE INFRAESTRUTURA

Criar ferramentas interativas de construção diretamente no mapa.

### Infraestrutura disponível

- Pontos de ônibus;
- Pontos cobertos;
- Terminais de ônibus;
- Garagens;
- Centros de manutenção;
- Corredores exclusivos;
- Estações de metrô;
- Estações ferroviárias;
- Estações de VLT;
- Trilhos;
- Túneis;
- Viadutos;
- Pontes;
- Terminais hidroviários;
- Estações de teleférico;
- Ciclovias;
- Estações de bicicletas compartilhadas;
- Estacionamentos de integração;
- Passarelas;
- Acessos subterrâneos;
- Centros multimodais.

A construção deverá considerar:

- Distância;
- Relevo;
- Terreno;
- Edificações existentes;
- Desapropriações;
- Interferências urbanas;
- Custo;
- Prazo;
- Restrições ambientais;
- Capacidade da infraestrutura.

Antes de confirmar uma obra, apresentar uma previsão de:

- Investimento;
- Prazo de conclusão;
- Capacidade;
- População potencialmente atendida;
- Impacto estimado na mobilidade;
- Custo operacional futuro;
- Possíveis interferências.

As obras deverão possuir cronograma e evolução visual.

Não permitir que toda infraestrutura complexa seja construída instantaneamente, exceto quando essa configuração estiver habilitada no modo sandbox.

---

# 13. CONSTRUÇÃO DE ROTAS

O jogador deverá conseguir criar rotas diretamente no mapa.

### Fluxo de criação

1. Selecionar a modalidade de transporte.
2. Definir o ponto inicial.
3. Selecionar as paradas intermediárias.
4. Definir o destino final.
5. Calcular o trajeto.
6. Definir o sentido da operação.
7. Selecionar os veículos.
8. Configurar horários.
9. Configurar frequência.
10. Definir tarifa.
11. Selecionar garagem.
12. Avaliar demanda e custo.
13. Confirmar a operação.

Permitir criação de linhas:

- Convencionais;
- Circulares;
- Expressas;
- Semiexpressas;
- Alimentadoras;
- Troncais;
- Noturnas;
- Metropolitanas;
- Turísticas;
- Escolares;
- Industriais;
- Especiais para eventos.

Permitir alterar posteriormente:

- Nome;
- Número;
- Cor;
- Trajeto;
- Pontos;
- Frequência;
- Quantidade de veículos;
- Horários;
- Tarifas;
- Sentidos;
- Garagem;
- Prioridades.

O traçado deverá acompanhar a infraestrutura existente.

Ônibus não poderão atravessar edificações, rios ou terrenos sem vias adequadas. Trens deverão circular sobre trilhos. Balsas deverão navegar por trajetos aquáticos válidos.

---

# 14. DIMENSIONAMENTO OPERACIONAL

Criar uma ferramenta integrada de dimensionamento de linhas.

O jogo deverá calcular:

- Demanda por hora e sentido;
- Capacidade nominal dos veículos;
- Capacidade operacional desejada;
- Frequência necessária;
- Intervalo entre partidas;
- Tempo de viagem;
- Tempo de ciclo;
- Tempo de parada;
- Frota necessária;
- Frota reserva;
- Capacidade ofertada;
- Déficit de capacidade;
- Custo operacional estimado.

### Exemplo de dimensionamento

Universidade com demanda de 800 passageiros por hora no sentido crítico.

- Capacidade do ônibus: 80 passageiros;
- Ocupação desejada: 75%;
- Capacidade efetiva: 60 passageiros;
- Partidas necessárias: 14 por hora;
- Intervalo aproximado: 4,3 minutos;
- Tempo de ciclo: 60 minutos;
- Frota operacional: 14 ônibus;
- Frota reserva sugerida: 2 ônibus;
- Frota total sugerida: 16 ônibus.

Utilizar como base:

Capacidade efetiva = Capacidade nominal × Ocupação desejada

Partidas por hora = Arredondamento para cima de Demanda / Capacidade efetiva

Intervalo = 60 / Partidas por hora

Frota operacional = Arredondamento para cima de Tempo de ciclo / Intervalo

A simulação deverá considerar posteriormente a distribuição da demanda ao longo do trajeto, embarques intermediários, desembarques, sentidos distintos e restrições das estações.

Permitir dimensionamento diferente para cada faixa horária.

---

# 15. HORÁRIOS E ESCALAS OPERACIONAIS

Permitir configurar a operação por:

- Dias úteis;
- Sábados;
- Domingos;
- Feriados;
- Eventos especiais;
- Madrugada;
- Horário de pico.

Exemplo:

| Faixa horária | Intervalo | Frota |
|---|---:|---:|
| 00h00 – 05h00 | 40 min | 2 |
| 05h00 – 06h30 | 15 min | 4 |
| 06h30 – 09h00 | 4 min | 15 |
| 09h00 – 16h00 | 12 min | 5 |
| 16h00 – 19h30 | 5 min | 12 |
| 19h30 – 00h00 | 20 min | 3 |

Os veículos deverão entrar e sair da operação de acordo com a programação.

Permitir operação manual, programação automática e recomendações de dimensionamento.

Simular também:

- Disponibilidade de motoristas;
- Condutores ferroviários;
- Trocas de turno;
- Descansos;
- Tempo de abastecimento;
- Tempo de recarga;
- Recolhimento de veículos;
- Deslocamento entre garagem e linha.

---

# 16. VEÍCULOS EM MOVIMENTO

Esta é uma funcionalidade central e obrigatória.

Os veículos deverão existir visualmente no mapa e possuir comportamento conectado ao motor de simulação.

Cada ônibus, trem, metrô, bonde ou balsa deverá possuir:

- Identificador único;
- Linha vinculada;
- Posição atual;
- Velocidade;
- Sentido;
- Próxima parada;
- Horário programado;
- Horário realizado;
- Quantidade de passageiros;
- Capacidade;
- Atraso;
- Quilometragem;
- Consumo;
- Estado de manutenção;
- Status operacional.

O jogador poderá clicar em qualquer veículo.

Exemplo:

**Ônibus 023**

- Linha: 105 – Centro/Universidade;
- Capacidade: 80 passageiros;
- Embarcados: 73;
- Ocupação: 91,3%;
- Próxima parada: Universidade;
- Atraso: 4 minutos;
- Velocidade: 28 km/h;
- Quilometragem diária: 127 km;
- Condição mecânica: 92%.

Permitir seguir visualmente um veículo através do mapa.

O veículo deverá desacelerar ao chegar à parada, permanecer durante o embarque e desembarque e retornar ao trajeto.

As animações deverão representar o estado real da simulação, e não apenas movimentações decorativas.

---

# 17. SISTEMA DE PARADAS E ESTAÇÕES

Cada ponto deverá possuir informações operacionais próprias.

Exibir:

- Nome;
- Tipo;
- Capacidade;
- Linhas atendidas;
- Passageiros aguardando;
- Embarques;
- Desembarques;
- Tempo médio de espera;
- Próximas partidas;
- Ocupação;
- Conexões disponíveis;
- Demanda reprimida;
- Área de cobertura;
- Condição estrutural.

Simular filas nas paradas.

Quando um veículo estiver lotado, os passageiros que não conseguirem embarcar deverão permanecer aguardando ou procurar outra alternativa.

Estações sobrecarregadas deverão gerar alertas.

Permitir expansão de estações e terminais, adicionando:

- Plataformas;
- Áreas de embarque;
- Acessos;
- Cobertura;
- Capacidade;
- Integrações;
- Acessibilidade.

---

# 18. INTEGRAÇÃO MULTIMODAL

Permitir que diferentes modalidades de transporte funcionem como uma única rede.

Exemplo:

Bairro residencial → Ônibus alimentador → Terminal integrado → Metrô → Estação central → VLT → Centro comercial.

Implementar:

- Integração tarifária;
- Bilhetes únicos;
- Terminais multimodais;
- Horários coordenados;
- Integrações físicas;
- Transferências de passageiros;
- Tempo de transferência;
- Distância entre plataformas;
- Descontos em conexões;
- Tarifas por zona;
- Tarifas por distância.

O motor de roteamento dos passageiros deverá considerar toda a rede disponível.

O jogador poderá criar estações de integração que se tornem pontos estratégicos da cidade.

---

# 19. TRÂNSITO E CONGESTIONAMENTO

Simular o transporte individual e seu impacto no transporte coletivo.

O mapa deverá possuir automóveis e outros veículos circulando.

O congestionamento deverá variar conforme:

- População;
- Horário;
- Capacidade das vias;
- Eventos;
- Acidentes;
- Obras;
- Condições climáticas;
- Qualidade do transporte público.

Os ônibus convencionais deverão sofrer os efeitos do trânsito.

Corredores exclusivos deverão reduzir esses impactos.

Metrôs subterrâneos, sistemas ferroviários segregados e outras modalidades independentes deverão apresentar maior previsibilidade operacional.

Simular:

- Semáforos;
- Cruzamentos;
- Limites de velocidade;
- Capacidade das vias;
- Filas;
- Gargalos;
- Interdições;
- Rotas alternativas;
- Agrupamento irregular de ônibus;
- Atrasos acumulados.

Uma rede eficiente de transporte público deverá contribuir para reduzir a utilização de automóveis particulares.

---

# 20. GESTÃO FINANCEIRA

Implementar uma economia completa.

### Investimentos

- Compra de veículos;
- Construção de terminais;
- Construção de estações;
- Implantação de trilhos;
- Construção de túneis;
- Construção de pontes;
- Construção de garagens;
- Desapropriações;
- Modernização da infraestrutura;
- Expansão da capacidade.

### Custos operacionais

- Combustível;
- Energia elétrica;
- Motoristas;
- Funcionários;
- Manutenção;
- Seguros;
- Limpeza;
- Peças;
- Abastecimento;
- Recarga;
- Administração;
- Depreciação;
- Reposição da frota;
- Manutenção de infraestrutura.

### Receitas

- Passagens;
- Subsídios públicos;
- Publicidade;
- Aluguel de espaços comerciais;
- Contratos de operação;
- Concessões;
- Incentivos governamentais;
- Operações especiais;
- Contratos com empresas;
- Contratos turísticos.

### Financiamentos

Permitir:

- Empréstimos;
- Financiamentos de infraestrutura;
- Parcelamento de veículos;
- Investimentos públicos;
- Parcerias público-privadas;
- Contratos de concessão.

Controlar juros, parcelas e comprometimento de orçamento.

### Custos de referência para balanceamento inicial

Utilizar valores ilustrativos em moeda virtual, ajustáveis conforme o cenário.

| Item | Faixa de custo inicial |
|---|---:|
| Micro-ônibus | $ 250 mil – $ 450 mil |
| Ônibus convencional | $ 500 mil – $ 900 mil |
| Ônibus elétrico | $ 1 milhão – $ 2 milhões |
| Ônibus articulado | $ 1,2 milhão – $ 2 milhões |
| Ônibus biarticulado | $ 2 milhões – $ 3 milhões |
| Ponto simples | $ 5 mil – $ 15 mil |
| Ponto coberto | $ 25 mil – $ 80 mil |
| Terminal de ônibus | $ 5 milhões – $ 30 milhões |
| Garagem | $ 3 milhões – $ 20 milhões |
| Corredor BRT por km | $ 15 milhões – $ 50 milhões |
| VLT por km | $ 50 milhões – $ 150 milhões |
| Metrô elevado por km | $ 100 milhões – $ 300 milhões |
| Metrô subterrâneo por km | $ 250 milhões – $ 800 milhões |
| Estação de metrô | $ 30 milhões – $ 200 milhões |
| Composição ferroviária | $ 10 milhões – $ 40 milhões |
| Balsa | $ 3 milhões – $ 20 milhões |
| Teleférico por km | $ 30 milhões – $ 100 milhões |

Esses valores não representam orçamentos reais de engenharia. São parâmetros provisórios de uma economia de jogo, que deverá ser balanceada posteriormente.

Uma linha deficitária poderá continuar operando por sua importância social.

A avaliação da rede deverá considerar tanto a rentabilidade quanto a qualidade do atendimento à população.

---

# 21. GESTÃO DA FROTA

Criar uma central específica para administração de veículos.

Permitir:

- Compra;
- Venda;
- Aluguel;
- Transferência entre linhas;
- Transferência entre garagens;
- Manutenção preventiva;
- Manutenção corretiva;
- Substituição;
- Modernização;
- Reserva operacional;
- Desativação temporária;
- Aposentadoria de veículos.

Cada veículo deverá sofrer desgaste proporcional à utilização.

Veículos antigos ou mal conservados deverão possuir maior probabilidade de falhas, consumo elevado e redução de conforto.

Exibir:

- Frota total;
- Frota operacional;
- Frota parada;
- Frota reserva;
- Frota em manutenção;
- Idade média;
- Quilometragem;
- Disponibilidade;
- Custo de manutenção;
- Previsão de substituição.

---

# 22. EVENTOS DINÂMICOS

Implementar um motor de eventos capaz de gerar situações programadas e inesperadas.

### Eventos urbanos

- Shows;
- Campeonatos;
- Festivais;
- Congressos;
- Eventos religiosos;
- Eventos esportivos;
- Feiras;
- Férias escolares;
- Temporadas turísticas;
- Feriados.

### Eventos operacionais

- Quebra de veículo;
- Falha ferroviária;
- Interdição de estação;
- Falta de energia;
- Problemas de sinalização;
- Superlotação;
- Ausência de funcionários;
- Greves;
- Falta de veículos;
- Atrasos acumulados.

### Eventos econômicos

- Aumento do combustível;
- Aumento da energia;
- Redução de subsídios;
- Crise econômica;
- Crescimento econômico;
- Novos contratos;
- Aumento dos custos de manutenção.

### Eventos climáticos

- Chuva intensa;
- Alagamentos;
- Tempestades;
- Ondas de calor;
- Neblina;
- Ventos fortes.

### Eventos de infraestrutura

- Obras em avenidas;
- Pontes interditadas;
- Túneis fechados;
- Expansão de bairros;
- Novas vias;
- Construção de grandes empreendimentos.

Cada evento deverá impactar efetivamente o comportamento da cidade.

Exemplo:

**Evento especial — Final do campeonato**

- Estádio: Arena Central;
- Público esperado: 45.000 pessoas;
- Horário: 19h30;
- Demanda adicional prevista: 28.000 passageiros;
- Capacidade atual da rede: 12.000 passageiros;
- Risco operacional: crítico.

O jogador poderá criar linhas temporárias, ampliar horários e disponibilizar frota reserva.

---

# 23. CENTRAL DE ALERTAS

Criar uma central de monitoramento em tempo real.

Classificar alertas em:

- Informativo;
- Atenção;
- Importante;
- Crítico.

Exemplos:

**17h45 — Superlotação**

A Linha 105 apresenta ocupação de 98%. Existem 340 passageiros aguardando embarque no Terminal Universitário.

**08h12 — Veículo indisponível**

O ônibus 023 apresentou falha mecânica. A frequência da Linha 105 foi comprometida.

**14h00 — Crescimento urbano**

O bairro Nova Esperança recebeu 1.200 novos moradores nas últimas semanas.

**18h35 — Congestionamento**

O tempo de viagem da Linha 210 aumentou 35% devido ao congestionamento na Avenida Central.

Os alertas deverão possuir localização geográfica e permitir centralizar automaticamente o mapa na ocorrência.

---

# 24. INDICADORES DE DESEMPENHO

Criar uma central de inteligência operacional integrada ao jogo.

### Indicadores operacionais

- Passageiros transportados;
- Passageiros aguardando;
- Demanda total;
- Demanda atendida;
- Demanda reprimida;
- Tempo médio de espera;
- Tempo médio de viagem;
- Tempo médio de integração;
- Taxa de ocupação;
- Pontualidade;
- Regularidade;
- Frequência programada;
- Frequência realizada;
- Cumprimento das viagens;
- Disponibilidade da frota;
- Cumprimento das metas de serviço.

### Indicadores estratégicos

- Cobertura populacional;
- Cobertura territorial;
- Participação do transporte público;
- Satisfação da população;
- Acessibilidade;
- Desenvolvimento urbano;
- Congestionamento;
- Emissões de CO₂;
- Atendimento das regiões periféricas;
- Eficiência da rede;
- Integração entre modalidades.

### Indicadores financeiros

- Receita diária;
- Receita mensal;
- Despesa operacional;
- Resultado operacional;
- Investimentos;
- Endividamento;
- Fluxo de caixa;
- Custo por passageiro;
- Receita por passageiro;
- Custo por quilômetro;
- Rentabilidade por linha;
- Rentabilidade por modalidade;
- Dependência de subsídios.

Permitir filtrar indicadores por:

- Período;
- Região;
- Município;
- Bairro;
- Linha;
- Modalidade;
- Veículo;
- Estação;
- Faixa horária;
- Dia da semana.

Criar séries históricas e comparativos antes e depois de intervenções.

---

# 25. MAPAS DE CALOR E CAMADAS ANALÍTICAS

O jogador deverá conseguir alternar entre diferentes visualizações do mesmo mapa.

Implementar camadas para:

- Densidade populacional;
- Demanda de passageiros;
- Origem e destino;
- Demanda reprimida;
- Tempo de espera;
- Ocupação das linhas;
- Cobertura de transporte;
- Congestionamento;
- Rentabilidade;
- Crescimento urbano;
- Acessibilidade;
- Satisfação;
- Emissões;
- Capacidade ofertada;
- Pontos críticos;
- Obras planejadas;
- Eventos futuros.

### Classificação visual

- Verde: demanda atendida;
- Amarelo: capacidade próxima do limite;
- Laranja: atendimento insuficiente;
- Vermelho: situação crítica;
- Roxo: região sem cobertura;
- Cinza: região sem informação ou sem atividade relevante.

Não depender exclusivamente de cores. Utilizar também ícones, textos e diferentes intensidades para melhorar a acessibilidade.

Permitir ativação e desativação das camadas sem interromper a simulação.

---

# 26. PONTOS ESTRATÉGICOS E ANOTAÇÕES

Permitir que o jogador marque pontos diretamente no mapa.

Tipos de marcação:

- Região crítica;
- Futuro terminal;
- Futura estação;
- Corredor planejado;
- Região de expansão;
- Demanda elevada;
- Área sem cobertura;
- Gargalo operacional;
- Projeto em estudo;
- Ponto de interesse personalizado.

Cada marcação deverá permitir:

- Título;
- Descrição;
- Prioridade;
- Cor;
- Ícone;
- Observação;
- Prazo previsto;
- Projeto associado.

Exemplo:

**Projeto: Estação Universidade**

Demanda atual de 800 passageiros por hora. Avaliar implantação de VLT ou corredor exclusivo de ônibus.

Essas marcações deverão permanecer salvas durante a campanha.

---

# 27. PLANEJAMENTO E SIMULAÇÃO DE CENÁRIOS

Criar um modo de planejamento que permita avaliar projetos antes de executá-los.

O jogador poderá comparar:

- Cenário atual;
- Ampliação da frota;
- Implantação de BRT;
- Implantação de metrô;
- Implantação de VLT;
- Criação de nova linha;
- Alteração de itinerário;
- Alteração tarifária;
- Construção de terminal;
- Integração entre linhas.

Apresentar estimativas de:

- Custo de implantação;
- Custo operacional;
- Frota necessária;
- Passageiros atendidos;
- Redução do tempo de espera;
- Redução do tempo de viagem;
- Impacto no congestionamento;
- Capacidade futura;
- Prazo de execução;
- Impacto financeiro;
- Benefício social.

Diferenciar visualmente valores estimados de resultados efetivamente observados.

---

# 28. ASSISTENTE DE INTELIGÊNCIA OPERACIONAL

Criar um assistente interno capaz de interpretar os dados da simulação.

Exemplos de recomendações:

**Recomendação operacional**

A Linha 105 apresenta ocupação superior a 95% entre 06h30 e 08h00. Recomenda-se avaliar a inclusão de três veículos adicionais nesse período.

**Recomendação estratégica**

A região Oeste apresenta crescimento populacional de 18%, mas sua cobertura de transporte permanece abaixo de 40%.

**Recomendação financeira**

A Linha 204 apresenta baixa ocupação após as 22h00. A revisão de frequência poderá reduzir os custos operacionais sem comprometer significativamente a cobertura.

O assistente deverá:

- Identificar gargalos;
- Detectar tendências;
- Sugerir investimentos;
- Recomendar ajustes de frota;
- Identificar sobreposição desnecessária de linhas;
- Identificar regiões desatendidas;
- Avaliar oportunidades de integração;
- Alertar sobre riscos financeiros.

Inicialmente, utilizar regras e algoritmos sobre os dados reais da simulação.

Preparar a arquitetura para integração futura com modelos de inteligência artificial, sem tornar uma API externa obrigatória para o funcionamento do jogo.

O assistente não deverá executar alterações automaticamente sem autorização do jogador.

---

# 29. INTERFACE PRINCIPAL

O mapa deverá ocupar a maior parte da tela.

### Barra superior

Exibir permanentemente:

- Saldo financeiro;
- População;
- Passageiros transportados;
- Demanda reprimida;
- Satisfação;
- Data;
- Hora;
- Velocidade da simulação;
- Alertas críticos.

### Menu lateral esquerdo

Ferramentas de construção e operação:

- Seleção;
- Ônibus;
- BRT;
- Bonde;
- VLT;
- Metrô;
- Trem;
- Balsa;
- Teleférico;
- Bicicletas;
- Pontos;
- Estações;
- Terminais;
- Garagens;
- Trilhos;
- Túneis;
- Pontes;
- Construção;
- Demolição;
- Anotações.

### Painel lateral direito

Exibir informações contextuais sobre o elemento selecionado:

- Veículo;
- Estação;
- Linha;
- Bairro;
- Edificação;
- Região;
- Evento;
- Projeto.

O painel deverá poder ser recolhido.

### Barra inferior

Disponibilizar acesso às principais áreas de gestão:

- Linhas;
- Frota;
- Demanda;
- Infraestrutura;
- Financeiro;
- Funcionários;
- Obras;
- Eventos;
- Indicadores;
- Planejamento;
- Mapas de calor;
- Assistente operacional.

### Controles do mapa

- Zoom;
- Rotação, quando suportada;
- Movimentação;
- Centralização;
- Minimapa;
- Seleção;
- Camadas;
- Busca de localidades;
- Alternância entre visão geográfica e esquemática.

---

# 30. TELAS COMPLEMENTARES

Criar telas completas, navegáveis e conectadas à simulação.

| Tela | Finalidade |
|---|---|
| Menu principal | Início e gerenciamento de partidas |
| Novo jogo | Configuração de cenário |
| Seleção de mapas | Escolha geográfica |
| Central operacional | Monitoramento em tempo real |
| Gestão de linhas | Criação e administração de rotas |
| Gestão de frota | Administração de veículos |
| Catálogo de veículos | Compra e comparação de modelos |
| Gestão de estações | Capacidade e operação |
| Gestão de garagens | Distribuição da frota |
| Central financeira | Receitas, despesas e investimentos |
| Central de demanda | Análise de passageiros |
| Matriz origem e destino | Fluxos de deslocamento |
| Gestão de funcionários | Escalas e custos |
| Central de obras | Projetos e cronogramas |
| Central de eventos | Eventos futuros e atuais |
| Central de alertas | Ocorrências operacionais |
| Dashboard executivo | Visão estratégica |
| Planejamento | Simulação de alternativas |
| Tecnologias | Evolução e desbloqueios |
| Editor de mapas | Criação de cenários |
| Assistente operacional | Recomendações |
| Tutorial | Aprendizado |
| Configurações | Preferências e desempenho |
| Salvamento | Gerenciamento de campanhas |

Cada tela deverá apresentar estados de carregamento, ausência de dados, filtros funcionais e ações efetivas.

Não criar botões sem comportamento definido.

---

# 31. CONTROLE DO TEMPO

Implementar um relógio próprio da simulação.

Permitir:

- Pausar;
- Velocidade normal;
- Velocidade 2x;
- Velocidade 5x;
- Velocidade 10x;
- Velocidade 20x;
- Avançar até determinado horário;
- Avançar até o próximo evento;
- Avançar até a conclusão de uma obra.

Simular:

- Minutos;
- Horas;
- Dias;
- Semanas;
- Meses;
- Anos.

O jogador deverá conseguir planejar enquanto o jogo estiver pausado.

Alterar a velocidade não deverá modificar indevidamente os resultados da simulação.

---

# 32. MODOS DE JOGO

### Carreira

Começar com recursos limitados e evoluir progressivamente.

### Sandbox

Liberdade total de construção, incluindo possibilidade de dinheiro ilimitado e desbloqueio completo de tecnologias.

### Desafios

Cumprir objetivos específicos.

Exemplos:

- Reduzir o tempo médio de espera em 30%;
- Atender 90% da população;
- Implantar uma rede de metrô em cinco anos;
- Transportar 40.000 pessoas durante um evento;
- Recuperar uma operadora deficitária.

### Gestão de crise

Receber uma cidade com transporte precário, veículos antigos, elevado endividamento e população insatisfeita.

### Histórico

Evoluir a rede de transporte ao longo das décadas.

### Metropolitano

Administrar a integração entre diferentes municípios.

### Operadora privada

Priorizar contratos, eficiência financeira e qualidade operacional.

### Gestão pública

Priorizar atendimento social, acessibilidade, cobertura e sustentabilidade.

### Editor de mapas

Criar e compartilhar cenários personalizados.

---

# 33. PROGRESSÃO E EVOLUÇÃO TECNOLÓGICA

Permitir que tecnologias sejam desbloqueadas conforme o avanço da campanha.

Exemplos:

- Ônibus convencionais;
- Ônibus articulados;
- Sistemas BRT;
- Bilhetagem eletrônica;
- Veículos elétricos;
- Sistemas ferroviários;
- Metrôs automatizados;
- Sistemas inteligentes de trânsito;
- Energia renovável;
- Veículos de maior eficiência energética.

A disponibilidade deverá depender do modo de jogo, ano, orçamento e evolução tecnológica.

Criar objetivos, conquistas e marcos históricos.

Exemplos:

- Primeiro milhão de passageiros;
- Primeira linha de metrô;
- Primeira integração multimodal;
- Cidade com 90% de cobertura;
- Operação com baixa emissão;
- Rede metropolitana integrada.

---

# 34. SATISFAÇÃO DA POPULAÇÃO

Criar um sistema de avaliação da qualidade do transporte.

Considerar:

- Tempo de espera;
- Tempo de viagem;
- Lotação;
- Conforto;
- Tarifa;
- Pontualidade;
- Acessibilidade;
- Segurança;
- Cobertura;
- Quantidade de integrações;
- Confiabilidade.

A satisfação deverá existir por:

- Cidade;
- Bairro;
- Linha;
- Modalidade;
- Perfil de passageiro.

Simular reclamações da população.

Exemplos:

- Os moradores do bairro Norte reclamam da ausência de transporte noturno.
- Estudantes relatam superlotação no corredor universitário.
- Trabalhadores industriais solicitam mais partidas às 05h30.
- Usuários do metrô estão satisfeitos com a redução do tempo de viagem.

Essas informações deverão orientar as decisões do jogador.

---

# 35. SUSTENTABILIDADE E IMPACTO SOCIAL

Simular o impacto ambiental e social da rede.

Indicadores:

- Emissões de CO₂;
- Consumo de energia;
- Consumo de combustível;
- Redução de veículos particulares;
- Acessibilidade;
- Inclusão das regiões periféricas;
- Acesso a hospitais;
- Acesso à educação;
- Acesso ao emprego;
- Redução do congestionamento.

Implementar incentivos para tecnologias sustentáveis e políticas de inclusão.

Uma rede socialmente eficiente poderá receber benefícios, subsídios ou reconhecimento público.

---

# 36. EXEMPLO DE CAMPANHA INICIAL

Criar uma cidade fictícia chamada **Nova Aurora**.

### Características iniciais

- População: 85.000 habitantes;
- Bairros: 8;
- Orçamento: $ 35 milhões;
- Centro comercial: 1;
- Universidades: 2;
- Hospitais: 3;
- Distrito industrial: 1;
- Shopping: 1;
- Estádio: 1;
- Rio dividindo a cidade;
- Duas pontes principais;
- Infraestrutura ferroviária inicialmente limitada.

### Demanda inicial

| Região | População |
|---|---:|
| Centro | 12.000 |
| Bairro Norte | 18.000 |
| Bairro Sul | 15.000 |
| Bairro Oeste | 10.000 |
| Bairro Leste | 14.000 |
| Nova Esperança | 8.000 |
| Vila Industrial | 5.000 |
| Parque das Águas | 3.000 |

### Objetivos iniciais

- Implantar as primeiras linhas;
- Conectar os bairros ao centro;
- Atender o distrito industrial;
- Reduzir o tempo de espera;
- Manter o orçamento equilibrado;
- Alcançar 70% de cobertura;
- Preparar a cidade para o crescimento.

### Evolução futura

A cidade poderá:

- Ultrapassar 150 mil habitantes;
- Receber um aeroporto;
- Construir novos bairros;
- Expandir o distrito industrial;
- Inaugurar um novo shopping;
- Receber eventos esportivos;
- Desenvolver uma região metropolitana.

O jogador deverá adaptar progressivamente sua infraestrutura.

---

# 37. ARQUITETURA TÉCNICA

Desenvolver uma arquitetura modular, escalável e de fácil manutenção.

Separar os componentes:

1. Motor de simulação;
2. Motor de renderização;
3. Motor de geração de mapas;
4. Motor de crescimento urbano;
5. Motor de geração de demanda;
6. Motor de origem e destino;
7. Motor de roteamento;
8. Motor de movimentação de veículos;
9. Motor de embarque e desembarque;
10. Motor de trânsito;
11. Motor financeiro;
12. Motor de eventos;
13. Motor de indicadores;
14. Motor de alertas;
15. Motor de planejamento;
16. Sistema de interface;
17. Sistema de persistência;
18. Sistema de configurações;
19. Sistema de cenários;
20. Sistema de importação geográfica futura.

Para uma implementação web, avaliar tecnologias como TypeScript, React, Canvas, WebGL, PixiJS ou Three.js, utilizando a alternativa mais adequada ao desempenho e à complexidade visual.

Não tornar uma tecnologia específica obrigatória sem avaliar o ambiente disponível.

### Regras de desempenho

- Separar o processamento da simulação da renderização visual;
- Utilizar processamento em segundo plano quando apropriado;
- Agrupar passageiros com características semelhantes;
- Renderizar prioritariamente elementos visíveis;
- Utilizar níveis de detalhe conforme o zoom;
- Otimizar cálculo de rotas;
- Utilizar estruturas de dados geográficas eficientes;
- Evitar recalcular toda a cidade a cada quadro;
- Implementar atualizações incrementais;
- Preservar desempenho em mapas grandes;
- Utilizar sementes determinísticas para reprodução de cenários.

A simulação deverá possuir uma fonte central de estado.

Todas as telas deverão consumir esse mesmo estado, evitando divergência entre o mapa, os indicadores e as informações financeiras.

---

# 38. ESTRUTURA DE DADOS

Criar entidades específicas para:

- Campanhas;
- Cidades;
- Municípios;
- Bairros;
- Zonas;
- Edificações;
- Pontos de interesse;
- Vias;
- Cruzamentos;
- Trilhos;
- Hidrovias;
- Passageiros ou grupos de passageiros;
- Matrizes de origem e destino;
- Modalidades;
- Modelos de veículos;
- Veículos;
- Linhas;
- Trajetos;
- Paradas;
- Estações;
- Terminais;
- Garagens;
- Viagens;
- Horários;
- Tarifas;
- Funcionários;
- Escalas;
- Eventos;
- Alertas;
- Projetos;
- Obras;
- Transações financeiras;
- Empréstimos;
- Indicadores;
- Anotações;
- Configurações;
- Tecnologias;
- Salvamentos.

Cada registro deverá possuir identificadores únicos e relacionamentos consistentes.

Registrar históricos suficientes para análises operacionais, financeiras e estratégicas.

---

# 39. PERSISTÊNCIA E SALVAMENTO

Implementar:

- Salvamento automático;
- Salvamento manual;
- Múltiplos slots;
- Exportação de campanhas;
- Importação de campanhas;
- Versionamento dos arquivos de salvamento;
- Recuperação após encerramento inesperado;
- Compatibilidade entre atualizações, quando possível.

Salvar:

- Estado da cidade;
- População;
- Edificações;
- Linhas;
- Veículos;
- Passageiros;
- Finanças;
- Obras;
- Eventos;
- Configurações;
- Indicadores históricos;
- Data e hora;
- Anotações;
- Objetivos;
- Progressão tecnológica.

Ao carregar uma campanha, a cidade deverá continuar do estado em que foi salva.

---

# 40. ROADMAP DE DESENVOLVIMENTO — VERSÃO 1

Todas as funcionalidades descritas fazem parte da visão do produto.

Organizar a implementação em etapas internas, sem eliminar funcionalidades do escopo final.

### Etapa 1 — Fundação

- Arquitetura;
- Interface principal;
- Menu;
- Geração de mapas;
- Ruas;
- Edificações;
- Relógio da simulação;
- Salvamento;
- Navegação geográfica.

### Etapa 2 — Primeira operação jogável

- Geração de demanda;
- Origem e destino;
- Construção de pontos;
- Criação de linhas;
- Ônibus em movimento;
- Embarques;
- Desembarques;
- Filas;
- Horários;
- Indicadores básicos;
- Receitas e despesas.

### Etapa 3 — Gestão avançada

- Dimensionamento;
- Gestão de frota;
- Garagens;
- Manutenção;
- Gestão de funcionários;
- Congestionamento;
- Tarifas;
- Mapas de calor;
- Central financeira;
- Alertas.

### Etapa 4 — Expansão multimodal

- BRT;
- Bonde;
- VLT;
- Metrô;
- Trem;
- Monotrilho;
- Balsas;
- Teleféricos;
- Bicicletas;
- Integrações multimodais.

### Etapa 5 — Cidade viva

- Crescimento urbano;
- Novos empreendimentos;
- Migração;
- Expansão populacional;
- Eventos;
- Clima;
- Satisfação;
- Impacto social;
- Sustentabilidade.

### Etapa 6 — Estratégia e inteligência

- Planejamento de cenários;
- Assistente operacional;
- Dashboards avançados;
- Anotações estratégicas;
- Objetivos;
- Tecnologias;
- Conquistas;
- Comparativos históricos.

### Etapa 7 — Experiência completa

- Diferentes mapas;
- Modos de jogo;
- Editor de mapas;
- Campanhas;
- Tutorial;
- Polimento visual;
- Efeitos sonoros;
- Animações;
- Otimização;
- Testes;
- Balanceamento.

A conclusão das primeiras etapas não deverá ser considerada a conclusão definitiva do jogo.

---

# 41. ROADMAP — VERSÃO 2: CIDADES REAIS

Preparar a arquitetura desde a primeira versão para futura utilização de mapas reais.

Possíveis cidades:

- Fortaleza;
- Recife;
- São Paulo;
- Rio de Janeiro;
- Belo Horizonte;
- Curitiba;
- Salvador;
- Lisboa;
- Londres;
- Nova York;
- Tóquio.

Avaliar importação de:

- Dados OpenStreetMap;
- GeoJSON;
- Arquivos geográficos;
- Dados de edificações;
- Dados de relevo;
- Redes rodoviárias;
- Redes ferroviárias;
- Hidrografia;
- Limites administrativos;
- Dados demográficos públicos;
- Dados GTFS de transporte coletivo;
- Integrações geográficas licenciadas de outros fornecedores.

Avaliar serviços Google Maps e Google Earth apenas quando tecnicamente adequados e permitidos por suas licenças e condições de utilização.

A importação deverá transformar os dados geográficos em elementos utilizáveis pelo motor de simulação.

Não utilizar apenas uma imagem de satélite como mapa estático.

Uma cidade real deverá possuir uma rede navegável, com ruas, cruzamentos, bairros, edificações e pontos geradores de demanda.

Permitir importar uma região real e iniciar uma campanha com:

- Rede de transporte existente;
- Rede parcialmente implantada;
- Cidade sem transporte público;
- Cenário fictício sobre geografia real.

Também preparar para:

- Compartilhamento de mapas;
- Mapas personalizados;
- Editor avançado;
- Regiões metropolitanas extensas;
- Expansões de conteúdo.

A versão 1 não deverá depender dessas integrações externas.

---

# 42. CRITÉRIOS DE ACEITAÇÃO

O projeto deverá ser considerado funcional quando for possível:

1. Iniciar uma nova campanha.
2. Visualizar uma cidade coerente e interativa.
3. Identificar regiões com demanda de transporte.
4. Construir pontos e estações.
5. Criar linhas diretamente no mapa.
6. Comprar veículos.
7. Configurar frequências.
8. Visualizar veículos percorrendo seus trajetos.
9. Simular passageiros aguardando.
10. Realizar embarques e desembarques.
11. Simular lotação e demanda reprimida.
12. Realizar integrações entre linhas.
13. Calcular receitas e despesas.
14. Monitorar indicadores reais da simulação.
15. Alterar rotas durante a campanha.
16. Acompanhar o crescimento urbano.
17. Reagir a eventos inesperados.
18. Construir diferentes modalidades de transporte.
19. Avaliar alternativas de investimento.
20. Salvar e carregar uma campanha.

### Teste integrado obrigatório

Criar um cenário em que uma região possua demanda de 800 passageiros por hora.

Implantar inicialmente uma linha com capacidade insuficiente.

O jogo deverá apresentar:

- Aumento de passageiros aguardando;
- Superlotação;
- Aumento do tempo médio de espera;
- Demanda reprimida;
- Alertas;
- Queda da satisfação.

Em seguida, aumentar a capacidade da linha.

O jogo deverá demonstrar:

- Redução das filas;
- Redução do tempo de espera;
- Aumento de passageiros atendidos;
- Alteração de receitas;
- Alteração de custos;
- Melhoria da satisfação.

Repetir o teste considerando congestionamentos, falhas de veículos e integração com outras linhas.

Todos os resultados deverão ser produzidos pelo motor de simulação, e não por valores estáticos ou alterações meramente visuais.

---

# 43. INSTRUÇÕES FINAIS PARA DESENVOLVIMENTO

Antes de iniciar a implementação:

- Organizar a arquitetura completa;
- Criar o documento de design do jogo;
- Estruturar o modelo de dados;
- Definir os módulos;
- Mapear dependências;
- Definir critérios de aceitação;
- Criar o backlog de funcionalidades;
- Organizar as etapas de implementação.

Após organizar a arquitetura, iniciar efetivamente o desenvolvimento.

Não encerrar o trabalho apenas com documentação ou planejamento.

Implementar cada etapa como uma evolução funcional da anterior.

Preservar funcionalidades existentes durante novas implementações.

Não substituir mecânicas funcionais por dados fictícios estáticos.

Não criar elementos de interface que simulem funcionalidades inexistentes.

Quando uma funcionalidade ainda não estiver implementada, identificá-la claramente como pendente.

Manter documentação atualizada sobre:

- Funcionalidades implementadas;
- Funcionalidades pendentes;
- Arquitetura;
- Regras de negócio;
- Problemas conhecidos;
- Testes;
- Decisões técnicas;
- Próximas etapas.

Priorizar a consistência entre visualização, economia, passageiros, veículos, infraestrutura e crescimento urbano.

O resultado final deverá ser um jogo de estratégia e simulação de mobilidade urbana profundo, visualmente atrativo, realista, expansível e efetivamente jogável.

**A cidade cresce. A demanda muda. O jogador constrói as conexões que permitem que tudo funcione.**

**TRANSIT WORLD — EVERY CITY NEEDS A CONNECTION.**