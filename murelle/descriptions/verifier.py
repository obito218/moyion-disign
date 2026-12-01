import os, re, sys, collections
from html.parser import HTMLParser
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from generer import MOTIFS, html
ACTIFS = {"elegance-botanique","ondes-noires","ondes-terracotta","ondes-sauge","brume-dautrefois","jardin-des-brumes","jungle-nocturne","lecho-des-forets","elegance-des-brumes","clairiere-dautomne","lecho-des-bois","eden","composition"}
COLLECTIONS = {"foret-et-sous-bois","tropical-et-jungle","design-et-inspiration"}
BANNIS = [r"\bélégant", r"\braffin", r"\bunique", r"\bintemporel", r"\bsublim", r"\boptimal", r"\bexpérience", "!", r"ce n'est pas", r"n'est pas un", r"pas seulement", r"plus qu'un"]
COMMUN = ("est imprimé à la commande", "Finition mate, notre recommandation", "Dos adhésif ; se pose sans colle", "ni repris ni échangé")
class P(HTMLParser):
    def __init__(s): super().__init__(); s.stack=[]; s.err=[]; s.tags=collections.Counter(); s.text=[]
    def handle_starttag(s,t,a): s.tags[t]+=1; s.stack.append(t)
    def handle_endtag(s,t):
        if not s.stack or s.stack[-1]!=t: s.err.append(f"fermeture {t} inattendue (pile {s.stack[-3:]})")
        else: s.stack.pop()
    def handle_data(s,d): s.text.append(d)
def texte(h): p=P(); p.feed(h); return p
phrases = collections.defaultdict(list); ok = True; sigs = collections.Counter()
for m in MOTIFS:
    h = html(m); p = texte(h); t = " ".join("".join(p.text).split())
    pb = []
    if p.err or p.stack: pb.append(f"HTML : {p.err or p.stack}")
    if p.tags["h2"] != 2 or p.tags["h3"] != 3 or p.tags["h4"] != 3: pb.append(f"structure h2/h3/h4 = {p.tags['h2']}/{p.tags['h3']}/{p.tags['h4']}")
    if p.tags["strong"] > 4: pb.append(f"{p.tags['strong']} <strong>")
    if "papier peint panoramique" not in t.lower(): pb.append("mot-clé absent")
    if m["nom"] not in t: pb.append("nom absent")
    if not (2 <= len(m["pieces"]) <= 5): pb.append("pièces")
    for b in BANNIS:
        for x in re.findall(b, t, flags=re.I):
            if not re.search(r"élégance", x, re.I): pb.append(f"mot banni « {x} »")
    for href in re.findall(r'href="([^"]+)"', h):
        k, _, hd = href.strip("/").partition("/")
        if not ((k == "products" and hd in ACTIFS and hd != m["handle"]) or (k == "collections" and hd in COLLECTIONS)): pb.append(f"lien {href}")
    for s in re.split(r"(?<=[.?:;])\s+", t):
        s = s.strip()
        if len(s) > 25 and not any(c in s for c in COMMUN) and m["nom"] not in s: phrases[s.lower()].append(m["handle"])
    sigs[m["signature"]] += 1
    mots = len(t.split())
    print(f"{'OK  ' if not pb else 'FAIL'} {m['handle']:22} {mots} mots, pièces : {', '.join(m['pieces'])}", "| " + " ; ".join(pb) if pb else "")
    ok &= not pb
dup = {s: hs for s, hs in phrases.items() if len(set(hs)) > 1}
print("phrases répétées entre motifs :", len(dup))
for s, hs in list(dup.items())[:15]: print("  -", s[:110], "→", sorted(set(hs)))
print("signatures en double :", [s for s, n in sigs.items() if n > 1])
print("titres en double :", [t for t, n in collections.Counter(m['titre'] for m in MOTIFS).items() if n > 1], [t for t, n in collections.Counter(m['titre_vie'] for m in MOTIFS).items() if n > 1])
print("détails en double :", [t for t, n in collections.Counter(d[0] for m in MOTIFS for d in m['details']).items() if n > 1])
