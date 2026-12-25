"""Simulation client MURELLE : modèle validé le 25/12/2026 (Jardin des Brumes, salon avec canapé).

Modèle à copier dans le scratchpad puis à adapter : tout ce qui dépend de la photo est marqué « À ADAPTER »
(coins du mur, bords mesurés, polygones des objets). Le reste est la méthode, à garder telle quelle.
La photo du client ne va jamais dans le dépôt.

Usage : python3 -I simulation_client_modele.py <dossier> <motif> <sortie.png>
  <dossier>/work/piece2.png = photo du client, agrandie x2 si elle est petite.
"""
import cv2, numpy as np, sys
D=sys.argv[1]; MOTIF=sys.argv[2]; SORTIE=sys.argv[3]
p=cv2.imread(D+'/work/piece2.png'); H,W=p.shape[:2]
motif=cv2.imread(MOTIF)                     # jamais modifié : mise à l'échelle uniforme, recadrage centré, projection
pf=p.astype(np.float32)
lab=cv2.cvtColor(p,cv2.COLOR_BGR2LAB).astype(np.float32); L=lab[...,0]/2.55; a=lab[...,1]-128
g=cv2.cvtColor(p,cv2.COLOR_BGR2GRAY).astype(np.float32)

# ---- À ADAPTER — géométrie : coins du mur (HG, HD, BD, BG) et dimensions estimées
coins=np.float32([(440,53),(997,152),(997,642),(492,774)])
mw,mh=290,250
lt=1400; ht=round(lt*mh/mw)
s=max(lt/motif.shape[1],ht/motif.shape[0]); r=cv2.resize(motif,None,fx=s,fy=s,interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC)
x0=(r.shape[1]-lt)//2; y0=(r.shape[0]-ht)//2; toile=r[y0:y0+ht,x0:x0+lt]
print('échelle motif',round(s,3),'| part de la largeur du motif visible',round(lt/r.shape[1],2))
M=cv2.getPerspectiveTransform(np.float32([[0,0],[lt,0],[lt,ht],[0,ht]]),coins)
mur=cv2.warpPerspective(toile,M,(W,H),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)

# ---- À ADAPTER — zone du mur, anticrénelée x4 : plafond (droite mesurée), boiserie à gauche (relevé), angle à droite
S4=4; xs=np.arange(W*S4)/S4; Y=np.arange(H*S4)[:,None]/S4; X=xs[None,:]
plaf=53+0.178*(xs-440)
gauche=np.interp(Y,[53,200,380,500,600,700,768],[440,448.5,461.5,473,481,487,491.5])
zone=((Y>=plaf[None,:]+0.5)&(X>=gauche+0.5)&(X<=996.5)).astype(np.float32)
zone=cv2.resize(zone,(W,H),interpolation=cv2.INTER_AREA)

# ---- À ADAPTER — objets devant le mur (polygones relevés au zoom, puis décision par couleur dans une bande de 9 px)
occ=np.zeros((H,W),np.float32)
sofa=np.array([(553,540),(558,527),(570,520),(600,514),(680,497),(750,483),(760,477),(772,474),(840,461),(900,454),(936,454),(950,463),(956,480),(957,537),(1030,543),(1030,790),(553,790)],np.int32)
poly=np.zeros((H,W),np.uint8); cv2.fillPoly(poly,[sofa],255)
k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(19,19))
inner=cv2.erode(poly,k)>0; outer=cv2.dilate(poly,k)>0; band=outer&~inner
# mur local (hors objets) pour comparer
valid=(~outer).astype(np.float32)*(zone>0.99)
def nblur(img,v,sig):
    return cv2.GaussianBlur(img*v,(0,0),sig)/np.maximum(cv2.GaussianBlur(v,(0,0),sig),1e-3)
wa=nblur(a,valid,25); wL=nblur(L,valid,25)
rouge=np.clip((a-wa-3.0)/4.0,0,1)                       # cuir bordeaux : nettement plus rouge que le mur
sombre=np.clip((wL-L-10)/10,0,1)*(wL>50)                 # plis sombres, seulement là où le mur est clair
m_sofa=np.where(inner,1.0,np.where(band,np.maximum(rouge,sombre),0.0)).astype(np.float32)
occ=np.maximum(occ,m_sofa)
# plante : feuilles et pot, plus sombres que le mur dans leur cadre
box=np.zeros((H,W),bool); box[425:560,925:1000]=True
ferm=cv2.morphologyEx(g,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(41,41)))
m_pl=np.clip((ferm-g-7)/14,0,1)*box
occ=np.maximum(occ,m_pl.astype(np.float32))
# table d'appoint, câble et accoudoir en bas à gauche
t=np.zeros((H,W),np.uint8); cv2.ellipse(t,(577,768),(96,50),0,0,360,255,-1)
cv2.fillPoly(t,[np.array([(430,726),(470,731),(497,748),(503,768),(430,768)],np.int32)],255)
tb=cv2.dilate(t,np.ones((7,7),np.uint8))>0
clair=np.clip((L-nblur(L,valid*(~tb),18)-6)/8,0,1)
bas=np.zeros((H,W),bool); bas[680:768,470:700]=True
m_t=np.maximum((cv2.erode(t,np.ones((5,5),np.uint8))>0).astype(np.float32), clair*bas)
occ=np.maximum(occ,m_t.astype(np.float32))
occ=cv2.GaussianBlur(occ,(0,0),0.7)
alpha=zone*(1-occ)

# ---- lumière réelle de la pièce, lue sur le mur d'origine (mur uni : toute variation est de la lumière)
vm=((occ<0.05)&(zone>0.99)).astype(np.float32)
vm=cv2.erode(vm,np.ones((5,5),np.uint8))
fine=np.dstack([nblur(pf[...,c],vm,3.0) for c in range(3)])
large=np.dstack([nblur(pf[...,c],vm,30.0) for c in range(3)])
poids=np.clip(cv2.GaussianBlur(vm,(0,0),3.0)/0.6,0,1)[...,None]      # là où le mur est caché, on prend la lumière large
lum=fine*poids+large*(1-poids)
gl=lum.mean(2,keepdims=True)
light=(gl*0.7+lum*0.3)/204.0
print('lumière sur le mur : min',round(float(light[alpha>0.9].min()),2),'max',round(float(light[alpha>0.9].max()),2))
mur=mur*np.clip(light,0,1.0)
mur=cv2.GaussianBlur(mur,(0,0),1.1)                        # même netteté que la photo
mur+=np.random.default_rng(3).normal(0,1.6,mur.shape).astype(np.float32)
out=pf*(1-alpha[...,None])+mur*alpha[...,None]
out=np.clip(np.rint(out),0,255).astype(np.uint8)
bad=(light.mean(2)<0.08)&(alpha>0.9); ys,xs_=np.nonzero(bad); print('zones noires',bad.sum(), (xs_.min(),xs_.max(),ys.min(),ys.max()) if bad.sum() else '')
cv2.imwrite(SORTIE,out)
cv2.imwrite(D+'/work/alpha.png',(alpha*255).astype(np.uint8))
# ---- contrôle de fidélité : motif projeté puis redressé = motif attendu
Minv=cv2.getPerspectiveTransform(coins,np.float32([[0,0],[lt,0],[lt,ht],[0,ht]]))
red=cv2.warpPerspective(cv2.warpPerspective(toile,M,(W+60,H+60),flags=cv2.INTER_AREA),Minv,(lt,ht))
ga=cv2.cvtColor(toile,cv2.COLOR_BGR2GRAY)[80:-80,120:-120].astype(float); gb=cv2.cvtColor(red,cv2.COLOR_BGR2GRAY)[80:-80,120:-120].astype(float)
ga-=ga.mean(); gb-=gb.mean(); print('fidélité géométrique', round((ga*gb).sum()/np.sqrt((ga*ga).sum()*(gb*gb).sum()),3))
print('pixels hors mur modifiés', int((np.abs(out.astype(int)-p.astype(int)).sum(2)[alpha<0.001]>0).sum()))

# ---- livrable : recadrage, puis bandeau vert forêt sous l'image (jamais sur la photo)
def livrable(rendu_bgr, sortie_jpg, nom_motif, recadrage=None):
    from PIL import Image, ImageDraw, ImageFont
    img=cv2.cvtColor(rendu_bgr,cv2.COLOR_BGR2RGB)
    if recadrage: x0,y0,x1,y1=recadrage; img=img[y0:y1,x0:x1]
    Wl,Hl=img.shape[1],img.shape[0]; h=max(60,round(Hl*0.1)); vert=(47,61,50); creme=(244,239,230)
    f1=ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf',round(h*0.4))
    f2=ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf',round(h*0.28))
    c=Image.new('RGB',(Wl,Hl+h),vert); c.paste(Image.fromarray(img),(0,0)); d=ImageDraw.Draw(c)
    d.text((26,Hl+h//2),'M U R E L L E',font=f1,fill=creme,anchor='lm')
    d.text((Wl-26,Hl+h//2),nom_motif+' · simulation indicative sur votre mur',font=f2,fill=creme,anchor='rm')
    c.save(sortie_jpg,quality=93,subsampling=0)
# Exemple : livrable(out, D+'/livrable/MURELLE-simulation-jardin-des-brumes.jpg', 'Jardin des Brumes', (8,36,W-8,H))
