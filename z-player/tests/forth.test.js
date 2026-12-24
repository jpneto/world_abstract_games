// Tests for the ForthScript interpreter (src/forth.js), with a small core
// written here (the real CORE.4TH comes with each Axiom game).
(function () {
  const CORE = `
: ( 41 WORD ; IMMEDIATE
: \\ 10 WORD ; IMMEDIATE
: CELLSIZE 4 ; : CELLS CELLSIZE * ;
: LATEST CURRENT @ @ ;
: NFA>CFA 3 CELLS + ;
: IF COMPILE 0BRANCH HERE 0 , ; IMMEDIATE
: ENDIF HERE SWAP ! ; IMMEDIATE
: ELSE COMPILE BRANCH HERE SWAP 0 , HERE SWAP ! ; IMMEDIATE
: BEGIN HERE ; IMMEDIATE
: UNTIL COMPILE 0BRANCH , ; IMMEDIATE
: DO COMPILE (DO) HERE ; IMMEDIATE
: LOOP COMPILE (LOOP) , ; IMMEDIATE
: +LOOP COMPILE (+LOOP) , ; IMMEDIATE
: LITERAL STATE @ IF COMPILE LIT , ENDIF ; IMMEDIATE
: CONSTANT <BUILDS , DOES> @ ;
: VARIABLE CREATE 0 , ;
: ' -FIND NFA>CFA ;
: ['] ' COMPILE LIT , ; IMMEDIATE
: EXIT R> DROP ;
: HEX 16 BASE ! ; : DECIMAL 10 BASE ! ;
: RECURSE LATEST NFA>CFA , ; IMMEDIATE
`;
  function vm(files) {
    const v = ZRF.forth.create({ load: (n) => (files || {})[n] || null });
    v.interpret(CORE, 'core');
    return v;
  }
  const run = (v, text) => { v.ds.length = 0; v.interpret(text, 'test'); return v.ds.slice(); };

  ZRF.test('forth: numbers, stack and arithmetic', async (eq) => {
    const v = vm();
    eq(run(v, '1 2 + 3 *'), [9]);
    eq(run(v, '7 2 /MOD'), [1, 3]);
    eq(run(v, '-7 2 /'), [-3]);
    eq(run(v, '1 2 3 ROT'), [2, 3, 1]);
    eq(run(v, '5 6 7 2 PICK'), [5, 6, 7, 5]);
    eq(run(v, 'HEX FF DECIMAL 10'), [255, 10]);
    eq(run(v, '3 4 < 4 3 < 0 NOT'), [-1, 0, -1]);
  });

  ZRF.test('forth: definitions, control flow, loops and DOES>', async (eq) => {
    const v = vm();
    eq(run(v, ': SQ DUP * ; 7 SQ'), [49]);
    eq(run(v, ': SIGN DUP 0< IF DROP -1 ELSE 0> IF 1 ELSE 0 ENDIF ENDIF ; -5 SIGN 0 SIGN 9 SIGN'), [-1, 0, 1]);
    eq(run(v, ': SUM 0 5 0 DO I + LOOP ; SUM'), [10]);
    eq(run(v, ': NEST 0 3 0 DO 2 0 DO J 10 * I + + LOOP LOOP ; NEST'), [63]);
    eq(run(v, ': EVENS 0 10 0 DO I + 2 +LOOP ; EVENS'), [20]);
    eq(run(v, '42 CONSTANT ANSWER ANSWER'), [42]);
    eq(run(v, 'VARIABLE X 5 X ! X @ 1+ X ! X @'), [6]);
    eq(run(v, ': FACT DUP 1 > IF DUP 1- RECURSE * ENDIF ; 5 FACT'), [120]);
    eq(run(v, ": TWICE DUP >R EXECUTE R> EXECUTE ; : INC 1+ ; 3 ' INC TWICE"), [5]);
    eq(run(v, ': EARLY 1 EXIT 2 ; EARLY'), [1]);
  });

  ZRF.test('forth: a redefinition can use the old word; LOAD reads a file', async (eq) => {
    const v = vm({ 'more.4th': ': TRIPLE 3 * ;' });
    eq(run(v, ': MOOD 1 ; : MOOD MOOD 10 + ; MOOD'), [11]);
    eq(run(v, 'LOAD more.4th 4 TRIPLE'), [12]);
    let err = '';
    try { run(v, 'NOSUCHWORD'); } catch (e) { err = e.message; }
    eq(/NOSUCHWORD is not defined \(test, line 1\)/.test(err), true);
  });

  ZRF.test('forth: names and headers keep the layout axiom.4th walks', async (eq) => {
    const v = vm();
    run(v, ': HELLO ;');
    const nfa = v.find('HELLO');
    eq(v.readString(v.fetch(nfa)), 'HELLO');
    eq(v.nameOfCfa(nfa + 12), 'HELLO');
    // the link points at the word defined before
    eq(v.readString(v.fetch(v.fetch(nfa + 8))), 'RECURSE');
  });
})();
