# Reforma Tributária & Marketplaces — Relatório Temático

Relatório *sell-side* temático (estilo *equity research*) sobre os **impactos da Reforma
Tributária brasileira (IBS/CBS/IS) no ecossistema de marketplaces online**, cobrindo sellers,
plataformas, software/tax-tech, indústria/marcas (dilema do D2C), configuração de mercado e
cenários para o e-commerce.

Escrito em **PT-BR**, no mesmo estilo, tamanho e profundidade de análise do relatório de
referência (*TikTok Primer: From Entertainment App to Commerce Engine*).

## Entregável

- **`Reforma_Tributaria_Marketplaces_E-commerce.pdf`** — relatório final (29 páginas, 16 figuras).

## Estrutura do relatório

1. Capa + Net/Net
2. Principais Conclusões em Gráficos
3. Sumário Executivo (implicações por elo)
4. A Reforma em 5 Pontos (IBS/CBS/IS, não-cumulatividade, destino, split, transição)
5. Split Payment e a Responsabilidade das Plataformas (LC 214/2025)
6. Sellers — impactos teóricos, práticos e financeiros (incl. dilema do Simples)
7. Plataformas/Marketplaces — custo, caixa e o *moat* da conformidade
8. Software & Tax-tech — o vencedor mais claro da transição
9. Indústria & o Dilema do D2C
10. Três Cenários para a Indústria (Acelerado / Neutralidade / **Hibridização** — base)
11. Reconfiguração do Mercado e Hipóteses para o E-commerce
12. Matriz de Exposição à Reforma (framework proprietário)
13. Riscos e Incertezas
14. Conclusão
15. Apêndice (metodologia, glossário, linha do tempo, fontes, *disclaimer*)

## Como reconstruir

```bash
pip install matplotlib weasyprint pymupdf
python3 make_figures.py          # gera as 14 figuras em figures/
python3 -c "from weasyprint import HTML; HTML('report.html', base_url='.').write_pdf('Reforma_Tributaria_Marketplaces_E-commerce.pdf')"
```

## Arquivos

| Arquivo | Descrição |
|---|---|
| `report.html` | Fonte do relatório (layout + texto) |
| `make_figures.py` | Gera as figuras com matplotlib |
| `figures/` | 14 figuras (PNG) |
| `Reforma_Tributaria_Marketplaces_E-commerce.pdf` | PDF final |

## Notas

- Documento de natureza **temática/educacional**; estimativas e cenários são ilustrativos e não
  constituem recomendação de investimento.
- Base factual ancorada na EC 132/2023, LC 214/2025 e regulamentação de 2026 (Decreto nº 12.955/2026,
  Resolução CGIBS nº 6/2026, manuais de *split payment* RFB/CGIBS), além de dados de mercado
  (ABComm/Neotrust). Acesso em junho de 2026.
