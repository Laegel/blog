---
title: Coincé sur un vieux SteamVR
created: 2026-12-31
updated: 2026-12-31
project: vr
color: "#ff5a4f"
shape: "303"
description: "Une erreur à cause d'un nom, un faux blocage, et un plantage que je n'ai pas réussi à réparer."
---

Le 23 décembre, j'ai voulu refaire de la VR. SteamVR n'avait pas servi depuis onze mois, alors Steam l'a mis à jour. Et plus rien ne marchait : erreur 303.

Ce jour-là, je suis revenu à une ancienne version, la 2.14.5, et j'ai pu jouer. Mais rester coincé sur un vieux SteamVR, c'est un vrai problème. J'ai donc demandé à un agent (Claude Code) de chercher pourquoi.

## Le programme qui avait changé de nom

Pour envoyer l'image à mon Quest 2, j'utilise [ALVR](https://github.com/alvr-org/ALVR), un logiciel libre et gratuit. Merci à l'équipe : sans lui, je n'aurais pas pu y jouer.

ALVR se glisse à la place d'un morceau de SteamVR, le *compositeur*, qui dessine l'image finale. Il range l'original à côté, sous le nom `vrcompositor.real`. Linux ne garde que les quinze premiers caractères du nom d'un programme, ce qui donne `vrcompositor.re`.

Depuis la version 2.16, SteamVR cherche un programme qui s'appelle exactement `vrcompositor`. Il ne le trouve pas et abandonne. Le programme est pourtant bien là, juste sous un autre nom.

C'est corrigé dans les versions de test d'ALVR, mais pas dans la version stable. Chez moi, un petit script de quelques lignes a suffi pour lui rendre son nom.

## Le blocage qui n'en était pas un

Il restait un doute. Le 23 décembre, le compositeur semblait aussi se figer pendant qu'il préparait la carte graphique.

En fait, il attendait mon disque dur. Le premier démarrage a pris **60 secondes**. Le suivant, avec les fichiers déjà en mémoire, **une seule**. SteamVR, lui, n'attend pas aussi longtemps : il affiche une erreur pendant que le compositeur continue tranquillement à charger.

## Le vrai mur

Plus d'erreur 303, un démarrage en une seconde... puis un plantage, à l'intérieur du pilote NVIDIA. Trois démarrages, trois plantages.

Là, je n'ai pas la réponse. D'autres joueurs ont signalé des plantages qui ressemblent au mien, mais pas au même endroit. Je n'ai essayé qu'une seule version récente, la 2.18.4, et le casque n'était même pas branché : on n'est jamais arrivés jusqu'à l'image.

J'ai donc remis la 2.14.5. Elle démarre en deux secondes et ne plante pas.

## Qui a fait quoi

<div class="who">
<div class="me">

**Moi**, j'ai refusé de me contenter du retour en arrière, et j'ai prêté mon installation pour le test.

</div>
<div class="agent">

**L'agent** a lu les journaux, trouvé l'histoire du nom, écrit le script, puis tout remis en place.

</div>
<div class="missed">

Il a crié victoire trop tôt : « ça marche », juste avant de découvrir le plantage. Ensuite, il a cru reconnaître un bug déjà signalé chez Valve. En comparant les deux de plus près, il a vu que ce n'était pas le même.

</div>
</div>

## La suite

Je reste sur la 2.14.5, en évitant les mises à jour. La prochaine piste s'appelle [WiVRn](https://github.com/WiVRn/WiVRn) : il remplace à la fois ALVR et SteamVR. S'il marche, le problème disparaît avec eux.
