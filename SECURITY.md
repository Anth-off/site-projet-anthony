# Politique de sécurité

## Versions prises en charge

La branche `main` et la dernière version publiée reçoivent les correctifs de sécurité.

## Signaler une vulnérabilité

N’ouvrez pas d’issue publique. Utilisez le bouton **Report a vulnerability** de l’onglet
Security du dépôt lorsque le dépôt est public. Si ce canal n’est pas encore disponible, attendez
son activation ou contactez le mainteneur par un canal privé déjà convenu ; ne transmettez pas
de détail exploitable sur Twitch ou dans une discussion publique.

Indiquez l’impact, les étapes minimales de reproduction et une proposition de correction si
vous en avez une. Ne joignez aucun secret réel. Un accusé de réception sera donné dès que
possible, sans promesse de délai incompatible avec un projet personnel.

## Secrets

Les valeurs O2Switch et cPanel appartiennent exclusivement à l’environnement GitHub
`production`. Elles ne doivent jamais être placées dans Git, dans un artefact, dans un log ou
dans une variable `VITE_*`.
