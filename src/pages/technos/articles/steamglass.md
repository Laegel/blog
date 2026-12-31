---
title: J'ai refait la fenêtre de Steam
created: 2026-12-31
updated: 2026-12-31
project: steamglass
description: "Le client Steam ramait sur mon PC. Je voulais le remplacer, j'ai surtout appris ce qu'on ne peut pas lui enlever."
---

Sur mon PC sous Linux, le client Steam rame. Pas les jeux : la fenêtre qui sert à les lancer. Il vérifie ses mises à jour, il charge, et elle apparaît en général 5 à 15 minutes après mon clic.

Le 24 décembre, j'ai demandé à un agent (Claude Code) si on pouvait fabriquer un autre client. Une heure et demie plus tard, je lui demandais de l'installer. Il s'appelle **Steamglass**.

## Un navigateur pour afficher des jaquettes

L'interface de Steam est en fait un navigateur web, basé sur Chromium. Et chez moi, il dessinait tout avec le processeur, sans la carte graphique.

L'agent m'a d'abord proposé la solution raisonnable : changer un réglage. J'ai plutôt demandé si on pouvait écrire une application en Rust.

Il pensait à egui pour l'interface. Je n'aime pas egui. J'ai proposé [GPUI](https://gpui.rs/), la bibliothèque de l'éditeur Zed : elle dessine directement avec la carte graphique, et Zed tourne parfaitement sur ma machine.

## On ne remplace pas Steam

Steam reste là, en arrière-plan. Les jeux en ont besoin pour vérifier qu'on les possède, jouer en ligne ou démarrer SteamVR. Steamglass remplace seulement la partie qu'on regarde.

Pour la bibliothèque, il lit les fichiers que Steam garde sur le disque, sans jamais y toucher. Il y en a un millier, et mon Steam est sur un vieux disque dur : 15,7 secondes pour tout lire la première fois. Steamglass garde donc sa propre copie, dans un seul fichier.

Résultat : il s'ouvre en quelques secondes.

## La question posée dans le casque

Premier vrai essai : je lance Raft, et rien ne se passe.

SteamVR était allumé. Dans ce cas, quand on lance un jeu classique, Steam pose une question... à l'intérieur du casque. Puis il attend. Si le casque est posé sur le bureau, on peut attendre longtemps.

Je connaissais déjà une solution. Fin 2024, j'ai contribué à [Rai Pal](https://github.com/Raicuparta/rai-pal), un lanceur qui gère plusieurs boutiques et sait démarrer les jeux directement. J'y ai ajouté les jeux [GOG](https://github.com/Raicuparta/rai-pal/pull/238) et [Epic](https://github.com/Raicuparta/rai-pal/pull/248) installés avec Heroic, sous Linux. J'ai donc envoyé l'agent lire ce code.

Steamglass fait maintenant pareil : même version de Proton et mêmes options que Steam, sans passer par sa fenêtre. En échange, on perd la synchronisation des sauvegardes en ligne pour cette partie.

## Le bouton « Play in VR »

C'est celui que je voulais. [Satisfactory en VR](/technos/articles/satisfactory-vr-linux) demandait de lancer le jeu, d'attendre, puis de taper une commande dans un terminal. Maintenant, je clique. Steamglass lance le jeu, attend qu'il soit prêt, charge UEVR et m'envoie une notification : je peux mettre le casque.

La première version ne marchait pas. Je cliquais, quelques processus s'agitaient, et toujours pas de jeu. Ubuntu réserve à certains programmes le droit de créer le conteneur dans lequel tournent les jeux. Steam est sur la liste, pas Steamglass. La solution : demander à Steam de le faire pour nous, sans toucher à la protection.

## Sept minutes de silence

Un jour, après un redémarrage et pendant qu'un calcul Blender occupait le disque, Steam a mis environ sept minutes à s'ouvrir. J'ai lancé un jeu pendant ce temps, ce qui a commencé à charger un deuxième Steam par-dessus le premier.

Le problème n'était pas seulement la lenteur : rien ne me disait ce qui se passait. Steamglass affiche donc l'étape en cours et le temps écoulé, et garde mes clics en attente jusqu'à ce que Steam soit prêt.

## Qui a fait quoi

<div class="who">
<div class="me">

**Moi**, j'ai choisi GPUI, l'apparence et les boutons, apporté la solution de Rai Pal et testé avec les vrais jeux.

</div>
<div class="agent">

**L'agent** a écrit le code, un peu moins de 4 000 lignes de Rust, tests compris, et cherché dans les journaux de Steam ce qui bloquait.

</div>
<div class="missed">

Il m'a livré un bouton « Play in VR » qui ne pouvait pas marcher. Il l'avait pourtant testé, mais depuis l'application Claude, qui a justement l'autorisation d'Ubuntu qui manquait à Steamglass. Chez lui, tout allait bien.

</div>
</div>

## La suite

Steamglass est fait pour mon PC et mes habitudes. Le code n'est pas public pour l'instant.
