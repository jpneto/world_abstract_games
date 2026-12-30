27 games by Joao Neto, in Tabula
================================

The games come from https://jpneto.github.io/world_abstract_games/wag_neto.html
They are the games on that page that had no Tabula script yet. Court, Nex,
Iqishiqi, Sentinel and Spora already had one, so they are not here.

Each game has two files with the same name:
  name.tbl    the script. Open it in the IDE with File, Open.
  name.wasm   its trained player. With the script running, press "Open player..."

The rules and the clicks are explained in the comments at the top of each script.
Board sizes are the ones the page uses by default.

Where a script differs from the page
------------------------------------
- Swaps (Galice, Gonnect, Sesqui, Xana, Dozer Hex) change the colours of the
  stones, so the two people keep their seats. In Sesqui and Dozer Hex the
  position is also mirrored, because the sides belong to a colour.
- In the chess games, repetition counts positions over the whole game. The page
  counts them since the last capture or pawn move.
- Turns with several parts are played one part at a time.

The players
-----------
Each player learned by playing against itself for 9 to 20 minutes, with tabulac.
In random test games every player gave the same legal moves as its script.
In short matches at very little time a move, most trained players beat the
untrained player of the same game. The exceptions:
- Auction Go: the learned knowledge did not help, so the file is in effect the
  untrained player (tabulac tried ten ways to use it, and none was better).
- Xana: no difference seen (141 to 140, at 5 ms a move).
- Pippinzip (57 to 41), Sheepdogs (29 to 24) and Progressive Orthodox Chess
  (8 to 6, 9 draws): only a little better, if at all.

Accumulation (18 to 0) and Unstack (13 to 0) were trained again after their end
rules changed on the page in December 2026. Test games between two trained
players lasted up to 737 moves in Accumulation and 395 clicks in Unstack.
