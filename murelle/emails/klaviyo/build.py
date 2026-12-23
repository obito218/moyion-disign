"""Génère les 6 modèles d'e-mails Klaviyo MURELLE (HTML compatible clients mail).

Sortie :
  templates/*.html  -> à coller dans Klaviyo (éditeur « HTML personnalisé »)
  preview/*.html    -> mêmes e-mails avec des données d'exemple, pour contrôle visuel

Lancer : python3 build.py
"""
from pathlib import Path
import re

ROOT = Path(__file__).parent
CDN = "https://cdn.shopify.com/s/files/1/0997/5863/7396/files/"
LOGO = CDN + "MURELLE_logo_horizontal.png?v=1795368802"
IMG = {
    "01": CDN + "murelle-email-01-bienvenue.jpg?v=1796331993",
    "02": CDN + "murelle-email-02-panier-rappel-1.jpg?v=1796331993",
    "03": CDN + "murelle-email-03-panier-rappel-2.jpg?v=1796331993",
    "04": CDN + "murelle-email-04-panier-rappel-3.jpg?v=1796331993",
    "05": CDN + "murelle-email-05-commande-preparation.jpg?v=1796331993",
    "06": CDN + "murelle-email-06-livraison-suivi.jpg?v=1796331994",
}
SITE = "https://murelle.fr"

# Palette du DESIGN.md du thème
CREME, IVOIRE, SABLE, BEIGE = "#F4EFE5", "#FAF7F1", "#DCCFBA", "#EEE6D7"
FORET, FILET, TAUPE = "#343C32", "#E2D9C8", "#6B6357"
SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif"
SANS = "Montserrat, 'Helvetica Neue', Arial, sans-serif"

GREETING = '{% if person.first_name %}Bonjour {{ person.first_name }},{% else %}Bonjour,{% endif %}'


def button(label, href):
    return f'''<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 0 0;">
  <tr><td bgcolor="{FORET}" style="border-radius:2px;">
    <a href="{href}" target="_blank" style="display:inline-block;padding:16px 30px;font-family:{SANS};font-size:13px;font-weight:600;letter-spacing:0.08em;color:{IVOIRE};text-decoration:none;border-radius:2px;">{label}</a>
  </td></tr>
</table>'''


def paragraphs(items):
    return "".join(
        f'<p style="margin:0 0 16px 0;font-family:{SANS};font-size:15px;line-height:1.65;color:{FORET};">{t}</p>'
        for t in items
    )


CART_BLOCK = f'''<tr><td class="px" style="padding:8px 40px 8px 40px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid {FORET};">
  {{% for item in event.extra.line_items %}}
    <tr>
      <td width="96" valign="top" style="padding:18px 16px 18px 0;border-bottom:1px solid {FILET};">
        {{% if item.product.images.0.src %}}<img src="{{{{ item.product.images.0.src }}}}" width="96" alt="{{{{ item.product.title }}}}" style="display:block;width:96px;height:auto;border:0;">{{% endif %}}
      </td>
      <td valign="top" style="padding:18px 0;border-bottom:1px solid {FILET};font-family:{SANS};color:{FORET};">
        <p style="margin:0 0 6px 0;font-family:{SERIF};font-size:18px;line-height:1.3;color:{FORET};">{{{{ item.product.title }}}}</p>
        {{% if item.variant_title %}}<p style="margin:0 0 4px 0;font-size:13px;line-height:1.5;color:{TAUPE};">{{{{ item.variant_title }}}}</p>{{% endif %}}
        <p style="margin:0 0 4px 0;font-size:13px;line-height:1.5;color:{TAUPE};">Surface facturée : {{{{ item.quantity|floatformat:0 }}}} m²</p>
        <p style="margin:0;font-size:14px;line-height:1.5;color:{FORET};font-weight:600;">{{% currency_format item.line_price|floatformat:2 %}}</p>
      </td>
    </tr>
  {{% endfor %}}
  </table>
</td></tr>'''

ORDER_BLOCK = CART_BLOCK  # même structure pour les lignes de commande Shopify

# Plan de pose personnalisé offert : mêmes mots que la page /pages/guide-de-pose du site.
WHATSAPP_PLAN = "https://wa.me/33757834124?text=Bonjour%2C%20voici%20la%20photo%20de%20mon%20mur%20pour%20mon%20plan%20de%20pose."
PLAN_BLOCK = f'''<tr><td class="px" style="padding:24px 40px 8px 40px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{BEIGE}" style="background:{BEIGE};">
    <tr><td style="padding:28px 24px 28px 24px;">
      <p style="margin:0 0 10px 0;font-family:{SANS};font-size:11px;letter-spacing:0.08em;color:{TAUPE};">OFFERT AVEC VOTRE COMMANDE</p>
      <p style="margin:0 0 14px 0;font-family:{SERIF};font-size:24px;line-height:1.2;color:{FORET};">Votre plan de pose personnalisé</p>
      <p style="margin:0 0 6px 0;font-family:{SANS};font-size:15px;line-height:1.65;color:{FORET};">Envoyez-nous une photo de votre mur, prise de face, en montrant les prises, les fenêtres et les angles. Sous 24 h, vous recevez votre plan de pose, lé par lé, calculé pour vos dimensions.</p>
      {button("ENVOYER MA PHOTO SUR WHATSAPP", WHATSAPP_PLAN)}
      <p style="margin:16px 0 0 0;font-family:{SANS};font-size:13px;line-height:1.6;color:{TAUPE};">Vous pouvez aussi répondre à cet e-mail en joignant la photo. Sans photo, le plan est établi à partir des dimensions de votre commande.</p>
    </td></tr>
  </table>
</td></tr>'''

REASSURANCE_SHOP = [
    ("Imprimé à vos dimensions", "Chaque panoramique est fabriqué à la commande, à la largeur et à la hauteur saisies."),
    ("Prix clair au m²", "Le total s'affiche sur la fiche, avant l'ajout au panier."),
    ("Paiement sécurisé", "Le paiement se fait sur la page sécurisée de Shopify."),
]
def note(html, top=20):
    return f'<p style="margin:{top}px 0 0 0;font-family:{SANS};font-size:13px;line-height:1.6;color:{TAUPE};">{html}</p>'


TRACK_BUTTON = (
    "{% if event.extra.fulfillments.0.tracking_url %}"
    + button("SUIVRE MON COLIS", "{{ event.extra.fulfillments.0.tracking_url }}")
    + "{% endif %}"
)
MAIL = f'<a href="mailto:contact@murelle.fr" style="color:{FORET};">contact@murelle.fr</a>'
GUIDE = f'<a href="{SITE}/pages/guide-de-pose" style="color:{FORET};">guide de pose</a>'

REASSURANCE_ORDER = [
    ("Fabriqué pour vous", "Votre panoramique est imprimé à vos dimensions."),
    ("Une question ?", 'Écrivez-nous à <a href="mailto:contact@murelle.fr" style="color:{F};">contact@murelle.fr</a>.'.replace("{F}", FORET)),
    ("Bien poser", f'Notre <a href="{SITE}/pages/guide-de-pose" style="color:{FORET};">guide de pose</a> vous accompagne étape par étape.'),
]


def reassurance(items):
    cells = "".join(
        f'''<td class="stack" width="33%" valign="top" style="padding:0 10px;">
          <p style="margin:0 0 6px 0;font-family:{SERIF};font-size:16px;line-height:1.3;color:{FORET};">{t}</p>
          <p style="margin:0;font-family:{SANS};font-size:12px;line-height:1.55;color:{TAUPE};">{d}</p>
        </td>'''
        for t, d in items
    )
    return f'''<tr><td style="padding:32px 30px;background:{BEIGE};border-top:1px solid {FILET};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>{cells}</tr></table>
</td></tr>'''


NAV = f'''<tr><td align="center" style="padding:0 20px 20px 20px;font-family:{SANS};font-size:11px;letter-spacing:0.08em;">
  <a href="{SITE}/collections/foret-et-sous-bois" style="color:{FORET};text-decoration:none;">FORÊT</a>
  <span style="color:{SABLE};">&nbsp;&nbsp;·&nbsp;&nbsp;</span>
  <a href="{SITE}/collections/tropical-et-jungle" style="color:{FORET};text-decoration:none;">TROPICAL</a>
  <span style="color:{SABLE};">&nbsp;&nbsp;·&nbsp;&nbsp;</span>
  <a href="{SITE}/collections/design-et-inspiration" style="color:{FORET};text-decoration:none;">DESIGN</a>
</td></tr>'''


def footer(marketing=True):
    unsub = (
        f'<p style="margin:14px 0 0 0;font-size:11px;line-height:1.6;color:{SABLE};">Vous recevez cet e-mail car vous êtes inscrit(e) aux communications MURELLE ou avez commencé une commande sur murelle.fr. '
        f'{{% unsubscribe \'Se désinscrire\' %}}</p>'
        if marketing else
        f'<p style="margin:14px 0 0 0;font-size:11px;line-height:1.6;color:{SABLE};">Cet e-mail concerne votre commande sur murelle.fr. {{% unsubscribe \'Se désinscrire des e-mails MURELLE\' %}}</p>'
    )
    return f'''<tr><td style="padding:36px 40px;background:{FORET};font-family:{SANS};color:{IVOIRE};">
  <p style="margin:0 0 10px 0;font-family:{SERIF};font-size:20px;color:{IVOIRE};">MURELLE</p>
  <p style="margin:0 0 4px 0;font-size:12px;line-height:1.6;color:{IVOIRE};">L'art de transformer vos murs.</p>
  <p style="margin:12px 0 0 0;font-size:12px;line-height:1.7;color:{IVOIRE};">
    <a href="mailto:contact@murelle.fr" style="color:{IVOIRE};">contact@murelle.fr</a> · <a href="{SITE}" style="color:{IVOIRE};">murelle.fr</a><br>
    {{{{ organization.full_address }}}}
  </p>
  {unsub}
</td></tr>'''


def email(*, title, preheader, img, img_alt, eyebrow, heading, body, cta=None, after_cta="", extra_rows="", reassure=REASSURANCE_SHOP, nav=False, marketing=True):
    cta_html = button(*cta) if cta else ""
    return f'''<!DOCTYPE html>
<html lang="fr" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>{title}</title>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600&family=Playfair+Display:wght@400&display=swap" rel="stylesheet">
<style>
  body {{ margin:0; padding:0; background:{CREME}; }}
  img {{ border:0; line-height:100%; outline:none; text-decoration:none; }}
  a {{ color:{FORET}; }}
  @media only screen and (max-width:620px) {{
    .container {{ width:100% !important; }}
    .px {{ padding-left:24px !important; padding-right:24px !important; }}
    .h1 {{ font-size:28px !important; }}
    .stack {{ display:block !important; width:100% !important; padding:0 0 18px 0 !important; }}
  }}
</style>
</head>
<body style="margin:0;padding:0;background:{CREME};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:{CREME};">{preheader}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:{CREME};">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:{IVOIRE};">
  <tr><td align="center" style="padding:32px 20px {'12px' if nav else '28px'} 20px;">
    <a href="{SITE}" target="_blank"><img src="{LOGO}" width="220" alt="MURELLE — L'art de transformer vos murs" style="display:block;width:220px;height:auto;"></a>
  </td></tr>
  {NAV if nav else ''}
  <tr><td><img src="{img}" width="600" alt="{img_alt}" style="display:block;width:100%;max-width:600px;height:auto;"></td></tr>
  <tr><td class="px" style="padding:40px 40px 8px 40px;">
    <p style="margin:0 0 14px 0;font-family:{SANS};font-size:11px;letter-spacing:0.08em;color:{TAUPE};">{eyebrow}</p>
    <h1 class="h1" style="margin:0 0 22px 0;font-family:{SERIF};font-weight:400;font-size:32px;line-height:1.12;letter-spacing:-0.02em;color:{FORET};">{heading}</h1>
    {paragraphs(body)}
  </td></tr>
  {extra_rows}
  <tr><td class="px" style="padding:16px 40px 44px 40px;">
    {cta_html}
    {after_cta}
  </td></tr>
  {reassurance(reassure)}
  {footer(marketing)}
</table>
</td></tr>
</table>
</body>
</html>
'''


EMAILS = {
    "01-panier-rappel-1": dict(
        subject="Votre sélection vous attend toujours 🌿",
        title="Votre sélection vous attend toujours",
        preheader="Votre papier peint panoramique est resté dans votre panier.",
        img=IMG["02"], img_alt="Salon aux tons crème, canapé bouclette et table basse en travertin",
        eyebrow="VOTRE PANIER",
        heading="Votre sélection vous attend toujours",
        body=[GREETING,
              "Vous avez commencé à composer votre mur sur MURELLE. Votre sélection est gardée telle que vous l'avez laissée, avec vos dimensions."],
        extra_rows=CART_BLOCK,
        cta=("RETROUVER MON PANIER", "{{ event.extra.checkout_url }}"),
    ),
    "02-panier-rappel-2": dict(
        subject="Votre projet déco est toujours là 🤍",
        title="Votre projet déco est toujours là",
        preheader="Un panoramique imprimé à la largeur et à la hauteur de votre mur.",
        img=IMG["03"], img_alt="Salon aux tons crème, canapé bouclette et table basse en travertin",
        eyebrow="VOTRE PROJET",
        heading="Votre projet déco est toujours là",
        body=[GREETING,
              "Un papier peint panoramique MURELLE couvre tout un mur d'un seul paysage. Il est imprimé à la commande, à la largeur et à la hauteur que vous avez saisies.",
              "Deux finitions existent pour chaque motif : <strong>Signature</strong>, mate, qui se pose avec une colle pour papier peint, et <strong>Adhésive</strong>, à dos adhésif, qui se pose sans colle.",
              'Un doute sur vos mesures ? Notre guide <a href="https://murelle.fr/blogs/actualites/mesurer-son-mur-papier-peint-panoramique" style="color:#343C32;">Comment mesurer son mur</a> détaille chaque étape, ou écrivez-nous à <a href="mailto:contact@murelle.fr" style="color:#343C32;">contact@murelle.fr</a>.'],
        extra_rows=CART_BLOCK,
        cta=("REPRENDRE MA COMMANDE", "{{ event.extra.checkout_url }}"),
    ),
    "03-panier-rappel-3": dict(
        subject="Une dernière visite avant de vous décider ?",
        title="Une dernière visite avant de vous décider ?",
        preheader="Votre sélection est toujours disponible, à vos dimensions.",
        img=IMG["04"], img_alt="Bougie vert olive sur une table en travertin, ombres de feuillage sur un mur crème",
        eyebrow="VOTRE SÉLECTION",
        heading="Une dernière visite avant de vous décider ?",
        body=[GREETING,
              "Nous ne vous écrirons plus au sujet de ce panier. Si ce mur vous fait toujours envie, votre sélection est là, prête à être reprise.",
              "Et si vous hésitez entre deux motifs ou deux finitions, répondez simplement à cet e-mail : nous vous aidons à choisir."],
        extra_rows=CART_BLOCK,
        cta=("RETROUVER MA SÉLECTION", "{{ event.extra.checkout_url }}"),
    ),
    "04-bienvenue": dict(
        subject="Bienvenue dans l'univers MURELLE.",
        title="Bienvenue dans l'univers MURELLE",
        preheader="Des papiers peints panoramiques imprimés à la mesure exacte de votre mur.",
        img=IMG["01"], img_alt="Salon lumineux en tons crème, table basse en travertin, branches d'olivier dans un vase en céramique",
        eyebrow="BIENVENUE",
        heading="L'art de transformer vos murs",
        body=[GREETING,
              "Merci de vous être inscrit(e) à la lettre MURELLE. Nous créons des papiers peints panoramiques qui couvrent tout un mur d'un seul paysage, imprimés à la commande, à la mesure exacte de votre mur.",
              f'Trois univers à découvrir : les futaies et gravures de <a href="{SITE}/collections/foret-et-sous-bois" style="color:{FORET};">Forêt et sous-bois</a>, les jardins de <a href="{SITE}/collections/tropical-et-jungle" style="color:{FORET};">Tropical et jungle</a> et les tracés graphiques de la collection <a href="{SITE}/collections/design-et-inspiration" style="color:{FORET};">Design</a>.',
              "Chaque motif existe en deux finitions : Signature (45 €/m²), mate, à coller, et Adhésive (53 €/m²), à dos adhésif."],
        cta=("DÉCOUVRIR NOS COLLECTIONS", f"{SITE}/collections/all"),
        nav=True,
    ),
    "05-commande-confirmee": dict(
        subject="Votre commande MURELLE est bien reçue",
        title="Votre commande MURELLE est bien reçue",
        preheader="Merci. Envoyez-nous une photo de votre mur pour recevoir votre plan de pose offert.",
        img=IMG["05"], img_alt="Colis en carton kraft noué d'un ruban crème sur un plan en travertin",
        eyebrow="COMMANDE {{ event.extra.name|default:'' }}",
        heading="Merci, votre commande est bien reçue",
        body=[GREETING,
              "Nous avons bien reçu votre commande. Votre papier peint panoramique va être imprimé à la commande, aux dimensions que vous avez indiquées.",
              "La livraison est offerte et prend 3 à 5 jours ouvrés. Vous recevrez un e-mail avec le suivi dès que votre colis sera expédié."],
        extra_rows=ORDER_BLOCK + PLAN_BLOCK,
        cta=None,
        after_cta=f'<p style="margin:0;font-family:{SANS};font-size:13px;line-height:1.6;color:{TAUPE};">Une question sur votre commande ? Écrivez-nous à <a href="mailto:contact@murelle.fr" style="color:{FORET};">contact@murelle.fr</a> en indiquant son numéro.</p>',
        reassure=REASSURANCE_ORDER,
        marketing=False,
    ),
    "06-commande-expediee": dict(
        subject="Votre commande MURELLE est expédiée",
        title="Votre commande MURELLE est expédiée",
        preheader="Votre colis a été expédié. Suivez sa livraison.",
        img=IMG["06"], img_alt="Chambre en lin crème et vert olive baignée de lumière naturelle",
        eyebrow="EXPÉDITION · COMMANDE {{ event.extra.name|default:'' }}",
        heading="Votre commande est expédiée",
        body=[GREETING,
              "Votre papier peint panoramique a été expédié.",
              "{% if event.extra.fulfillments.0.tracking_number %}Transporteur : {{ event.extra.fulfillments.0.tracking_company|default:'—' }}<br>Numéro de suivi : <strong>{{ event.extra.fulfillments.0.tracking_number }}</strong><br><br>Votre suivi ne s'affiche pas encore ? Pas d'inquiétude : les premières mises à jour du transporteur peuvent mettre 2 à 3 jours à apparaître. Votre colis est bien en route et nous gardons un œil dessus pour vous.{% else %}Le numéro de suivi n'est pas encore disponible : nous vous l'enverrons dès que le transporteur l'aura communiqué.{% endif %}"],
        cta=None,
        after_cta=(
            "{% if event.extra.fulfillments.0.tracking_url %}"
            + button("SUIVRE MON COLIS", "{{ event.extra.fulfillments.0.tracking_url }}")
            + "{% endif %}"
            + f'<p style="margin:20px 0 0 0;font-family:{SANS};font-size:13px;line-height:1.6;color:{TAUPE};">Avant la pose, gardez sous la main votre plan de pose et notre <a href="{SITE}/pages/guide-de-pose" style="color:{FORET};">guide de pose</a>. Une question ? <a href="mailto:contact@murelle.fr" style="color:{FORET};">contact@murelle.fr</a></p>'
        ),
        reassure=REASSURANCE_ORDER,
        marketing=False,
    ),
    "07-commande-preparation": dict(
        subject="Votre commande MURELLE est en préparation",
        title="Votre commande MURELLE est en préparation",
        preheader="Votre panoramique est en cours d'impression, à vos dimensions.",
        img=IMG["04"], img_alt="Bougie vert olive sur une table en travertin, ombres de feuillage sur un mur crème",
        eyebrow="EN PRÉPARATION · COMMANDE {{ event.extra.name|default:''}}",
        heading="Votre panoramique est en préparation",
        body=[GREETING,
              "Votre commande est en cours de préparation : votre papier peint panoramique est imprimé aux dimensions que vous avez indiquées.",
              "<strong>Prochaine étape : l'expédition.</strong> Vous recevrez votre lien de suivi par e-mail à ce moment-là. La livraison est offerte et prend 3 à 5 jours ouvrés.",
              "Pas encore envoyé la photo de votre mur ? Il est encore temps : nous préparons votre plan de pose personnalisé dès sa réception."],
        extra_rows=ORDER_BLOCK,
        cta=("ENVOYER MA PHOTO SUR WHATSAPP", WHATSAPP_PLAN),
        after_cta=note("Vous pouvez aussi répondre à cet e-mail en joignant la photo. Sans photo, le plan est établi à partir des dimensions de votre commande."),
        reassure=REASSURANCE_ORDER,
        marketing=False,
    ),
    "08-colis-en-route": dict(
        subject="Votre colis MURELLE est en route",
        title="Votre colis MURELLE est en route",
        preheader="Petit point sur votre commande : votre colis poursuit son trajet.",
        img=IMG["02"], img_alt="Salon aux tons crème, canapé bouclette et table basse en travertin",
        eyebrow="EN ROUTE · COMMANDE {{ event.extra.name|default:''}}",
        heading="Votre colis est en route",
        body=[GREETING,
              "Petit point sur votre commande : votre colis poursuit son trajet vers chez vous.",
              "En attendant, vous pouvez préparer votre mur : il doit être propre, sec et lisse. Notre " + GUIDE + " détaille chaque étape."],
        cta=None,
        after_cta=TRACK_BUTTON + note("La moindre question ? Répondez simplement à cet e-mail, ou écrivez-nous à " + MAIL + "."),
        reassure=REASSURANCE_ORDER,
        marketing=False,
    ),
    "09-colis-bientot-la": dict(
        subject="Votre colis MURELLE arrive bientôt",
        title="Votre colis MURELLE arrive bientôt",
        preheader="Nous suivons sa livraison de près.",
        img=IMG["01"], img_alt="Salon lumineux en tons crème, table basse en travertin, branches d'olivier dans un vase en céramique",
        eyebrow="BIENTÔT CHEZ VOUS · COMMANDE {{ event.extra.name|default:''}}",
        heading="Votre colis arrive bientôt",
        body=[GREETING,
              "Votre colis approche. Nous suivons sa livraison de près pour qu'il arrive dans les meilleures conditions.",
              "<strong>À la réception :</strong> déballez, comptez vos lés et contrôlez le motif. Un défaut ? Envoyez-nous une photo avant de poser.",
              "Une question, un doute ? Répondez directement à cet e-mail : une vraie personne vous répond."],
        cta=None,
        after_cta=TRACK_BUTTON + note("Votre colis est déjà arrivé ? Parfait : vous pouvez passer à la pose avec votre plan et notre " + GUIDE + "."),
        reassure=REASSURANCE_ORDER,
        marketing=False,
    ),
    "10-colis-arrive": dict(
        subject="Votre colis MURELLE est-il bien arrivé ?",
        title="Votre colis MURELLE est-il bien arrivé ?",
        preheader="Merci pour votre confiance. Tout ce qu'il faut pour la pose est ici.",
        img=IMG["06"], img_alt="Chambre en lin crème et vert olive baignée de lumière naturelle",
        eyebrow="LIVRAISON · COMMANDE {{ event.extra.name|default:''}}",
        heading="Votre panoramique est-il bien arrivé ?",
        body=[GREETING,
              "D'après nos délais, votre colis doit maintenant être chez vous. Merci encore pour votre confiance.",
              "<strong>Pas encore reçu ?</strong> Répondez à cet e-mail : nous vérifions son trajet avec vous.",
              "<strong>Prêt à poser ?</strong> Gardez votre plan de pose sous la main et suivez notre guide, étape par étape."],
        cta=("VOIR LE GUIDE DE POSE", f"{SITE}/pages/guide-de-pose"),
        after_cta=note("Besoin d'aide pendant la pose ? Écrivez-nous sur <a href=\"https://wa.me/33757834124\" style=\"color:" + FORET + ";\">WhatsApp</a> avec une photo, ou à " + MAIL + "."),
        reassure=REASSURANCE_ORDER,
        marketing=False,
    ),
}

# ---------- aperçu avec données d'exemple (contrôle visuel uniquement) ----------
SAMPLE_ITEM = {
    "title": "Jungle Nocturne", "variant": "Signature", "qty": "8", "price": "360,00 €",
    "img": "https://cdn.shopify.com/s/files/1/0997/5863/7396/files/murelle-email-02-panier-rappel-1.jpg",
}


def preview(html):
    loop = re.search(r"\{% for item in event\.extra\.line_items %\}(.*?)\{% endfor %\}", html, re.S)
    if loop:
        row = loop.group(1)
        row = row.replace("{% if item.product.images.0.src %}", "").replace("{% endif %}", "", 1)
        row = row.replace("{{ item.product.images.0.src }}", "PRODUCT_IMG")
        row = row.replace("{{ item.product.title }}", SAMPLE_ITEM["title"])
        row = row.replace("{% if item.variant_title %}", "").replace("{{ item.variant_title }}", SAMPLE_ITEM["variant"])
        row = row.replace("{% endif %}", "")
        row = row.replace("{{ item.quantity|floatformat:0 }}", SAMPLE_ITEM["qty"])
        row = row.replace("{% currency_format item.line_price|floatformat:2 %}", SAMPLE_ITEM["price"])
        html = html[:loop.start()] + row + html[loop.end():]
    subs = {
        GREETING: "Bonjour Camille,",
        "{{ event.extra.checkout_url }}": "https://murelle.fr/cart",
        "{{ organization.full_address }}": "[Adresse de l'entreprise — réglages Klaviyo]",
        "{% unsubscribe 'Se désinscrire' %}": '<a href="#" style="color:#DCCFBA;">Se désinscrire</a>',
        "{% unsubscribe 'Se désinscrire des e-mails MURELLE' %}": '<a href="#" style="color:#DCCFBA;">Se désinscrire des e-mails MURELLE</a>',
        "{{ event.extra.name|default:'' }}": "#1001",
        "{{ event.extra.name|default:''}}": "#1001",
        "{% if event.extra.fulfillments.0.tracking_number %}": "",
        "{{ event.extra.fulfillments.0.tracking_company|default:'—' }}": "Colissimo (exemple)",
        "{{ event.extra.fulfillments.0.tracking_number }}": "EXEMPLE-0000",
        "{% if event.extra.fulfillments.0.tracking_url %}": "",
        "{{ event.extra.fulfillments.0.tracking_url }}": "#",
    }
    for k, v in subs.items():
        html = html.replace(k, v)
    html = re.sub(r"\{% else %\}.*?\{% endif %\}", "", html, flags=re.S)
    html = html.replace("{% endif %}", "")
    html = html.replace("PRODUCT_IMG", SAMPLE_ITEM["img"])
    leftover = re.findall(r"\{[%{].*?[%}]\}", html)
    assert not leftover, leftover
    return html


if __name__ == "__main__":
    (ROOT / "templates").mkdir(exist_ok=True)
    (ROOT / "preview").mkdir(exist_ok=True)
    lines = ["| Fichier | Objet |", "|---|---|"]
    for name, cfg in EMAILS.items():
        subject = cfg.pop("subject")
        html = email(**cfg)
        (ROOT / "templates" / f"{name}.html").write_text(html, encoding="utf-8")
        (ROOT / "preview" / f"{name}.html").write_text(preview(html), encoding="utf-8")
        lines.append(f"| templates/{name}.html | {subject} |")
    # E-mail 7 (avis) : envoyé par Judge.me. Aperçu indicatif seulement, aucun modèle Klaviyo.
    stars = f'''<tr><td class="px" style="padding:8px 40px 8px 40px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{BEIGE}" style="background:{BEIGE};">
    <tr><td align="center" style="padding:26px 20px;">
      <p style="margin:0 0 8px 0;font-family:{SERIF};font-size:18px;color:{FORET};">Jungle Nocturne</p>
      <p style="margin:0;font-size:34px;line-height:1;letter-spacing:6px;color:#BD6E4F;">&#9733;&#9733;&#9733;&#9733;&#9733;</p>
      <p style="margin:10px 0 0 0;font-family:{SANS};font-size:12px;color:{TAUPE};">Touchez une étoile pour noter</p>
    </td></tr>
  </table>
</td></tr>'''
    avis = email(
        title="Alors, votre panoramique MURELLE vous plaît ?",
        preheader="Votre avis, même en une phrase, aide les prochains clients à choisir.",
        img=IMG["01"], img_alt="Salon lumineux en tons crème, table basse en travertin, branches d'olivier dans un vase en céramique",
        eyebrow="VOTRE AVIS",
        heading="Alors, votre panoramique vous plaît ?",
        body=[GREETING,
              "Cela fait quelques jours que vous avez reçu votre papier peint panoramique. Alors, qu'en pensez-vous ?",
              "Votre avis, même en une phrase, aide les prochains clients à choisir. Si votre mur est posé, ajoutez une photo : c'est elle qui parle le mieux."],
        extra_rows=stars,
        cta=("DONNER MON AVIS", "#"),
        after_cta=note("Un souci avec votre commande ? Répondez à cet e-mail avant de laisser votre avis : nous trouvons une solution avec vous."),
        reassure=REASSURANCE_ORDER, marketing=False)
    (ROOT / "preview" / "11-avis-judge-me-indicatif.html").write_text(preview(avis), encoding="utf-8")
    (ROOT / "objets.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
