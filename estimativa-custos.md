# RotApé · Estimativa de custo para construir e lançar

Complemento ao documento "RotApé · Modelo de negócio e custos" (seção 6 deixava o desenvolvimento sem orçamento). Calculado em 02/12/2026. Valores antes de impostos.

## Premissas

- Lançamento em três fases: piloto grátis de 6 meses em Murici, com apoio da Secretaria de Turismo; cobrança a partir do mês 7 e expansão para a Região Serrana dos Quilombos (11 municípios); depois, o resto da Zona da Mata.
- Quem opera alimenta o app: guia ou agência mapeia as próprias trilhas e cadastra seus pontos de apoio; comércio local pede entrada e passa por moderação. Por isso cada município novo custa pouco em conteúdo.
- Durante o piloto ninguém paga, então a taxa do Asaas (R$ 64,40 no cenário de início) sai do custo mensal.

## 1. Construir do zero (6 meses)

| Quem | Tempo | Por mês | Total |
| :-- | :-- | --: | --: |
| Dev mobile pleno | 6 meses | R$ 11.750 | R$ 70.500 |
| Dev back-end pleno | 6 meses | R$ 11.750 | R$ 70.500 |
| Design UX/UI, meio período | 3 meses | R$ 3.425 | R$ 10.275 |
| Testes, meio período | 2 meses | R$ 3.425 | R$ 6.850 |
| **Total (cerca de 2.320 horas)** | | | **R$ 158.125** |

Escopo: app do visitante e do guia (mapa offline, GPS, QR Code, conquistas), painel da agência e moderação de parceiros, servidor com limite de lotação e LGPD, páginas das trilhas indexáveis no Google, relatório de retorno para o prestador.

Referência alternativa: contratar uma empresa por hora, 2.320 h × R$ 84,06 = **R$ 195.019**.

Fontes: mediana nacional de Desenvolvedor(a) Mobile Pleno (R$ 11.750) e Júnior (R$ 6.850, usado como referência para design e testes), Robert Half, Guia Salarial 2026. UST estimada em R$ 84,06, pregão eletrônico 4/2026 do Governo de Goiás (planilha de formação de custos de desenvolvimento de software). Valores como prestador (PJ), sem encargos de CLT.

## 2. Custos únicos

| Item | Valor |
| :-- | --: |
| Revisão jurídica da ficha de saúde (LGPD) | R$ 5.000 (reserva, a orçar) |
| Idas a Murici para o piloto | R$ 1.500 (reserva) |
| Cadastro no Google Play | R$ 139 |
| **Total** | **R$ 6.639** |

## 3. Carência subsidiada (6 meses grátis)

| Item | Por mês | 6 meses |
| :-- | --: | --: |
| Servidor, mapas, e-mail, domínio e App Store (cenário de início, sem taxa de cobrança) | R$ 243,80 | R$ 1.462,80 |
| Suporte e moderação (1 salário mínimo) | R$ 1.621 | R$ 9.726 |
| Dev em meio período para correções | R$ 5.875 | R$ 35.250 |
| Tráfego pago (Google R$ 30/dia + Instagram R$ 20/dia) | R$ 1.500 | R$ 9.000 |
| **Total** | **R$ 9.239,80** | **R$ 55.438,80** |

Tráfego: no Brasil, o CPM do Meta Ads em 2026 fica entre R$ 8 e R$ 20 em Stories e Reels e entre R$ 15 e R$ 35 no Feed (Trafius, 2026). No Google, a recomendação de mercado é começar com um orçamento que pague de 10 a 15 cliques por dia (Nuvemshop). Os valores são ponto de partida e devem ser ajustados pelo custo real por cadastro no piloto.

## 4. Total até a primeira cobrança (12 meses)

| Cenário | O que entra | Valor |
| :-- | :-- | --: |
| Contratando a equipe | 1 + 2 + 3 | **R$ 220.202,80** |
| O grupo constrói, sem contratar ninguém | 2 + servidor (R$ 1.462,80) + tráfego (R$ 9.000). Desenvolvimento, suporte e correções feitos pelo grupo, sem salário | **R$ 17.101,80** |

## 5. Quando se paga

Cenário de crescimento do documento: 25 agências no Profissional (R$ 7.475) + 100 guias autônomos (R$ 4.500) = R$ 11.975 por mês. O número de guias é um exemplo.

| Custo por mês | Contratando a equipe | O grupo, sem contratar ninguém |
| :-- | --: | --: |
| Servidor e mapas (cenário de crescimento) | R$ 674,15 | R$ 674,15 |
| Tráfego pago | R$ 1.500 | R$ 1.500 |
| Suporte | R$ 1.621 | R$ 0 (o grupo faz) |
| Dev em meio período | R$ 5.875 | R$ 0 (o grupo faz) |
| **Total** | **R$ 9.670,15** | **R$ 2.174,15** |
| Saldo mensal | R$ 2.304,85 | R$ 9.800,85 |
| Agências no Profissional para cobrir o mês, sem guias | 33 | 8 |
| Tempo para recuperar o investimento | cerca de 96 meses (8 anos) | cerca de 1,7 mês |

Conclusão: com receita de assinatura na escala de Murici e da Região dos Quilombos, contratar a construção não se paga em prazo razoável. O caminho é o grupo construir e manter o app, buscar fomento (por exemplo, o programa Centelha, citado por Alexandre Henrique Dantas) e ter a Secretaria de Turismo como parceira no piloto.
