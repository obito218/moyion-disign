"""Page « Guide de pose » de murelle.fr : guide express + plan de pose personnalisé offert.

Produit le bloc HTML (CSS préfixé .mgp) à placer dans une section du thème.
Usage : python3 build_page_guide.py SORTIE.html URL_PHOTO URL_APERCU_PLAN
Volontairement sans largeur de lé ni nombre de lés : ces données viennent du plan personnalisé,
tant que l'atelier ne les a pas confirmées.
"""
import os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT, PHOTO, APERCU = sys.argv[1], sys.argv[2], sys.argv[3]

# Reprend les illustrations de build_guides.py (sans générer ses fichiers)
_code = open(os.path.join(HERE, 'build_guides.py'), encoding='utf-8').read().split('\nfor name, fn in')[0]
import tempfile
_argv = sys.argv
sys.argv = ['build_guides.py', tempfile.mkdtemp()]
_g = {'__file__': os.path.join(HERE, 'build_guides.py')}
exec(_code, _g)
sys.argv = _argv
step_svgs, trim_svg = _g['step_svgs'], _g['trim_svg']
WHATSAPP = _g['WHATSAPP']; CONTACT = _g['CONTACT']
WA_LINK = 'https://wa.me/33757834124'

CSS = '''
.mgp{--f:#343C32;--c:#F4EFE5;--s:#FAF7F1;--sand:#DCCFBA;--sage:#A0B292;--mut:#545C51;color:var(--f);font-family:Montserrat,sans-serif}
.mgp *{box-sizing:border-box}
.mgp-wrap{max-width:1180px;margin:0 auto;padding-inline:clamp(16px,4vw,40px)}
.mgp h1,.mgp h2,.mgp h3{font-family:"Playfair Display",serif;font-weight:400;margin:0;letter-spacing:-.01em}
.mgp p{margin:0}
.mgp-label{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--mut);font-weight:500}
.mgp-hero{display:grid;grid-template-columns:1.05fr 1fr;gap:clamp(24px,4vw,56px);align-items:center;padding-block:clamp(28px,5vw,64px)}
.mgp-hero img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:14px;display:block}
.mgp-hero h1{font-size:clamp(32px,4.4vw,52px);line-height:1.08;margin-block:12px 16px}
.mgp-lead{font-size:16px;line-height:1.65;max-width:520px}
.mgp-pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
.mgp-pill{display:inline-flex;align-items:center;gap:8px;background:var(--s);border:1px solid var(--sand);border-radius:999px;padding:8px 14px;font-size:13.5px;font-weight:500}
.mgp-pill svg{flex:none}
.mgp-band{background:var(--f);color:var(--c);padding-block:clamp(36px,6vw,72px)}
.mgp-band .mgp-label{color:var(--sage)}
.mgp-plan{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,4vw,56px);align-items:center}
.mgp-plan h2{font-size:clamp(28px,3.6vw,42px);line-height:1.12;margin-block:10px 14px}
.mgp-plan ol{list-style:none;padding:0;margin:22px 0 0;display:grid;gap:16px}
.mgp-plan li{display:grid;grid-template-columns:40px 1fr;gap:14px;align-items:start}
.mgp-num{width:40px;height:40px;border-radius:50%;background:var(--c);color:var(--f);display:grid;place-items:center;font-family:"Playfair Display",serif;font-size:19px}
.mgp-plan li b{display:block;font-size:16px;margin-bottom:3px}
.mgp-plan li span{font-size:14.5px;line-height:1.55;opacity:.9}
.mgp-plan img{width:100%;border-radius:12px;display:block;background:var(--c)}
.mgp-note{font-size:13px;opacity:.75;margin-top:22px;padding-top:16px;border-top:1px solid rgba(244,239,229,.2);line-height:1.5}
.mgp-sec{padding-block:clamp(36px,6vw,72px)}
.mgp-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px 24px;margin-bottom:26px}
.mgp-head h2{font-size:clamp(28px,3.6vw,42px);line-height:1.12;margin-top:8px}
.mgp-head p{max-width:380px;font-size:14.5px;line-height:1.6}
.mgp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.mgp-card{background:var(--s);border:1px solid var(--sand);border-radius:14px;overflow:hidden;display:flex;flex-direction:column}
.mgp-card .ill{border-bottom:1px solid var(--sand);background:#EFE7D8}
.mgp-card .ill svg{display:block;width:100%;height:auto}
.mgp-card .txt{padding:16px 18px 20px;display:grid;gap:8px}
.mgp-card h3{font-size:21px;line-height:1.2;display:flex;gap:10px;align-items:baseline}
.mgp-card h3 small{font-size:28px;line-height:1}
.mgp-card p{font-size:14.5px;line-height:1.6}
.mgp-duo{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.mgp-duo .mgp-card{padding:22px 24px;gap:10px}
.mgp-duo h3{font-size:24px}
.mgp-tag{font-size:11px;letter-spacing:.1em;text-transform:uppercase;border-radius:999px;padding:4px 10px;font-family:Montserrat,sans-serif;font-weight:600;background:#E9DFCB}
.mgp-tag.d{background:var(--f);color:var(--c)}
.mgp-duo ul{margin:6px 0 0;padding-left:18px;display:grid;gap:6px;font-size:14.5px;line-height:1.55}
.mgp-mat{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.mgp-mat span{border:1px solid var(--sand);border-radius:999px;padding:8px 14px;font-size:14px;background:var(--s)}
.mgp-cta{background:var(--s);border:1px solid var(--sand);border-radius:16px;padding:clamp(22px,4vw,36px);display:flex;flex-wrap:wrap;gap:18px 32px;align-items:center;justify-content:space-between}
.mgp-cta h2{font-size:clamp(24px,3vw,32px)}
.mgp-cta p{font-size:14.5px;line-height:1.6;margin-top:6px;max-width:520px}
.mgp-btn{display:inline-flex;align-items:center;gap:10px;background:var(--f);color:var(--c) !important;text-decoration:none;border-radius:999px;padding:14px 24px;font-weight:600;font-size:14.5px;letter-spacing:.02em;white-space:nowrap}
@media (max-width:860px){
  .mgp-hero,.mgp-plan,.mgp-duo{grid-template-columns:1fr}
  .mgp-hero img{order:-1}
  .mgp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:560px){
  .mgp-grid{grid-template-columns:1fr}
  .mgp-card{flex-direction:row;align-items:stretch}
  .mgp-card .ill{flex:0 0 38%;border-bottom:0;border-right:1px solid var(--sand);display:flex;align-items:center}
  .mgp-card .txt{padding:12px 14px}
  .mgp-card h3{font-size:18px}.mgp-card h3 small{font-size:22px}
  .mgp-card p{font-size:13.5px;line-height:1.5}
  .mgp-duo .mgp-card{flex-direction:column}
  .mgp-btn{width:100%;justify-content:center}
}
'''

CHECK = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="#A0B292"/><path d="M4.5 8.2l2.3 2.2 4.7-4.8" fill="none" stroke="#343C32" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
WA_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>'

STEPS = [
    ('01', 'Vérifiez', 'Déballez, comptez vos lés et contrôlez le motif. Un défaut ? Envoyez-nous une photo avant de poser.', step_svgs[1]),
    ('02', 'Préparez le mur', 'Propre, sec et lisse. Rebouchez les trous, poncez, sous-couche si le mur est poreux.', step_svgs[0]),
    ('03', "Tracez l'aplomb", 'Au niveau, une ligne verticale à l\'endroit indiqué sur votre plan de pose : c\'est votre repère de départ.', step_svgs[2]),
    ('04', 'Posez le premier lé', 'Haut contre le plafond, bord sur la ligne. Lissez du centre vers les bords pour chasser l\'air.', step_svgs[5]),
    ('05', "Continuez dans l'ordre", 'Lé après lé, dans l\'ordre du plan. Vérifiez le raccord du motif avant de lisser.', step_svgs[6]),
    ('06', 'Recoupez et admirez', 'Au cutter et à la règle, au plafond et à la plinthe. Lame neuve pour une coupe nette.', trim_svg()),
]

H = [f'<style>{CSS}</style><div class="mgp">']
H.append(f'''<section class="mgp-wrap mgp-hero">
<div><div class="mgp-label">Guide de pose</div>
<h1>Posez votre panoramique en 6 gestes</h1>
<p class="mgp-lead">Pas besoin d'être un professionnel : un mur propre, un niveau, un cutter et une raclette suffisent. Et après votre commande, nous vous envoyons un plan de pose fait pour votre mur.</p>
<div class="mgp-pills"><span class="mgp-pill">{CHECK}Plan de pose personnalisé offert</span><span class="mgp-pill">{CHECK}Aide sur WhatsApp</span><span class="mgp-pill">{CHECK}Signature et Adhésive</span></div></div>
<img src="{PHOTO}" alt="Salon avec le papier peint panoramique Éden posé sur le mur du canapé" loading="eager" width="1500" height="1000">
</section>''')
H.append(f'''<section class="mgp-band"><div class="mgp-wrap mgp-plan">
<div><div class="mgp-label">Offert avec votre commande</div>
<h2>Votre plan de pose personnalisé, sous 24 h</h2>
<p class="mgp-lead">Chaque mur est différent. Envoyez-nous une photo du vôtre : nous préparons un plan lé par lé, calculé pour vos dimensions.</p>
<ol>
<li><span class="mgp-num">1</span><div><b>Vous commandez</b><span>Vos dimensions sont déjà dans votre commande.</span></div></li>
<li><span class="mgp-num">2</span><div><b>Vous nous envoyez une photo de votre mur</b><span>Sur WhatsApp au {WHATSAPP} ou en répondant à l'e-mail de confirmation. Montrez les prises, fenêtres et angles.</span></div></li>
<li><span class="mgp-num">3</span><div><b>Sous 24 h, vous recevez votre plan</b><span>Ordre de pose, ligne de départ, découpes autour des prises et des fenêtres : tout est prévu pour votre mur.</span></div></li>
</ol>
<p class="mgp-note">Sans photo, le plan est établi à partir des dimensions de votre commande.</p></div>
<figure style="margin:0"><img src="{APERCU}" alt="Exemple de plan de pose personnalisé : dimensions du mur, nombre de lés et ordre de pose" loading="lazy"><figcaption class="mgp-note" style="border:0;padding:0;margin-top:10px">Exemple de plan pour un mur de 310 × 260 cm.</figcaption></figure>
</div></section>''')
H.append('<section class="mgp-wrap mgp-sec"><div class="mgp-head"><div><div class="mgp-label">La pose, étape par étape</div><h2>Six gestes, un mur transformé</h2></div>'
         '<p>Comptez une demi-journée pour un mur de salon. À deux, c\'est plus confortable pour les lés les plus hauts.</p></div><div class="mgp-grid">')
for num, title, text, svg in STEPS:
    H.append(f'<div class="mgp-card"><div class="ill">{svg}</div><div class="txt"><h3><small>{num}</small>{title}</h3><p>{text}</p></div></div>')
H.append('</div></section>')
H.append(f'''<section class="mgp-wrap" style="padding-bottom:clamp(36px,6vw,72px)"><div class="mgp-head"><div><div class="mgp-label">Selon votre gamme</div><h2>Avec ou sans colle</h2></div></div>
<div class="mgp-duo">
<div class="mgp-card"><h3>Signature <span class="mgp-tag">Avec colle</span></h3><ul>
<li>Encollez le mur (et non le papier) sur la largeur d'un lé.</li><li>Posez le lé sec, lissez à la raclette.</li><li>Essuyez la colle en trop à l'éponge humide.</li><li>Séchage : 24 à 48 h.</li></ul></div>
<div class="mgp-card"><h3>Adhésive <span class="mgp-tag d">Sans colle</span></h3><ul>
<li>Décollez le haut de la protection, positionnez sur la ligne.</li><li>Retirez la protection au fur et à mesure en lissant.</li><li>Sur peinture neuve, attendez trois semaines.</li><li>Aucun séchage : la pièce est prête tout de suite.</li></ul></div>
</div>
<div style="margin-top:28px"><div class="mgp-label">Le matériel</div><div class="mgp-mat"><span>Niveau ou fil à plomb</span><span>Crayon</span><span>Mètre</span><span>Cutter à lame neuve</span><span>Règle métallique</span><span>Raclette de tapissier</span><span>Escabeau</span><span>Signature : colle pour intissé, rouleau, pinceau, éponge</span></div></div>
</section>''')
H.append(f'''<section class="mgp-wrap" style="padding-bottom:clamp(40px,7vw,80px)"><div class="mgp-cta">
<div><h2>Une question pendant la pose&nbsp;?</h2><p>Écrivez-nous sur WhatsApp avec une photo : nous vous répondons pour débloquer la situation. Ou par e-mail à {CONTACT}.</p></div>
<a class="mgp-btn" href="{WA_LINK}" target="_blank" rel="noopener">{WA_ICON}Nous écrire sur WhatsApp</a></div></section>''')
H.append('</div>')
html = ''.join(H)
for bad in ('50 cm', '[À CONFIRMER]', 'Prestige', 'Essentielle'):
    assert bad not in html, bad
open(OUT, 'w', encoding='utf-8').write(html)
print('ok', OUT, len(html))
