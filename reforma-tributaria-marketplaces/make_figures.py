# -*- coding: utf-8 -*-
"""
Geração das figuras do relatório temático:
"Reforma Tributária & Marketplaces — A Grande Reconfiguração do E-commerce Brasileiro"
Estilo sell-side. Todas as figuras são salvas em /figures como PNG de alta resolução.
Dados rotulados como 'Estimativas' são ilustrativos para fins da análise temática.
"""
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager
from matplotlib.patches import FancyArrowPatch, FancyBboxPatch, Rectangle
import matplotlib.ticker as mticker
import numpy as np
import os

OUT = os.path.join(os.path.dirname(__file__), "figures")
os.makedirs(OUT, exist_ok=True)

# ----------------------------------------------------------------------------
# Paleta e estilo (sell-side: bordô/azul-petróleo/dourado + cinzas)
# ----------------------------------------------------------------------------
BORDO   = "#8A1A2C"
BORDO_L = "#C2606E"
NAVY    = "#1F3A5F"
NAVY_L  = "#5B7CA6"
GOLD    = "#B9892E"
GOLD_L  = "#E3C87E"
TEAL    = "#2E7D74"
GREY    = "#6B7280"
GREY_L  = "#D8DCE2"
INK     = "#222831"
GREEN   = "#2E7D32"
RED     = "#B23A3A"

plt.rcParams.update({
    "font.family": "DejaVu Sans",
    "font.size": 11,
    "axes.edgecolor": "#9AA0A6",
    "axes.linewidth": 0.8,
    "axes.grid": True,
    "grid.color": "#E7E9EC",
    "grid.linewidth": 0.8,
    "axes.axisbelow": True,
    "figure.dpi": 150,
})

def style_ax(ax, title=None, sub=None):
    for s in ["top", "right"]:
        ax.spines[s].set_visible(False)
    ax.tick_params(length=0)
    if title:
        ax.set_title(title, loc="left", fontsize=12.5, fontweight="bold", color=INK, pad=12)
    if sub:
        ax.text(0, 1.02, sub, transform=ax.transAxes, fontsize=9.5, color=GREY)

def save(fig, name):
    fig.savefig(os.path.join(OUT, name), bbox_inches="tight", facecolor="white", dpi=160)
    plt.close(fig)
    print("saved", name)

# ----------------------------------------------------------------------------
# FIG 1 — E-commerce Brasil GMV 2021-2028E
# ----------------------------------------------------------------------------
def fig_ecommerce_gmv():
    years = ["2021", "2022", "2023", "2024", "2025", "2026E", "2027E", "2028E"]
    gmv   = [161, 170, 185, 205, 235, 258, 286, 318]  # R$ bn (ABComm hist + projeção temática)
    fig, ax = plt.subplots(figsize=(7.4, 4.0))
    style_ax(ax, "E-commerce no Brasil — GMV (R$ bilhões)",
             "Histórico ABComm/Neotrust até 2025; 2026E ABComm; 2027-28E estimativas")
    colors = [NAVY]*5 + [BORDO]*3
    bars = ax.bar(years, gmv, color=colors, width=0.66)
    for b, v in zip(bars, gmv):
        ax.text(b.get_x()+b.get_width()/2, v+4, f"{v}", ha="center", fontsize=9.5, fontweight="bold", color=INK)
    ax.set_ylim(0, 360)
    ax.set_yticks([])
    ax.text(0.0, -0.16, "Faixa transição da reforma →", transform=ax.transAxes, color=BORDO, fontsize=9, fontweight="bold")
    ax.axvspan(4.5, 7.5, color=BORDO, alpha=0.05)
    save(fig, "fig01_ecommerce_gmv.png")

# ----------------------------------------------------------------------------
# FIG 2 — Composição da carga: hoje vs reforma (donut duplo)
# ----------------------------------------------------------------------------
def fig_carga_composicao():
    fig, axes = plt.subplots(1, 2, figsize=(8.0, 4.0))
    # Hoje
    old_labels = ["ICMS", "PIS/COFINS", "ISS", "IPI"]
    old_vals   = [18, 9.25, 3, 5]
    old_cols   = [NAVY, NAVY_L, GREY, GREY_L]
    # Reforma
    new_labels = ["IBS (estadual/municipal)", "CBS (federal)", "IS (seletivo)*"]
    new_vals   = [18.7, 9.3, 1.0]
    new_cols   = [BORDO, BORDO_L, GOLD]
    for ax, labels, vals, cols, title in [
        (axes[0], old_labels, old_vals, old_cols, "Hoje — 5 tributos sobre consumo"),
        (axes[1], new_labels, new_vals, new_cols, "Reforma — IVA Dual + Seletivo"),
    ]:
        w, _ = ax.pie(vals, colors=cols, startangle=90, counterclock=False,
                      wedgeprops=dict(width=0.42, edgecolor="white", linewidth=2))
        ax.set_title(title, fontsize=11, fontweight="bold", color=INK, pad=8)
        ax.legend(labels, loc="center", fontsize=7.8, frameon=False,
                  bbox_to_anchor=(0.5, -0.08), ncol=1)
    axes[1].text(0, -1.55, "*IS incide só sobre bens nocivos à saúde/meio ambiente",
                 ha="center", fontsize=7.5, color=GREY, transform=axes[1].transData)
    fig.suptitle("Da complexidade à alíquota de referência ~26,5%–28%",
                 x=0.12, ha="left", fontsize=12.5, fontweight="bold", color=INK)
    save(fig, "fig02_carga_composicao.png")

# ----------------------------------------------------------------------------
# FIG 3 — Cronograma de transição 2026-2033
# ----------------------------------------------------------------------------
def fig_transicao():
    fig, ax = plt.subplots(figsize=(8.2, 4.2))
    years = np.arange(2026, 2034)
    # Participação ilustrativa dos sistemas (novo sobe, antigo desce)
    novo = np.array([1, 30, 40, 55, 70, 85, 100, 100])      # % do novo sistema "ligado"
    antigo = np.array([100, 95, 90, 70, 50, 30, 10, 0])     # % do ICMS/ISS ainda vigente
    ax.fill_between(years, 0, antigo, color=NAVY, alpha=0.18, label="ICMS + ISS (sistema atual)")
    ax.plot(years, antigo, color=NAVY, lw=2.2)
    ax.fill_between(years, 0, novo, color=BORDO, alpha=0.16, label="IBS + CBS (novo sistema)")
    ax.plot(years, novo, color=BORDO, lw=2.4)
    style_ax(ax, "Cronograma da transição — convivência de dois sistemas (2026–2033)",
             "Intensidade ilustrativa de cada sistema; eixo conceitual, não alíquota efetiva")
    ax.set_ylim(0, 110); ax.set_yticks([])
    ax.set_xticks(years)
    notes = {
        2026: "Teste\n0,9% CBS\n0,1% IBS",
        2027: "CBS plena\nfim PIS/COFINS\nIS entra",
        2029: "IBS começa\na escalonar",
        2033: "Sistema\nnovo pleno",
    }
    for yx, tx in notes.items():
        ax.axvline(yx, color=GREY, ls=":", lw=0.9)
        ax.text(yx, 104, tx, ha="center", va="top", fontsize=7.6, color=INK)
    ax.legend(loc="center left", fontsize=8.5, frameon=False)
    save(fig, "fig03_transicao.png")

# ----------------------------------------------------------------------------
# FIG 4 — Split Payment: fluxo do pagamento (esquema)
# ----------------------------------------------------------------------------
def fig_split_payment():
    fig, ax = plt.subplots(figsize=(8.4, 3.5))
    ax.axis("off")
    def box(x, y, w, h, text, fc, tc="white", fs=9):
        b = FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.02,rounding_size=0.08",
                           fc=fc, ec="none")
        ax.add_patch(b)
        ax.text(x+w/2, y+h/2, text, ha="center", va="center", color=tc, fontsize=fs, fontweight="bold")
    def arrow(x1, y1, x2, y2):
        ax.add_patch(FancyArrowPatch((x1, y1), (x2, y2), arrowstyle="-|>",
                     mutation_scale=14, lw=1.6, color=GREY))
    box(0.02, 0.40, 0.16, 0.22, "Consumidor\npaga R$ 100", NAVY)
    arrow(0.18, 0.51, 0.30, 0.51)
    box(0.30, 0.40, 0.18, 0.22, "Adquirente /\nMarketplace\n(liquidação)", BORDO)
    # split
    arrow(0.48, 0.57, 0.62, 0.74)
    arrow(0.48, 0.45, 0.62, 0.28)
    box(0.62, 0.66, 0.22, 0.20, "Fisco recebe\nIBS+CBS na hora", GOLD, "white")
    box(0.62, 0.18, 0.22, 0.20, "Seller recebe\nvalor líquido", TEAL, "white")
    ax.text(0.5, 0.96, "Split Payment — imposto segregado e recolhido na liquidação financeira",
            ha="center", fontsize=12.5, fontweight="bold", color=INK)
    ax.text(0.5, 0.04, "Fim do 'float' tributário do seller • recolhimento automático • menos inadimplência/sonegação",
            ha="center", fontsize=8.6, color=GREY)
    ax.set_xlim(0, 1); ax.set_ylim(0, 1)
    save(fig, "fig04_split_payment.png")

# ----------------------------------------------------------------------------
# FIG 5 — Responsabilidade da plataforma (matriz de cenários LC 214 arts. 22-25)
# ----------------------------------------------------------------------------
def fig_responsabilidade():
    fig, ax = plt.subplots(figsize=(9.2, 3.5))
    ax.axis("off")
    rows = [
        ("Fornecedor no exterior (cross-border)", "Plataforma é responsável (substituta)", BORDO),
        ("Seller nacional SEM documento fiscal",  "Plataforma responde solidariamente", BORDO_L),
        ("Seller nacional COM NF-e + split OK",   "Plataforma se desonera da diferença", TEAL),
        ("Seller fora do país / não cadastrado",  "Plataforma recolhe e informa ao fisco", GOLD),
    ]
    y = 0.80
    ax.text(0.01, 0.96, "Quando a plataforma vira responsável tributária (LC 214/2025, arts. 22–25)",
            fontsize=11.5, fontweight="bold", color=INK)
    ax.text(0.01, 0.88, "Situação do fornecedor", fontsize=8.5, fontweight="bold", color=GREY)
    ax.text(0.51, 0.88, "Consequência para o marketplace", fontsize=8.5, fontweight="bold", color=GREY)
    for situ, cons, c in rows:
        ax.add_patch(Rectangle((0.01, y-0.095), 0.47, 0.13, fc="#F4F5F7", ec="none"))
        ax.add_patch(Rectangle((0.51, y-0.095), 0.48, 0.13, fc=c, ec="none", alpha=0.93))
        ax.text(0.025, y-0.03, situ, fontsize=8.6, va="center", color=INK)
        ax.text(0.525, y-0.03, cons, fontsize=8.6, va="center", color="white", fontweight="bold")
        y -= 0.18
    ax.set_xlim(0, 1); ax.set_ylim(0, 1)
    save(fig, "fig05_responsabilidade.png")

# ----------------------------------------------------------------------------
# FIG 6 — Cascata D2C: hoje (cumulativo/ST) vs reforma (não-cumulativo)
# ----------------------------------------------------------------------------
def fig_cascata_d2c():
    fig, axes = plt.subplots(1, 2, figsize=(8.6, 4.2), sharey=True)
    stages = ["Indústria", "Distribuidor", "Varejo/\nSeller", "Preço ao\nconsumidor"]
    # Esquerda: hoje — imposto "embutido" e resíduo cumulativo cresce com nº de elos
    base = np.array([100, 122, 150, 150])
    imposto_hoje = np.array([0, 6, 14, 22])  # resíduo tributário acumulado (ilustrativo)
    axes[0].bar(stages, base, color=GREY_L, width=0.6, label="Valor da mercadoria")
    axes[0].bar(stages, imposto_hoje, bottom=base, color=BORDO, width=0.6, label="Resíduo tributário acumulado")
    style_ax(axes[0], "Hoje — cumulatividade + ICMS-ST",
             "Cada elo agrega resíduo; cadeia longa é penalizada")
    # Direita: reforma — não-cumulatividade plena, imposto neutro à extensão da cadeia
    imposto_novo = np.array([0, 0, 0, 22])  # só o valor agregado final é tributado líquido
    axes[1].bar(stages, base, color=GREY_L, width=0.6)
    axes[1].bar(stages, imposto_novo, bottom=base, color=TEAL, width=0.6, label="Imposto líquido (creditável na cadeia)")
    style_ax(axes[1], "Reforma — não-cumulatividade plena",
             "Crédito flui; nº de elos é tributariamente neutro")
    for ax in axes:
        ax.set_yticks([]); ax.set_ylim(0, 200)
    axes[0].legend(fontsize=7.6, frameon=False, loc="upper left")
    axes[1].legend(fontsize=7.6, frameon=False, loc="upper left")
    fig.suptitle("Por que a reforma reduz a 'vantagem tributária' de cortar elos (D2C)",
                 x=0.07, ha="left", fontsize=12.5, fontweight="bold", color=INK)
    save(fig, "fig06_cascata_d2c.png")

# ----------------------------------------------------------------------------
# FIG 7 — Simples Nacional: o dilema do crédito (B2C vs B2B)
# ----------------------------------------------------------------------------
def fig_simples():
    fig, ax = plt.subplots(figsize=(7.6, 4.0))
    cats = ["Seller B2C\n(consumidor final)", "Seller B2B\n(vende p/ empresa)"]
    simples = [100, 100]
    # Atratividade relativa do fornecedor Simples após reforma (índice 100 = neutro)
    pos = [100, 72]   # B2B perde por não transferir crédito cheio
    fig_w = 0.5
    x = np.arange(len(cats))
    ax.bar(x-0.0, pos, width=0.5, color=[TEAL, BORDO])
    style_ax(ax, "Simples Nacional — atratividade relativa do seller após a reforma",
             "Índice ilustrativo (100 = neutro). Simples mantém crédito limitado ao repassar")
    ax.set_xticks(x); ax.set_xticklabels(cats)
    ax.set_ylim(0, 120); ax.set_yticks([])
    for xi, v in zip(x, pos):
        ax.text(xi, v+2, f"{v}", ha="center", fontweight="bold", color=INK)
    ax.axhline(100, color=GREY, ls="--", lw=1)
    ax.text(1, 50, "Comprador PJ prefere\nfornecedor do regime regular\n(crédito cheio)",
            ha="center", fontsize=8.2, color=BORDO)
    ax.text(0, 50, "Indiferente:\nconsumidor final\nnão usa crédito",
            ha="center", fontsize=8.2, color=TEAL)
    save(fig, "fig07_simples.png")

# ----------------------------------------------------------------------------
# FIG 8 — Expansão do TAM de software/tax-tech na transição
# ----------------------------------------------------------------------------
def fig_software_tam():
    fig, ax = plt.subplots(figsize=(7.6, 4.0))
    years = ["2025", "2026", "2027", "2028", "2029", "2030"]
    base = [100, 118, 150, 168, 178, 172]   # índice de demanda por tax-tech/ERP/integradores
    ax.fill_between(years, base, color=BORDO, alpha=0.12)
    ax.plot(years, base, color=BORDO, lw=2.6, marker="o")
    style_ax(ax, "Demanda por tax-tech / ERP / integradores (índice 2025=100)",
             "Pico na convivência dos dois sistemas; complexidade dupla = receita recorrente")
    ax.set_ylim(80, 200); ax.set_yticks([])
    ax.annotate("Pico de complexidade\n(dois sistemas ligados)", xy=("2028", 168), xytext=("2026", 185),
                fontsize=8.6, color=INK, arrowprops=dict(arrowstyle="->", color=GREY))
    for xi, v in zip(years, base):
        ax.text(xi, v+4, f"{v}", ha="center", fontsize=8.5, color=INK)
    save(fig, "fig08_software_tam.png")

# ----------------------------------------------------------------------------
# FIG 9 — Matriz de Exposição à Reforma (quadrante)
# ----------------------------------------------------------------------------
def fig_matriz():
    fig, ax = plt.subplots(figsize=(8.4, 6.6))
    # x = preparo/capacidade de adaptação ; y = exposição/impacto da reforma
    # (name, x, y, cor, dx, dy, ha)  -> dx/dy deslocam o rótulo para não colidir
    pts = [
        ("Marketplaces líderes\n(MELI, Amazon, Magalu)", 0.86, 0.62, NAVY,    0.048, 0.0, "left"),
        ("Tax-tech / ERP /\nintegradores",               0.80, 0.85, TEAL,    0.0,  0.050, "center"),
        ("Sellers formais\n(Lucro Real/Presumido)",      0.62, 0.50, NAVY_L, -0.045, 0.0, "right"),
        ("Sellers Simples / MEI",                        0.30, 0.78, BORDO,   0.05, 0.045, "left"),
        ("Cross-border\n(Shein, Shopee, AliExpress)",    0.44, 0.90, GOLD,    0.05, 0.0,   "left"),
        ("Indústria / Marcas (D2C)",                     0.58, 0.70, BORDO_L, 0.045, 0.0,  "left"),
        ("Varejo tradicional\nsem digital",              0.22, 0.55, GREY,    0.0, -0.055, "center"),
        ("Distribuidores / atacado",                     0.42, 0.62, GREY,   -0.045, 0.0,  "right"),
    ]
    ax.axvspan(0.5, 1.0, ymin=0.5, color=TEAL, alpha=0.05)
    ax.axhspan(0.5, 1.0, xmin=0.0, color=BORDO, alpha=0.04)
    for name, x, y, c, dx, dy, ha in pts:
        ax.scatter(x, y, s=620, color=c, alpha=0.92, edgecolor="white", linewidth=1.5, zorder=3)
        va = "bottom" if dy > 0 else ("top" if dy < 0 else "center")
        ax.text(x+dx, y+dy, name, ha=ha, va=va, fontsize=8.0, color=INK, zorder=4)
    ax.axvline(0.5, color=GREY, lw=1); ax.axhline(0.5, color=GREY, lw=1)
    ax.set_xlim(0.08, 1.02); ax.set_ylim(0.40, 1.02)
    ax.set_xlabel("Preparo / capacidade de adaptação  →", fontsize=10, color=INK, labelpad=10)
    ax.set_ylabel("Exposição / impacto da reforma  →", fontsize=10, color=INK)
    for s in ["top", "right"]:
        ax.spines[s].set_visible(False)
    ax.tick_params(length=0); ax.set_xticks([]); ax.set_yticks([])
    ax.set_title("Matriz de Exposição à Reforma Tributária — ecossistema de marketplaces",
                 loc="left", fontsize=12.5, fontweight="bold", color=INK, pad=14)
    ax.text(0.76, 0.99, "ALTO IMPACTO • PREPARADOS\n(vencedores prováveis)", ha="center", va="top",
            fontsize=7.8, color=TEAL, fontweight="bold")
    ax.text(0.29, 0.99, "ALTO IMPACTO • DESPREPARADOS\n(mais expostos)", ha="center", va="top",
            fontsize=7.8, color=BORDO, fontweight="bold")
    save(fig, "fig09_matriz.png")

# ----------------------------------------------------------------------------
# FIG 10 — Cenários para a Indústria (probabilidade x impacto no D2C)
# ----------------------------------------------------------------------------
def fig_cenarios():
    fig, ax = plt.subplots(figsize=(8.6, 4.6))
    names  = ["Cenário A\nD2C Acelerado", "Cenário B\nNeutralidade Tributária",
              "Cenário C\nHibridização Seletiva"]
    probs  = [27, 33, 40]
    colors = [BORDO, NAVY, TEAL]
    desc = [
        "Simplificação + plataforma assume o fisco →\nindústria vende direto ao consumidor",
        "Crédito pleno torna o nº de elos neutro →\ncadeia de distribuição atual é preservada",
        "Indústria usa o marketplace p/ lançamentos,\npremium e dados; mantém a distribuição",
    ]
    bars = ax.barh(names, probs, color=colors, height=0.62)
    ax.set_title("Cenários para a Indústria/Marcas no e-commerce pós-reforma",
                 loc="left", fontsize=12.5, fontweight="bold", color=INK, pad=22)
    ax.text(0, 1.03, "Probabilidade subjetiva atribuída (Estimativas); leitura qualitativa",
            transform=ax.transAxes, fontsize=9.5, color=GREY)
    for s in ["top", "right"]:
        ax.spines[s].set_visible(False)
    ax.tick_params(length=0)
    ax.set_xlim(0, 62); ax.set_xticks([])
    for b, p, d in zip(bars, probs, desc):
        yc = b.get_y()+b.get_height()/2
        ax.text(p+1.2, yc, f"{p}%", va="center", fontweight="bold", color=INK, fontsize=11)
        ax.text(46, yc, d, va="center", fontsize=7.8, color=INK)
    save(fig, "fig10_cenarios.png")

# ----------------------------------------------------------------------------
# FIG 11 — Market share e-commerce Brasil (donut)
# ----------------------------------------------------------------------------
def fig_marketshare():
    fig, ax = plt.subplots(figsize=(6.4, 4.4))
    labels = ["Mercado Livre ~35%", "Amazon ~20%", "Shopee ~15%", "Magalu ~10%",
              "Americanas ~8%", "Outros ~12%"]
    vals = [35, 20, 15, 10, 8, 12]
    cols = [GOLD, NAVY, BORDO, NAVY_L, BORDO_L, GREY_L]
    w, _ = ax.pie(vals, colors=cols, startangle=90, counterclock=False,
                  wedgeprops=dict(width=0.42, edgecolor="white", linewidth=2))
    ax.legend(labels, loc="center left", bbox_to_anchor=(0.92, 0.5), fontsize=8.5, frameon=False)
    ax.set_title("Participação estimada no e-commerce brasileiro (GMV)",
                 loc="left", fontsize=12, fontweight="bold", color=INK)
    ax.text(0, 0, "~R$235\nbi (2025)", ha="center", va="center", fontsize=11, fontweight="bold", color=INK)
    save(fig, "fig11_marketshare.png")

# ----------------------------------------------------------------------------
# FIG 12 — Sensibilidade: impacto em margem do seller (heatmap)
# ----------------------------------------------------------------------------
def fig_sensibilidade():
    fig, ax = plt.subplots(figsize=(7.8, 4.4))
    # linhas: % de insumos creditáveis ; colunas: regime
    credit = ["20%", "40%", "60%", "80%"]
    aliq = ["Aliq. 26,5%", "Aliq. 28,0%", "Aliq. 30,0%"]
    # impacto ilustrativo em pontos de margem (positivo = ganho c/ crédito; negativo = perda)
    Z = np.array([
        [-3.2, -4.0, -5.1],
        [-1.1, -1.8, -2.7],
        [ 1.0,  0.4, -0.5],
        [ 3.1,  2.5,  1.6],
    ])
    im = ax.imshow(Z, cmap="RdYlGn", aspect="auto", vmin=-5, vmax=5)
    ax.set_xticks(range(len(aliq))); ax.set_xticklabels(aliq)
    ax.set_yticks(range(len(credit))); ax.set_yticklabels(credit)
    ax.set_ylabel("% de custos com crédito de IBS/CBS", fontsize=9.5)
    for i in range(Z.shape[0]):
        for j in range(Z.shape[1]):
            ax.text(j, i, f"{Z[i,j]:+.1f}", ha="center", va="center", fontsize=10,
                    fontweight="bold", color=INK)
    ax.set_title("Sensibilidade — impacto na margem bruta do seller (p.p.)",
                 loc="left", fontsize=12, fontweight="bold", color=INK, pad=10)
    ax.text(0, -0.9, "Estimativas ilustrativas. Quanto maior o creditamento de insumos, melhor o resultado líquido.",
            fontsize=8, color=GREY)
    cbar = fig.colorbar(im, ax=ax, fraction=0.046, pad=0.03)
    cbar.set_label("p.p. de margem", fontsize=8.5)
    cbar.ax.tick_params(length=0)
    save(fig, "fig12_sensibilidade.png")

# ----------------------------------------------------------------------------
# FIG 13 — Cross-border: tributação da remessa internacional
# ----------------------------------------------------------------------------
def fig_crossborder():
    fig, ax = plt.subplots(figsize=(7.6, 4.0))
    stages = ["Até 2023\n(isenção de fato)", "Remessa Conforme\n(II 20% + ICMS 17%)",
              "Reforma\n(IBS/CBS ~26,5% + II)"]
    carga = [0, 37, 50]
    bars = ax.bar(stages, carga, color=[GREY_L, NAVY, BORDO], width=0.6)
    style_ax(ax, "Cross-border — carga tributária estimada sobre a 'blusinha' importada",
             "Direção da política: equalizar concorrência com o varejo nacional (Estimativas)")
    ax.set_ylim(0, 65); ax.set_yticks([])
    for b, v in zip(bars, carga):
        ax.text(b.get_x()+b.get_width()/2, v+1.5, f"~{v}%", ha="center", fontweight="bold", color=INK)
    save(fig, "fig13_crossborder.png")

# ----------------------------------------------------------------------------
# FIG 14 — Cash flow / float tributário do seller (antes vs depois)
# ----------------------------------------------------------------------------
def fig_cashflow():
    fig, ax = plt.subplots(figsize=(7.6, 3.8))
    days = np.arange(0, 60)
    antes = np.where(days < 30, 18, 0)  # seller segura imposto ~30 dias (float positivo)
    depois = np.zeros_like(days)        # split payment recolhe na hora
    ax.fill_between(days, antes, color=NAVY, alpha=0.2)
    ax.plot(days, antes, color=NAVY, lw=2.2, label="Hoje — imposto recolhido ~mês seguinte (float)")
    ax.plot(days, depois+0.4, color=BORDO, lw=2.4, label="Split payment — recolhido na liquidação")
    style_ax(ax, "Efeito caixa para o seller — fim do 'float' tributário",
             "Capital de giro hoje financiado pelo imposto a recolher desaparece com o split")
    ax.set_xlabel("Dias após a venda", fontsize=9.5)
    ax.set_ylim(0, 24); ax.set_yticks([])
    ax.legend(fontsize=8.2, frameon=False, loc="upper right")
    save(fig, "fig14_cashflow.png")

if __name__ == "__main__":
    fig_ecommerce_gmv()
    fig_carga_composicao()
    fig_transicao()
    fig_split_payment()
    fig_responsabilidade()
    fig_cascata_d2c()
    fig_simples()
    fig_software_tam()
    fig_matriz()
    fig_cenarios()
    fig_marketshare()
    fig_sensibilidade()
    fig_crossborder()
    fig_cashflow()
    print("ALL FIGURES DONE")
