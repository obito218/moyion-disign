import json, sys, re, os
d = json.load(open(sys.argv[1]))
norm = lambda s: re.sub(r'>\s+<', '><', s.strip())
for n in d['data']['products']['nodes']:
    f = f"2026-12-01/{n['handle']}.html"
    if not os.path.exists(f):
        print(f"{'—':4} {n['handle']:44} (pas de nouvelle description prévue)"); continue
    attendu, enligne = norm(open(f, encoding='utf-8').read()), norm(n['descriptionHtml'])
    if attendu == enligne: print(f"OK   {n['handle']}")
    elif 'class="m-desc"' not in enligne: print(f"…    {n['handle']:44} ancienne description (pas encore envoyée)")
    else:
        i = next((k for k in range(min(len(attendu), len(enligne))) if attendu[k] != enligne[k]), min(len(attendu), len(enligne)))
        print(f"DIFF {n['handle']} à {i} :\n  attendu : …{attendu[max(0,i-60):i+60]}\n  en ligne: …{enligne[max(0,i-60):i+60]}")
