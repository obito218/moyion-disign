# Prompt Claude Chrome : Shopify Payments, contrôle avant et après la correction (29 déc. 2026)

Lecture seule. Le numéro fiscal, l'identité et les documents sont saisis à la main par l'utilisateur, jamais par Claude Chrome. Le même prompt se relance après la correction.

```
Tu es dans l'admin Shopify de MURELLE (cdskau-zu), déjà connecté. LECTURE SEULE. Ne remplis, ne modifie, n'importe et ne soumets rien. N'active et ne désactive aucun moyen de paiement. Ne clique ni sur « Percevoir la TVA », ni sur un remboursement. Si un mot de passe, un code ou un captcha est demandé, arrête-toi et dis-le.

Confidentialité : n'écris jamais mon nom, ma date de naissance, mon adresse, mon téléphone, mon numéro fiscal, mon SIRET ni mon IBAN. Écris seulement « rempli », « vide », « vérifié » ou « refusé ». N'ouvre pas les documents importés.

1) ALERTES
Paramètres > Paiements : recopie mot pour mot chaque bandeau sur Shopify Payments, avec la date limite et les moyens de paiement cités.

2) INFORMATIONS DEMANDÉES
Shopify Payments > Gérer, ou le bouton du bandeau. Pour chaque bloc (Entreprise, Représentant ou Dirigeant, Compte bancaire, Documents), donne :
- son statut ;
- chaque champ : rempli ou vide, vérifié ou refusé ;
- tout message d'erreur, mot pour mot ;
- pour le numéro fiscal (SPI) : le format demandé et l'aide affichée ;
- pour la pièce d'identité et le justificatif de domicile : nombre de fichiers, accepté, refusé ou en attente, motif du refus, types de documents acceptés, ancienneté maximale ;
- le bouton « Soumettre les informations » : actif ou grisé, et ce que la page dit qu'il manque.

3) VERSEMENTS
Finances > Versements : solde, prochain versement, versement bloqué ou en échec (oui ou non, avec le motif).

4) FIN
Reviens sur la page où je dois corriger mes informations, laisse-la ouverte et arrête-toi. C'est moi qui remplis.

COMPTE RENDU, en français, court
1) Alertes mot pour mot
2) Tableau : bloc | champ | rempli ou vide | vérifié ou refusé | message
3) CE QUE JE DOIS CORRIGER, dans l'ordre de la page, avec l'endroit où cliquer
4) Bouton « Soumettre » : actif ou grisé, et pourquoi
5) Versements
6) Pages non lues, et pourquoi
7) Modifications faites : aucune
```
