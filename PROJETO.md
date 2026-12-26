# MovMundo • plano de implementação

O design e o backlog integral estão em DESIGN.md. Cada item de cada seção continua em escopo. A ordem das sete entregas segue §40, com importação geográfica posterior (§41). Aplicar os vinte critérios e o ensaio de carga de §42 antes de considerar o produto funcional completo.

O [guia de implantação](GUIA_IMPLANTACAO.md) registra a auditoria das 43 seções, as lacunas da cidade e a ordem proposta para as próximas entregas, incluindo o marco visual de maior realismo.

## Decisões de experiência

Abrir diretamente na cidade 3D em tela inteira. Sobrepor menus compactos e recolhíveis, com desenhos dos veículos e ações contextuais. Usar bairros distintos, lotes orientados pelas vias, avenidas de saída, pontes, relevo contínuo e vegetação além da área urbana. Manter identidade própria. O jogador cuida do transporte e a cidade evolui autonomamente.

## Contratos e dependências

- Cenário → gerador ou importador → grafo de cruzamentos com coordenadas, arestas com tipo, comprimento e modos, bairros, polígonos de lotes e edificações. Usar índices estáveis por versão do cenário.
- Relógio → eventos e crescimento → demanda por origem, destino e horário → escolha de itinerário e filas. Trânsito e obras alteram os tempos das arestas.
- Roteamento → linhas com paradas ordenadas → escala e frota → movimento, desembarque, transferências e embarque. Veículos referenciam linha, segmento, progresso e carga.
- Operação → transações → saldo, indicadores, alertas e satisfação → planejamento e decisões do jogador. Separar projeções de resultados.
- Interface envia comandos ao estado da campanha. Renderização 3D lê geometria e estado móvel. Persistência versiona o estado e a identificação do cenário. Inventário completo de entidades em §38 e módulos em §37.

## Primeiro corte

Verificar conectividade das duas margens, navegação, criação e custo de rotas, filas sob carga, pausa e recuperação. Versionar localmente por etapa e enviar ao GitHub após validação do usuário.
