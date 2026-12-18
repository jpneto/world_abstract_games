// Tests for picking the designer and programmer out of a game's texts.
(function () {
  const C = ZRF.credits;
  const find = (history, source, description) => C.find({ history, description: description || '' }, source || '');

  ZRF.test('credits: designer from the history text', (eq) => {
    eq(find('Invented by Walter Zamkauskas').designer, 'Walter Zamkauskas');
    eq(find('Invented by Bruce Zimov in 1972.  The first Knightmate Open').designer, 'Bruce Zimov');
    eq(find('This game was invented by R. Wayne Schmittberger, and was first published').designer, 'R. Wayne Schmittberger');
    eq(find('Invented by Michael Albert, J.P. Grossman, and Richard J. Nowakowski in 2001').designer,
      'Michael Albert, J.P. Grossman, and Richard J. Nowakowski');
    eq(find('Apex was invented by Jochen Dreschsler.  The game was entered').designer, 'Jochen Dreschsler');
    eq(find('Invented in 1887 by George S. Parker, founder of Parker Brothers').designer, 'George S. Parker');
    eq(find('Reversi was independently invented in the 1880s by two Englishmen').designer, '');
  });

  ZRF.test('credits: programmer from the texts and the comments at the top', (eq) => {
    eq(find('Invented by X Y in 2001\\Implemented by Joao Pedro Neto in 2002').programmer, 'Joao Pedro Neto');
    eq(find('', ';ZRF by Jens Markmann\n(game)').programmer, 'Jens Markmann');
    eq(find('', '; *** Copyright (c) 2000, Jeffrey Roy\n(game)').programmer, 'Jeffrey Roy');
    eq(find('', '; *** Copyright 1998-2002 Zillions Development\n(game)').programmer, 'Zillions Development');
    eq(find('Chinese Checkers for Zillions was created by Mats Winther in March 2026.').programmer, 'Mats Winther');
    const both = find('Invented and coded into Zillions by Karl Scherer June 2000.');
    eq([both.designer, both.programmer], ['Karl Scherer', 'Karl Scherer']);
  });

  ZRF.test('credits: "Rules Copyright" names the designer, not the programmer', (eq) => {
    const c = find('Rules Copyright (c) 2001 Joao Pedro Neto', '; *** Copyright 1998-2000 Zillions Development\n; *** Rules Copyright 2001 Joao Pedro Neto\n');
    eq([c.designer, c.programmer], ['Joao Pedro Neto', 'Zillions Development']);
  });
})();
