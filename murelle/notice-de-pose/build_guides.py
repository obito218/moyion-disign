"""Guides de pose MURELLE, version déc. 2026 (gammes Signature et Adhésive).

Produit trois maquettes HTML autonomes :
  A_notice-complete.html   notice complète corrigée (2 gammes, angles/fenêtres, coupe)
  B_plan-personnalise.html plan de pose calculé pour une commande (dimensions, gamme)
  C_guide-express.html     guide express d'une page, à glisser dans le colis

Réutilise les illustrations et la palette de build_notice.py (source : Main.v1-origine.dc.html).
Usage : python3 build_guides.py DOSSIER_SORTIE [largeur_cm hauteur_cm gamme motif commande]
Hypothèses à confirmer avec l'atelier : lés de 50 cm, numérotés, posés bord à bord ;
Signature = intissé posé par encollage du mur.
"""
import math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUTDIR = sys.argv[1]
W_CM = int(sys.argv[2]) if len(sys.argv) > 2 else 310
H_CM = int(sys.argv[3]) if len(sys.argv) > 3 else 260
GAMME = sys.argv[4] if len(sys.argv) > 4 else 'Signature'
MOTIF = sys.argv[5] if len(sys.argv) > 5 else 'Éden'
CMD = sys.argv[6] if len(sys.argv) > 6 else '1001'
LE_CM = 50          # largeur d'un lé (hypothèse atelier)
MARGE = 5           # marge de pose par côté, incluse dans les dimensions saisies (FAQ : +10 cm)
os.makedirs(OUTDIR, exist_ok=True)

# Reprend palette, illustrations, pictos et textes d'origine de build_notice.py
_code = open(os.path.join(HERE, 'build_notice.py'), encoding='utf-8').read().split('\nhtml = []')[0]
_argv = sys.argv
sys.argv = ['build_notice.py', os.path.join(HERE, 'Main.v1-origine.dc.html'), os.devnull]
exec(_code)
sys.argv = _argv

CONTACT = 'contact@murelle.fr'
WHATSAPP = '07 57 83 41 24'

HEAD = f'''<!doctype html><html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{title}}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Work+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
body{{margin:0;background:{CREAM};color:{FOREST};font-family:{FONT_UI};-webkit-font-smoothing:antialiased}}
a{{color:{FOREST}}}
.mat-grid{{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:28px 18px}}
.duo{{display:grid;grid-template-columns:1fr 1fr;gap:20px}}
.tbl-box{{overflow-x:auto}}
@media (max-width:760px){{.mat-grid{{grid-template-columns:repeat(2,minmax(0,1fr))}}.duo{{grid-template-columns:1fr}}}}
@media print{{
  @page{{size:A4;margin:12mm}}
  *{{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
  .step,.card,.pre-item,.hero-fig,.tbl-box,.keep{{break-inside:avoid;page-break-inside:avoid}}
  .step{{padding-block:16px !important;flex-wrap:nowrap !important;gap:22px !important}}
  .step>div:first-child{{flex:0 0 250px !important;max-width:250px !important}}
  .step.has-duo{{flex-wrap:wrap !important;break-inside:auto !important}}
  .grid3 .card svg{{max-height:150px}}
  body.express{{zoom:.82}}
  .sep{{display:none !important}}
}}
</style></head><body>'''

def tag(t, dark=False):
    bg, fg = (FOREST, CREAM) if dark else (TAN, FOREST)
    return (f'<span style="display:inline-block;font-family:{FONT_M};font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;'
            f'background:{bg};color:{fg};padding:3px 8px;border-radius:999px;vertical-align:middle">{t}</span>')

def header(label_right="L'art de transformer vos murs"):
    return (f'<header style="{WRAP};padding-block:26px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">'
            f'<div style="font-weight:500;letter-spacing:.34em;font-size:20px">MURELLE</div><div style="{LABEL}">{label_right}</div></header>')

def footer():
    return (f'<footer style="background:{FOREST};color:{CREAM};padding:30px clamp(20px,4vw,40px)"><div style="max-width:1120px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:center">'
            f'<div style="font-weight:500;letter-spacing:.34em;font-size:18px">MURELLE</div><div style="font-size:15px;letter-spacing:.04em">{CONTACT} · WhatsApp {WHATSAPP} · murelle.fr</div></div></footer>')

# --- Plan de lés paramétrable (sert au guide A en exemple et au plan B) -------
def les(width_cm):
    n = math.ceil(width_cm / LE_CM - 1e-9)
    widths = [LE_CM] * (n - 1) + [width_cm - LE_CM * (n - 1)]
    return n, widths

def plan_svg(width_cm, height_cm, show_wall=True, label_first=True):
    n, widths = les(width_cm)
    VW, VH = 780, 500
    sx = min(520 / width_cm, 300 / height_cm)
    x0 = 196 + (520 - width_cm * sx) / 2
    y0 = 70
    W, H = width_cm * sx, height_cm * sx
    x1, y1 = x0 + W, y0 + H
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plan : {n} lés numérotés de 1 à {n} pour un panoramique de {width_cm} × {height_cm} cm, posés de gauche à droite." viewBox="0 0 {VW} {VH}" style="width:100%;height:auto;display:block">',
         f'<rect width="{VW}" height="{VH}" fill="{TAN}"></rect>',
         f'<rect x="{x0:.1f}" y="{y0}" width="{W:.1f}" height="{H:.1f}" fill="{SURFACE}"></rect>',
         f'<clipPath id="clp{width_cm}"><rect x="{x0:.1f}" y="{y0}" width="{W:.1f}" height="{H:.1f}"></rect></clipPath><g clip-path="url(#clp{width_cm})">']
    k = W / 380
    for (tx, ty, r, s, f) in [(0.02, .9, -42, 2.3, SAGE), (.27, .6, -16, 2.5, SAGE), (.46, .95, -84, 2.2, SAGE_L),
                              (.7, .75, -30, 2.3, SAGE), (.82, .35, -55, 1.9, SAGE_L), (.14, .35, -70, 1.6, SAGE_L)]:
        p.append(LEAF.format(t=f'translate({x0 + tx * W:.1f} {y0 + ty * H:.1f}) rotate({r}) scale({s * max(k, .55):.2f})', f=f))
    p.append('</g>')
    p.append(f'<rect x="{x0:.1f}" y="{y0}" width="{LE_CM * sx:.1f}" height="{H:.1f}" fill="{SAGE}" fill-opacity="0.28"></rect>')
    x = x0
    for i, w in enumerate(widths):
        if i:
            p.append(f'<line x1="{x:.1f}" y1="{y0}" x2="{x:.1f}" y2="{y1:.1f}" stroke="{FOREST}" stroke-width="1.2"></line>')
        cx = x + w * sx / 2
        r = 16 if w * sx >= 30 else 11
        p.append(f'<circle cx="{cx:.1f}" cy="{y0 + 28}" r="{r}" fill="{FOREST}"></circle>'
                 f'<text x="{cx:.1f}" y="{y0 + 28 + r * .38:.1f}" text-anchor="middle" font-family="Work Sans, system-ui, sans-serif" font-size="{r + 2}" font-weight="600" fill="{CREAM}">{i + 1}</text>')
        x += w * sx
    if show_wall:  # mur réel = dimensions saisies moins la marge de pose
        mx, my = MARGE * sx, MARGE * sx
        p.append(f'<rect x="{x0 + mx:.1f}" y="{y0 + my:.1f}" width="{W - 2 * mx:.1f}" height="{H - 2 * my:.1f}" fill="none" stroke="{FOREST}" stroke-width="1.4" stroke-dasharray="6 5"></rect>')
    p.append(f'<rect x="{x0:.1f}" y="{y0}" width="{W:.1f}" height="{H:.1f}" fill="none" stroke="{FOREST}" stroke-width="2"></rect>')
    if label_first:
        c1 = x0 + LE_CM * sx / 2
        p.append(f'<text x="{x0:.1f}" y="34" font-family="Work Sans, system-ui, sans-serif" font-size="17" font-weight="600" fill="{FOREST}">Lé n°1 : commencez ici</text>'
                 f'<line x1="{c1:.1f}" y1="42" x2="{c1:.1f}" y2="{y0 + 8}" stroke="{FOREST}" stroke-width="2"></line>'
                 f'<polygon points="{c1 - 5:.1f},{y0 + 4} {c1 + 5:.1f},{y0 + 4} {c1:.1f},{y0 + 11}" fill="{FOREST}"></polygon>')
    yd = y1 + 26
    p.append(f'<g stroke="{FOREST}" stroke-width="1.4"><line x1="{x0:.1f}" y1="{yd:.1f}" x2="{x1:.1f}" y2="{yd:.1f}"></line><line x1="{x0:.1f}" y1="{yd - 7:.1f}" x2="{x0:.1f}" y2="{yd + 7:.1f}"></line><line x1="{x1:.1f}" y1="{yd - 7:.1f}" x2="{x1:.1f}" y2="{yd + 7:.1f}"></line></g>'
             f'<text x="{(x0 + x1) / 2:.1f}" y="{yd + 24:.1f}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" fill="{FOREST}">largeur {width_cm} cm · {n} lés</text>')
    ya = yd + 66
    p.append(f'<line x1="{x0:.1f}" y1="{ya:.1f}" x2="{x1 - 14:.1f}" y2="{ya:.1f}" stroke="{FOREST}" stroke-width="2.4" stroke-linecap="round"></line>'
             f'<polygon points="{x1:.1f},{ya:.1f} {x1 - 16:.1f},{ya - 8:.1f} {x1 - 16:.1f},{ya + 8:.1f}" fill="{FOREST}"></polygon>'
             f'<text x="{(x0 + x1) / 2:.1f}" y="{ya - 10:.1f}" text-anchor="middle" font-family="Work Sans, system-ui, sans-serif" font-size="15" font-weight="500" fill="{FOREST}">sens de pose : 1, 2, 3… jusqu\'au lé n°{n}</text>')
    xh = x1 + 24
    p.append(f'<g stroke="{FOREST}" stroke-width="1.4"><line x1="{xh:.1f}" y1="{y0}" x2="{xh:.1f}" y2="{y1:.1f}"></line><line x1="{xh - 7:.1f}" y1="{y0}" x2="{xh + 7:.1f}" y2="{y0}"></line><line x1="{xh - 7:.1f}" y1="{y1:.1f}" x2="{xh + 7:.1f}" y2="{y1:.1f}"></line></g>'
             f'<text x="0" y="0" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" fill="{FOREST}" transform="translate({xh + 20:.1f} {(y0 + y1) / 2:.1f}) rotate(-90)">hauteur {height_cm} cm</text>')
    s = 175 * sx / 145
    p.append(f'<g transform="translate(110 {y1:.1f}) scale({s:.3f}) translate(0 -135)">{fig(0, "-13,24 -15,32", "13,24 15,32")}</g>'.replace('cy="97"', 'cy="0"').replace('y="110"', 'y="13"')
             .replace('y1="161"', 'y1="64"').replace('y2="227"', 'y2="130"'))
    p.append(f'<text x="110" y="{y1 + 22:.1f}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" fill="{FOREST}">1,75 m</text>')
    p.append(f'<line x1="40" y1="{y1:.1f}" x2="{x1 + 50:.1f}" y2="{y1:.1f}" stroke="{FOREST}" stroke-width="1.6"></line></svg>')
    return ''.join(p)

# --- Nouvelles illustrations ----------------------------------------------------
def frame(inner, label):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{label}" viewBox="0 0 360 260" style="width:100%;height:auto;display:block">'
            f'<rect width="360" height="260" rx="16" fill="{TAN}"></rect><rect x="24" y="24" width="312" height="200" fill="{SURFACE}" stroke="{FOREST}" stroke-width="1.5"></rect>'
            f'<line x1="8" y1="224" x2="352" y2="224" stroke="{FOREST}" stroke-width="1.5"></line>{inner}</svg>')

def adhesive_svg():
    inner = (f'<rect x="120" y="24" width="64" height="200" fill="{SAGE_L}" stroke="{FOREST}" stroke-width="1.2"></rect>'
             f'<path d="M120 120 L184 120 L196 150 L132 150 Z" fill="{CREAM}" stroke="{FOREST}" stroke-width="1.2"></path>'
             f'<path d="M132 150 L196 150 L184 214 L120 214" fill="{CREAM}" fill-opacity=".6" stroke="{FOREST}" stroke-width="1" stroke-dasharray="4 3"></path>'
             f'<line x1="118" y1="24" x2="118" y2="224" stroke="{FOREST}" stroke-width="1.4" stroke-dasharray="5 4"></line>'
             f'<rect x="138" y="92" width="44" height="14" rx="4" fill="{SAGE}" stroke="{FOREST}" stroke-width="1.2"></rect>'
             f'<text x="96" y="70" font-family="Work Sans, sans-serif" font-size="11" fill="{FOREST}" transform="rotate(-90 96 70)">aplomb</text>'
             f'<text x="204" y="172" font-family="Work Sans, sans-serif" font-size="12" fill="{FOREST}">protection</text>'
             + fig(262, "249,121 222,104 186,100", "275,121 277,126 279,150"))
    return frame(inner, "Pose de la gamme Adhésive : le haut du lé est collé contre l'aplomb, la protection du dos est retirée au fur et à mesure pendant le lissage.")

def obstacles_svg():
    inner = (f'<rect x="150" y="70" width="92" height="96" fill="{CREAM}" stroke="{FOREST}" stroke-width="2"></rect>'
             f'<line x1="196" y1="70" x2="196" y2="166" stroke="{FOREST}" stroke-width="1.4"></line>'
             f'<g stroke="{FOREST}" stroke-width="1.4" stroke-dasharray="5 4" fill="none"><line x1="150" y1="70" x2="128" y2="48"></line><line x1="242" y1="70" x2="264" y2="48"></line>'
             f'<line x1="150" y1="166" x2="128" y2="188"></line><line x1="242" y1="166" x2="264" y2="188"></line></g>'
             f'<rect x="60" y="176" width="22" height="22" rx="3" fill="{CREAM}" stroke="{FOREST}" stroke-width="1.6"></rect>'
             f'<g stroke="{FOREST}" stroke-width="1.2" stroke-dasharray="3 3"><line x1="60" y1="176" x2="82" y2="198"></line><line x1="82" y1="176" x2="60" y2="198"></line></g>'
             f'<line x1="300" y1="24" x2="300" y2="224" stroke="{FOREST}" stroke-width="2"></line>'
             f'<text x="306" y="44" font-family="Work Sans, sans-serif" font-size="11" fill="{FOREST}">angle</text>'
             f'<text x="72" y="214" text-anchor="middle" font-family="Work Sans, sans-serif" font-size="11" fill="{FOREST}">prise</text>'
             f'<text x="196" y="40" text-anchor="middle" font-family="Work Sans, sans-serif" font-size="11" fill="{FOREST}">entailles en diagonale</text>')
    return frame(inner, "Une fenêtre avec des entailles en diagonale aux quatre coins, une prise avec une coupe en croix, et un angle de mur.")

def trim_svg():
    inner = (f'<rect x="80" y="34" width="200" height="172" fill="{SAGE_L}" fill-opacity=".55"></rect>'
             f'<line x1="24" y1="34" x2="336" y2="34" stroke="{FOREST}" stroke-width="2"></line>'
             f'<rect x="24" y="206" width="312" height="18" fill="{SAND}" stroke="{FOREST}" stroke-width="1.4"></rect>'
             f'<g stroke="{FOREST}" stroke-width="1.6" stroke-dasharray="6 4"><line x1="80" y1="34" x2="280" y2="34"></line><line x1="80" y1="206" x2="280" y2="206"></line></g>'
             f'<rect x="200" y="30" width="80" height="8" fill="{CREAM}" stroke="{FOREST}" stroke-width="1.2"></rect>'
             f'<path d="M282 26 L304 18 L306 24 L286 34 Z" fill="{SAGE}" stroke="{FOREST}" stroke-width="1.2"></path>'
             f'<text x="96" y="58" font-family="Work Sans, sans-serif" font-size="12" fill="{FOREST}">plafond : recoupez le surplus</text>'
             f'<text x="96" y="196" font-family="Work Sans, sans-serif" font-size="12" fill="{FOREST}">plinthe : recoupez le surplus</text>')
    return frame(inner, "Le surplus du lé est recoupé au cutter le long d'une règle métal, au plafond et au-dessus de la plinthe.")

# --- Briques de mise en page ----------------------------------------------------
def step_block(num, total, title, lead, items, svg, extra=''):
    cls = 'step has-duo' if extra else 'step'
    return (f'<section class="{cls}" style="{WRAP};padding-block:clamp(36px,4.6vw,56px);border-top:1px solid {SAND};display:flex;flex-wrap:wrap;gap:clamp(26px,4vw,52px);align-items:center">'
            f'<div style="flex:1 1 400px;max-width:540px;min-width:0">{svg}</div>'
            f'<div style="flex:1 1 380px;min-width:0;display:flex;flex-direction:column;gap:16px">'
            f'<div style="{LABEL}">Étape {num} / {total}</div>'
            f'<div style="display:flex;align-items:baseline;gap:16px"><span aria-hidden="true" style="font-family:{FONT_H};font-size:clamp(50px,5vw,68px);line-height:1;opacity:.9">{num}</span>'
            f'<h2 style="margin:0;font-family:{FONT_H};font-weight:400;font-size:clamp(28px,3.2vw,40px);line-height:1.1;letter-spacing:-.015em">{title}</h2></div>'
            f'<p style="margin:0;font-size:clamp(18px,1.8vw,20px);line-height:1.5;font-weight:500">{lead}</p>'
            f'<ul style="margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px">' + ''.join(bullet(t) for t in items) + '</ul></div>'
            + (f'<div style="flex:1 1 100%;min-width:0">{extra}</div>' if extra else '') + '</section>')

def gamme_card(name, sub, items, dark=False):
    return (f'<div class="card" style="background:{SURFACE};border:1px solid {SAND};border-top:3px solid {FOREST};padding:22px;display:flex;flex-direction:column;gap:12px">'
            f'<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span style="font-family:{FONT_H};font-size:24px">{name}</span>{tag(sub, dark)}</div>'
            f'<ol style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:8px;font-size:17px;line-height:1.55">' + ''.join(f'<li>{t}</li>' for t in items) + '</ol></div>')

def help_cards():
    cards = [
        ('clean', 'Entretien', 'Un chiffon humide suffit', 'Essuyez délicatement la surface, sans frotter ni produit abrasif.'),
        ('humid', 'Pièces humides', 'Pas de douche ni de salle de bain très humide', 'Nos papiers peints ne sont pas prévus pour les pièces exposées à l\'eau en permanence.'),
        ('help', 'Besoin d\'aide', 'Écrivez-nous avec une photo, avant de poser', f'Un défaut, un doute sur le raccord ou sur votre mur ? <strong style="font-weight:600">{CONTACT}</strong> ou WhatsApp <strong style="font-weight:600">{WHATSAPP}</strong>.'),
    ]
    out = [f'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px">']
    for key, lab, title, body in cards:
        small = PICTOS[key].replace('width="52" height="52"', 'width="38" height="38"')
        out.append(f'<div class="card" style="background:{SURFACE};border:1px solid {SAND};border-top:3px solid {FOREST};padding:24px;display:flex;flex-direction:column;gap:12px">'
                   f'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><div style="{LABEL}">{lab}</div>{small}</div>'
                   f'<h3 style="margin:0;font-family:{FONT_H};font-weight:400;font-size:25px;line-height:1.2">{title}</h3>'
                   f'<p style="margin:0;font-size:17px;line-height:1.6">{body}</p></div>')
    out.append('</div>')
    return ''.join(out)

SIG_ONLY = {'Colle pour intissé', 'Rouleau à poils courts', 'Pinceau plat pour les angles', 'Éponge propre'}

# =========================== A. Notice complète ===============================
def guide_a():
    A = [HEAD.replace('{title}', 'Notice de pose MURELLE'), header()]
    A.append(f'<section style="{WRAP};padding-top:clamp(32px,5vw,60px);padding-bottom:clamp(36px,5vw,56px);border-top:1px solid {SAND};display:flex;flex-direction:column;gap:clamp(26px,4vw,40px)">'
             f'<div style="display:flex;flex-direction:column;gap:18px;max-width:820px"><div style="{LABEL}">Notice de pose · Signature et Adhésive</div>'
             f'<h1 style="margin:0;font-family:{FONT_H};font-weight:400;font-size:clamp(44px,6.2vw,78px);line-height:1;letter-spacing:-.025em;text-wrap:balance">Posez votre panorama, lé après lé</h1>'
             f'<p style="margin:0;font-size:clamp(19px,1.9vw,22px);line-height:1.55;max-width:640px">Huit étapes pour passer d\'un mur nu à un décor continu, avec ou sans colle selon votre gamme. Chaque lé porte un numéro : posez-les dans l\'ordre.</p></div>'
             f'<figure class="hero-fig" style="margin:0;border:1px solid {SAND}">{plan_svg(340, 250, show_wall=False)}'
             f'<figcaption style="background:{SURFACE};border-top:1px solid {SAND};padding:20px 24px;font-size:17px;line-height:1.5">'
             f'<strong style="font-weight:600">Exemple</strong> : un panoramique de 340 cm de large est livré en 7 lés numérotés. '
             f'<strong style="font-weight:600">Votre plan de pose personnalisé</strong>, envoyé par e-mail après votre commande, donne le nombre de lés et le point de départ exacts pour votre mur.</figcaption></figure>')
    A.append(f'<ol style="margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));border-top:1px solid {FOREST}">')
    for i, t in enumerate(["Les lés sont numérotés dans l'ordre de pose.", "Un lé à la fois : placez, lissez, contrôlez.", "Bord à bord, sans chevauchement."]):
        A.append(f'<li style="display:flex;gap:14px;align-items:baseline;padding:18px 18px 18px 0;border-bottom:1px solid {SAND}"><span style="font-family:{FONT_M};font-size:14px;color:{MUTED}">0{i + 1}</span>'
                 f'<span style="font-family:{FONT_H};font-size:clamp(21px,2.1vw,25px);line-height:1.25">{t}</span></li>')
    A.append('</ol></section>' + sep())

    # Avant de commencer
    A.append(f'<section style="{WRAP};padding-block:clamp(44px,5.6vw,72px);display:flex;flex-direction:column;gap:32px">'
             f'<div style="display:flex;flex-direction:column;gap:12px"><div style="{LABEL}">Avant de commencer</div><h2 style="{H2}">Quatre vérifications, cinq minutes</h2>'
             f'<p style="margin:0;font-size:19px;line-height:1.55;max-width:620px">À faire dès réception, avant de poser le premier lé. Un lé posé est difficile à remplacer.</p></div>'
             f'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px">')
    for key, title, text in [('count', 'Tous les lés sont présents', 'Leur nombre correspond à celui de votre plan de pose.'),
                             ('order', 'La numérotation se suit', 'Rangez-les du n°1 au dernier, sans numéro manquant.'),
                             ('motif', 'Le motif est le bon', 'Comparez motif, gamme et dimensions avec votre confirmation de commande.'),
                             ('space', 'L\'espace est prêt', 'Mur dégagé, sol protégé, matériel à portée de main.')]:
        A.append(f'<div class="pre-item" style="background:{SURFACE};border:1px solid {SAND};padding:24px;display:flex;flex-direction:column;gap:12px">'
                 f'<div style="width:68px;height:68px;border-radius:50%;background:{TAN};display:flex;align-items:center;justify-content:center">{PICTOS[key]}</div>'
                 f'<h3 style="margin:0;font-family:{FONT_H};font-weight:500;font-size:23px;line-height:1.2">{title}</h3><p style="margin:0;font-size:17px;line-height:1.55">{text}</p></div>')
    A.append('</div>')
    A.append(f'<div style="display:flex;flex-direction:column;gap:24px;padding-top:26px;border-top:1px solid {SAND}"><h3 style="margin:0;font-family:{FONT_H};font-weight:400;font-size:clamp(26px,2.8vw,32px)">Le matériel</h3><div class="mat-grid">')
    for ic, lab in zip(mat_icons, mat_labels):
        lab2 = 'Colle pour papier peint intissé' if lab == 'Colle pour intissé' else lab
        extra = f'<div>{tag("Signature")}</div>' if lab in SIG_ONLY else ''
        A.append(f'<div style="display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center"><div style="width:80px;height:80px;border-radius:50%;background:{TAN};display:flex;align-items:center;justify-content:center">{ic}</div>'
                 f'<div style="font-size:16px;line-height:1.4">{lab2}</div>{extra}</div>')
    A.append('</div></div>')
    # Selon votre gamme
    rows = [('Signature', 'Finition mate', 'Colle pour papier peint intissé', 'Le mur est encollé, le lé est posé sec', '24 à 48 h, fenêtres fermées'),
            ('Adhésive', 'Dos adhésif', 'Aucune', 'Retirez la protection au fur et à mesure, puis lissez', 'Aucun séchage')]
    A.append(f'<div style="display:flex;flex-direction:column;gap:14px;padding-top:26px;border-top:1px solid {SAND}">'
             f'<h3 style="margin:0;font-family:{FONT_H};font-weight:400;font-size:clamp(26px,2.8vw,32px)">Selon votre gamme</h3>'
             f'<p style="margin:0;font-size:17px;line-height:1.55;max-width:640px">Votre gamme figure sur votre confirmation de commande et sur votre plan de pose.</p>'
             f'<div class="tbl-box" style="border:1px solid {SAND};background:{SURFACE}"><table style="width:100%;min-width:620px;border-collapse:collapse;font-size:16px;line-height:1.45">'
             f'<thead><tr style="text-align:left">' + ''.join(f'<th scope="col" style="{LABEL};font-weight:500;padding:13px 16px;border-bottom:1px solid {FOREST}">{h}</th>' for h in ['Gamme', 'Colle', 'Méthode', 'Séchage']) + '</tr></thead><tbody>')
    for g, sub, colle, meth, sech in rows:
        A.append(f'<tr><th scope="row" style="text-align:left;padding:14px 16px;border-bottom:1px solid {SAND};font-weight:400"><span style="display:block;font-family:{FONT_H};font-size:21px">{g}</span><span style="font-family:{FONT_M};font-size:12px;color:{MUTED}">{sub}</span></th>'
                 + ''.join(f'<td style="padding:14px 16px;border-bottom:1px solid {SAND}">{v}</td>' for v in (colle, meth, sech)) + '</tr>')
    A.append('</tbody></table></div></div></section>' + sep())

    # Étapes
    A.append(f'<div style="{WRAP};padding-top:clamp(44px,5.6vw,68px)"><div style="{LABEL}">La pose</div><h2 style="{H2};margin-top:12px">Huit étapes</h2></div>')
    s = {int(n): (t, l, it) for n, t, l, it in steps}
    t, l, it = s[1]
    A.append(step_block('01', '08', t, l, it + ['Adhésive : sur une peinture neuve, attendez trois semaines avant de poser.'], step_svgs[0]))
    t, l, it = s[2]
    A.append(step_block('02', '08', t, l, it, step_svgs[1]))
    t, l, it = s[3]
    A.append(step_block('03', '08', 'Tracez l\'aplomb', l, it + ['Votre plan de pose indique à quelle distance du coin tracer cette ligne.'], step_svgs[2]))
    duo = (f'<div class="duo" style="margin-top:6px">'
           + gamme_card('Signature', 'avec colle', ['Préparez la colle pour intissé selon sa notice, sans grumeaux.',
                                                    'Au rouleau, encollez le mur sur la largeur d\'un lé, plus quelques centimètres ; au pinceau, les angles et le haut.',
                                                    'Posez le lé sec : haut contre le plafond, bord sur l\'aplomb.',
                                                    'Lissez à la raclette, du centre vers les bords, de haut en bas.'])
           + gamme_card('Adhésive', 'sans colle', ['Décollez les 20 premiers centimètres de la protection, en haut du lé.',
                                                   'Placez le haut contre le plafond, le bord sur l\'aplomb.',
                                                   'Tirez la protection vers le bas par tranches de 30 cm, en lissant à mesure.',
                                                   'Lissez du centre vers les bords pour chasser l\'air.'], dark=True)
           + '</div>')
    A.append(step_block('04', '08', 'Posez le lé n°1', 'Le premier lé donne l\'alignement de tout le panorama. La méthode dépend de votre gamme.',
                        ['Contrôlez l\'alignement sur toute la hauteur avant de passer au lé suivant.'], step_svgs[5], duo))
    A.append(step_block('05', '08', 'Posez les lés suivants', 'Suivez l\'ordre des numéros, un lé à la fois.',
                        ['Signature : encollez le mur, puis posez le lé. Adhésive : même geste qu\'au lé n°1.',
                         'Placez chaque lé bord à bord contre le précédent, sans chevauchement.',
                         'Vérifiez le raccord du motif avant de lisser.'], step_svgs[6]))
    A.append(step_block('06', '08', 'Angles, fenêtres et prises', 'Posez le lé entier par-dessus l\'obstacle, puis découpez.',
                        ['Prise ou interrupteur : coupez le courant et dévissez la plaque avant de poser. Incisez en croix, recoupez, revissez.',
                         'Fenêtre ou porte : faites une entaille en diagonale vers chaque coin, rabattez, puis recoupez au ras du cadre.',
                         'Angle rentrant : marouflez le lé dans l\'angle avec la raclette, sans le couper, puis continuez sur l\'autre mur.',
                         'Votre mur a une particularité ? Envoyez-nous une photo : nous l\'ajoutons à votre plan de pose.'], obstacles_svg()))
    A.append(step_block('07', '08', 'Recoupez le haut et le bas', 'Vos dimensions comprennent une marge de pose : le surplus se recoupe une fois le lé posé.',
                        ['Marquez le pli contre le plafond et au-dessus de la plinthe avec la raclette.',
                         'Coupez au cutter le long d\'une règle métal. Changez de lame souvent : une lame émoussée déchire le papier.'], trim_svg()))
    t, l, it = s[8]
    A.append(step_block('08', '08', t, l, ['Signature : essuyez les excès de colle avec une éponge propre et humide. Laissez sécher 24 à 48 h, fenêtres fermées et sans courant d\'air, puis aérez.',
                                         'Adhésive : repassez la raclette sur les joints. Aucun séchage : la pièce est prête.',
                                         'Un bord se soulève ? Repassez la raclette, puis écrivez-nous s\'il ne tient pas.'], step_svgs[7]))
    A.append(sep())
    A.append(f'<section style="{WRAP};padding-block:clamp(44px,5.6vw,72px);display:flex;flex-direction:column;gap:28px">'
             f'<div style="display:flex;flex-direction:column;gap:12px"><div style="{LABEL}">Après la pose</div><h2 style="{H2}">Bon à savoir</h2></div>{help_cards()}</section>')
    A.append(footer() + '</body></html>')
    return ''.join(A)

# =========================== B. Plan personnalisé =============================
def guide_b():
    n, widths = les(W_CM)
    wall_w, wall_h = W_CM - 2 * MARGE, H_CM - 2 * MARGE
    aplomb = LE_CM - MARGE
    B = [HEAD.replace('{title}', f'Plan de pose MURELLE – commande {CMD}'), header(f'Commande n°{CMD}')]
    B.append(f'<section style="{WRAP};padding-top:clamp(28px,4vw,48px);padding-bottom:28px;border-top:1px solid {SAND};display:flex;flex-direction:column;gap:22px">'
             f'<div style="{LABEL}">Plan de pose personnalisé · offert</div>'
             f'<h1 style="margin:0;font-family:{FONT_H};font-weight:400;font-size:clamp(40px,5.6vw,68px);line-height:1.02;letter-spacing:-.025em">Votre mur, lé par lé</h1>'
             f'<p style="margin:0;font-size:20px;line-height:1.55;max-width:680px">Ce plan est calculé pour votre commande : <strong style="font-weight:600">{MOTIF}</strong>, gamme <strong style="font-weight:600">{GAMME}</strong>, '
             f'{W_CM} × {H_CM} cm. Gardez-le à côté de vous pendant la pose.</p></section>')
    facts = [('Dimensions commandées', f'{W_CM} × {H_CM} cm', f'marge de pose comprise ({MARGE} cm de chaque côté)'),
             ('Votre mur', f'environ {wall_w} × {wall_h} cm', 'dimensions saisies moins la marge'),
             ('Nombre de lés', f'{n} lés', f'n°1 à {n - 1} : {LE_CM} cm · n°{n} : {widths[-1]} cm' if widths[-1] != LE_CM else f'{LE_CM} cm chacun'),
             ('Ligne d\'aplomb', f'à {aplomb} cm du coin gauche', 'le bord droit du lé n°1 tombe sur cette ligne')]
    B.append(f'<section style="{WRAP};display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;padding-bottom:28px">')
    for lab, big, small in facts:
        B.append(f'<div class="card" style="background:{SURFACE};border:1px solid {SAND};border-top:3px solid {FOREST};padding:20px;display:flex;flex-direction:column;gap:6px">'
                 f'<div style="{LABEL}">{lab}</div><div style="font-family:{FONT_H};font-size:30px;line-height:1.1">{big}</div><div style="font-size:15px;line-height:1.45;color:{MUTED}">{small}</div></div>')
    B.append('</section>')
    B.append(f'<section style="{WRAP};padding-bottom:28px"><figure class="hero-fig" style="margin:0;border:1px solid {SAND}">{plan_svg(W_CM, H_CM)}'
             f'<figcaption style="background:{SURFACE};border-top:1px solid {SAND};padding:16px 22px;font-size:16px;line-height:1.5">'
             f'Le cadre en pointillé montre votre mur. Le papier dépasse de {MARGE} cm tout autour : ce surplus se recoupe à la fin (étape 7 de la notice).</figcaption></figure></section>')
    # tableau des lés
    rows, x = [], 0
    for i, w in enumerate(widths):
        a, b = x - MARGE, x - MARGE + w
        rows.append((i + 1, w, max(a, -MARGE), b))
        x += w
    B.append(f'<section class="keep" style="{WRAP};padding-bottom:28px;display:flex;flex-direction:column;gap:14px">'
             f'<h2 style="{H2};font-size:clamp(28px,3vw,36px)">Ordre de pose</h2>'
             f'<div class="tbl-box" style="border:1px solid {SAND};background:{SURFACE}"><table style="width:100%;border-collapse:collapse;font-size:16px;line-height:1.45">'
             f'<thead><tr style="text-align:left">' + ''.join(f'<th scope="col" style="{LABEL};font-weight:500;padding:11px 14px;border-bottom:1px solid {FOREST}">{h}</th>' for h in ['Lé', 'Largeur', 'Position depuis le coin gauche', 'Coché']) + '</tr></thead><tbody>')
    for num, w, a, b in rows:
        pos = f'de −{MARGE} cm (dépasse dans l\'angle) à {b} cm' if num == 1 else (f'de {a} à {b} cm' + (f' (dépasse de {MARGE} cm dans l\'angle droit)' if num == n else ''))
        B.append(f'<tr><td style="padding:10px 14px;border-bottom:1px solid {SAND}"><span style="display:inline-flex;width:28px;height:28px;border-radius:50%;background:{FOREST};color:{CREAM};align-items:center;justify-content:center;font-weight:600;font-size:14px">{num}</span></td>'
                 f'<td style="padding:10px 14px;border-bottom:1px solid {SAND}">{w} cm</td><td style="padding:10px 14px;border-bottom:1px solid {SAND}">{pos}</td>'
                 f'<td style="padding:10px 14px;border-bottom:1px solid {SAND}"><span style="display:inline-block;width:18px;height:18px;border:1.5px solid {FOREST}"></span></td></tr>')
    B.append('</tbody></table></div></section>')
    if GAMME == 'Adhésive':
        steps_g = ['Mur propre, sec et lisse. Sur une peinture neuve, attendez trois semaines.',
                   f'Tracez l\'aplomb à {aplomb} cm du coin gauche.',
                   'Lé n°1 : décollez 20 cm de protection, collez le haut contre le plafond, bord droit sur l\'aplomb ; tirez la protection par tranches de 30 cm en lissant.',
                   f'Lés n°2 à {n} : bord à bord, raccord du motif vérifié avant de lisser.',
                   'Recoupez au plafond et à la plinthe, au cutter le long d\'une règle métal.']
    else:
        steps_g = ['Mur propre, sec et lisse ; sous-couche si le mur est poreux.',
                   f'Tracez l\'aplomb à {aplomb} cm du coin gauche.',
                   'Lé n°1 : encollez le mur sur 55 cm de large, posez le lé sec, haut contre le plafond, bord droit sur l\'aplomb ; lissez.',
                   f'Lés n°2 à {n} : encollez, posez bord à bord, vérifiez le raccord, lissez.',
                   'Recoupez au plafond et à la plinthe, essuyez la colle à l\'éponge, laissez sécher 24 à 48 h.']
    B.append(f'<section class="keep" style="{WRAP};padding-bottom:36px;display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:20px">'
             + gamme_card(f'Votre pose en 5 gestes', GAMME, steps_g, dark=(GAMME == 'Adhésive')) +
             f'<div class="card" style="background:{FOREST};color:{CREAM};padding:24px;display:flex;flex-direction:column;gap:12px">'
             f'<div style="font-family:{FONT_M};font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.8">Particularités de votre mur</div>'
             f'<div style="font-family:{FONT_H};font-size:26px;line-height:1.2">Aucune signalée pour l\'instant</div>'
             f'<p style="margin:0;font-size:17px;line-height:1.6">Une fenêtre, une prise, un angle ? Envoyez-nous une photo de votre mur sur WhatsApp ({WHATSAPP}) ou à {CONTACT} : nous complétons ce plan avant votre pose.</p>'
             f'<p style="margin:0;font-size:15px;line-height:1.5;opacity:.85">Notice complète illustrée : murelle.fr/pages/guide-de-pose</p></div></section>')
    B.append(footer() + '</body></html>')
    return ''.join(B)

# =========================== C. Guide express =================================
def guide_c():
    C = [HEAD.replace('{title}', 'Guide express MURELLE').replace('<body>', '<body class="express">'), header('Guide express · à garder dans le colis')]
    C.append(f'<section style="{WRAP};padding-top:26px;padding-bottom:18px;border-top:1px solid {SAND};display:flex;flex-wrap:wrap;gap:20px;align-items:flex-end;justify-content:space-between">'
             f'<div style="display:flex;flex-direction:column;gap:10px;max-width:640px"><div style="{LABEL}">Signature et Adhésive</div>'
             f'<h1 style="margin:0;font-family:{FONT_H};font-weight:400;font-size:clamp(38px,5vw,56px);line-height:1.02;letter-spacing:-.02em">Six gestes, un mur transformé</h1></div>'
             f'<div style="font-size:16px;line-height:1.5;max-width:340px">Le détail de chaque étape est dans la notice complète et dans votre plan de pose personnalisé.</div></section>')
    cards = [
        ('01', 'Vérifiez', 'Comptez vos lés, rangez-les par numéro, contrôlez le motif. Un défaut ? Photo et message avant de poser.', step_svgs[1]),
        ('02', 'Préparez le mur', 'Propre, sec, lisse. Sous-couche si le mur est poreux. Adhésive : peinture de plus de trois semaines.', step_svgs[0]),
        ('03', 'Tracez l\'aplomb', 'Au niveau, une ligne verticale à la distance indiquée sur votre plan de pose.', step_svgs[2]),
        ('04', 'Posez le lé n°1', 'Signature : encollez le mur, posez le lé sec. Adhésive : retirez la protection au fur et à mesure.', step_svgs[5]),
        ('05', 'Continuez dans l\'ordre', 'Bord à bord, sans chevauchement. Vérifiez le raccord avant de lisser.', step_svgs[6]),
        ('06', 'Recoupez et finissez', 'Cutter et règle au plafond et à la plinthe. Signature : éponge, puis 24 à 48 h de séchage.', trim_svg()),
    ]
    C.append(f'<section style="{WRAP};display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding-bottom:22px" class="grid3">')
    for num, title, text, svg in cards:
        C.append(f'<div class="card" style="background:{SURFACE};border:1px solid {SAND};display:flex;flex-direction:column">'
                 f'<div style="border-bottom:1px solid {SAND}">{svg}</div><div style="padding:16px 18px;display:flex;flex-direction:column;gap:8px">'
                 f'<div style="display:flex;gap:10px;align-items:baseline"><span style="font-family:{FONT_H};font-size:34px;line-height:1">{num}</span><span style="font-family:{FONT_H};font-size:23px;line-height:1.15">{title}</span></div>'
                 f'<p style="margin:0;font-size:15.5px;line-height:1.5">{text}</p></div></div>')
    C.append('</section><style>@media (max-width:760px){.grid3{grid-template-columns:1fr !important}}</style>')
    C.append(f'<section style="{WRAP};padding-bottom:30px"><div style="background:{FOREST};color:{CREAM};padding:20px 24px;display:flex;flex-wrap:wrap;gap:12px 28px;align-items:center;justify-content:space-between">'
             f'<div style="font-family:{FONT_H};font-size:24px">Un doute ? Écrivez-nous avant de poser.</div>'
             f'<div style="font-size:16px;line-height:1.5">{CONTACT} · WhatsApp {WHATSAPP}</div></div></section>')
    C.append(footer() + '</body></html>')
    return ''.join(C)

for name, fn in [('A_notice-complete.html', guide_a), ('B_plan-personnalise.html', guide_b), ('C_guide-express.html', guide_c)]:
    html = fn()
    assert '[À CONFIRMER]' not in html and 'Prestige' not in html and 'Essentielle' not in html, name
    open(os.path.join(OUTDIR, name), 'w', encoding='utf-8').write(html)
    print('ok', name, len(html))
