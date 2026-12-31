---
title: Jouer à Satisfactory en VR sous Linux
created: 2026-12-30
updated: 2026-12-30
project: vr
description: "Un jeu sans mode VR, un injecteur qui ne voit rien, et une protection d'Ubuntu à contourner sans la couper."
---

Satisfactory n'a pas de mode VR. Et sous Linux, la VR est déjà un sport en soi. J'ai quand même fini par me promener dans mon usine, casque sur la tête.

J'avais déjà essayé en octobre 2024 : ça marchait à peu près, au prix de quelques bricolages. J'ai repris le sujet en décembre 2026, cette fois avec un agent (Claude Code) pour m'aider à diagnostiquer.

> Vous voulez essayer ? Toutes les étapes et le code sont dans [le guide sur GitHub](https://gist.github.com/Laegel/6c3b8c5956170e00cac5f43912391914) (en anglais).

## Merci praydog

Rien de tout ça n'existerait sans [UEVR](https://github.com/praydog/UEVR), le mod de [praydog](https://github.com/praydog). Il ajoute la VR aux jeux Unreal Engine 4 et 5 qui n'ont jamais été prévus pour : vraie 3D stéréoscopique, suivi des mouvements de la tête, interface projetée dans l'espace. Le tout sans le code source des jeux, et gratuitement. C'est un travail incroyable.

Merci aussi à Dortamur, dont j'utilise le profil pour Satisfactory et le mod [UEVR Enhancements](https://github.com/dortamur/satisfactory-uevr-enhancements), qui ajoute les mains et des menus pensés pour la VR.

## La liste vide

UEVR s'utilise simplement : on lance le jeu, on le choisit dans une liste, on clique sur *Inject*. Chez moi, la liste restait vide.

Ça ressemblait à une lenteur. C'était en fait une protection de Linux, qui empêche un programme de fouiller dans la mémoire d'un autre. Une bonne chose en général, sauf qu'UEVR a justement besoin d'écrire dans celle du jeu. [Chez d'autres joueurs](https://github.com/praydog/UEVR/issues/280), ça passe sans problème ; avec Satisfactory, sur mon PC, c'était refusé.

On pourrait couper cette protection. Mais l'enlever pour tout le système à cause d'un seul jeu, c'est cher payé.

## Passer par la porte

L'autre solution : ne rien écrire chez le voisin. On pose l'information dans une zone de **mémoire partagée**, on la rend visible depuis le jeu, et c'est lui qui charge UEVR.

Ça tient dans une cinquantaine de lignes de C#. UEVR s'est chargé en sept secondes, et la protection est toujours active.

## Et alors, c'est comment ?

Fluide. Vraiment. Et pourtant ma GTX 1660 SUPER n'est pas un monstre. Les graphismes étaient au minimum, et je parle d'un ressenti, pas d'une mesure.

J'ai fini par arrêter parce que je commençais à avoir la nausée. Je n'avais pas mis le casque depuis longtemps, il va falloir que je me réhabitue. Mais j'étais tellement content que ça marche enfin !

## Qui a fait quoi

<div class="who">
<div class="me">

**Moi**, j'ai choisi le but et testé avec le casque, ce qu'un agent ne peut pas faire.

</div>
<div class="agent">

**L'agent** a trouvé la cause du blocage, écrit le chargeur et préparé le guide.

</div>
<div class="missed">

Il s'est aussi trompé, deux fois. En pleine partie, il m'a annoncé 24 images par seconde et une expérience probablement pénible, alors que je trouvais ça fluide : il avait mal lu le journal du jeu. Puis, en préparant cet article, il affirmait que cette protection bloquait tous les jeux. C'est en testant le guide à partir de zéro qu'il a vu que non.

</div>
</div>

## La suite

Depuis, j'ai ajouté un bouton « Play in VR » dans Steamglass, mon propre lanceur Steam. [Je raconte tout ici](/technos/articles/steamglass).
